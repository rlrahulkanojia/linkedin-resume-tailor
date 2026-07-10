// pdf-renderer.js — Markdown → PDF using jsPDF text APIs.
// Produces a real, searchable, selectable PDF (not a rasterized image).
//
// Depends on:
//   - jsPDF (window.jspdf.jsPDF, loaded via lib/jspdf.umd.min.js)
//   - ResumeCore.parseMarkdownBlocks + parseInlineRuns
//
// Exposes: window.PdfRenderer = { renderMarkdownToPdf(md) -> jsPDF }
//          and renderMarkdownToBlob(md) -> Blob

(function (root) {
  function getJsPDF() {
    if (root.jspdf && root.jspdf.jsPDF) return root.jspdf.jsPDF;
    if (root.jsPDF) return root.jsPDF;
    throw new Error("jsPDF not loaded");
  }
  function getCore() {
    if (!root.ResumeCore) throw new Error("ResumeCore not loaded");
    return root.ResumeCore;
  }

  // Layout constants (in points; 1 in = 72 pt; jsPDF default unit = pt)
  const PAGE = {
    marginX: 54,    // 0.75 in
    marginTop: 54,
    marginBottom: 54,
  };
  const BASE_SIZE = 10.5;
  const LINE_GAP = 1.25;
  const H_SIZES = { 1: 18, 2: 13.5, 3: 12, 4: 11.25, 5: 11, 6: 11 };
  const H_SPACE_BEFORE = { 1: 0, 2: 10, 3: 6, 4: 4, 5: 4, 6: 4 };
  const H_SPACE_AFTER = { 1: 6, 2: 4, 3: 2, 4: 2, 5: 2, 6: 2 };

  function renderMarkdownToPdf(md) {
    const jsPDF = getJsPDF();
    const Core = getCore();
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const contentWidth = pageWidth - 2 * PAGE.marginX;

    let cursorY = PAGE.marginTop;

    function ensureSpace(needed) {
      if (cursorY + needed > pageHeight - PAGE.marginBottom) {
        doc.addPage();
        cursorY = PAGE.marginTop;
      }
    }

    function setRunFont(run) {
      let style = "normal";
      if (run.bold && run.italic) style = "bolditalic";
      else if (run.bold) style = "bold";
      else if (run.italic) style = "italic";
      const family = run.code ? "courier" : "helvetica";
      doc.setFont(family, style);
    }

    function measureRun(run, size) {
      doc.setFontSize(size);
      setRunFont(run);
      return doc.getTextWidth(run.text);
    }

    // Lay out a sequence of runs into wrapped lines that each fit `maxWidth`.
    // Returns lines = [[ {text,bold,italic,code,url?, width, size} ... ], ...]
    function layoutRuns(runs, maxWidth, size) {
      const lines = [[]];
      const spaceWidths = new Map(); // per font signature

      function spaceWidth(run) {
        const key = (run.bold ? "B" : "") + (run.italic ? "I" : "") + (run.code ? "C" : "");
        if (spaceWidths.has(key)) return spaceWidths.get(key);
        doc.setFontSize(size);
        setRunFont(run);
        const w = doc.getTextWidth(" ");
        spaceWidths.set(key, w);
        return w;
      }

      for (const run of runs) {
        const words = run.text.split(/(\s+)/); // keep whitespace tokens
        for (const tok of words) {
          if (!tok) continue;
          if (/^\s+$/.test(tok)) {
            // collapse to single space; only add if last item on line isn't space
            const line = lines[lines.length - 1];
            if (line.length && !line[line.length - 1].isSpace) {
              line.push({ isSpace: true, run, width: spaceWidth(run), text: " " });
            }
            continue;
          }
          doc.setFontSize(size);
          setRunFont(run);
          const w = doc.getTextWidth(tok);
          let line = lines[lines.length - 1];
          const lineWidth = line.reduce((s, p) => s + p.width, 0);
          if (lineWidth + w > maxWidth && line.length) {
            // trim trailing space
            if (line[line.length - 1].isSpace) line.pop();
            lines.push([]);
            line = lines[lines.length - 1];
          }
          line.push({ ...run, text: tok, width: w, size });
        }
      }
      // trim trailing space on last line
      const last = lines[lines.length - 1];
      if (last.length && last[last.length - 1].isSpace) last.pop();
      return lines.filter(l => l.length);
    }

    function drawLines(lines, startX, size, lineHeight) {
      for (const line of lines) {
        ensureSpace(lineHeight);
        let x = startX;
        for (const piece of line) {
          doc.setFontSize(piece.size || size);
          setRunFont(piece);
          if (piece.url) doc.setTextColor(0, 100, 200); else doc.setTextColor(0, 0, 0);
          doc.text(piece.text, x, cursorY);
          if (piece.url) {
            try { doc.link(x, cursorY - size, piece.width, size, { url: piece.url }); } catch {}
          }
          x += piece.width;
        }
        cursorY += lineHeight;
      }
      doc.setTextColor(0, 0, 0);
    }

    const blocks = Core.parseMarkdownBlocks(md);

    for (const block of blocks) {
      if (block.type === "h") {
        const size = H_SIZES[block.level] || BASE_SIZE;
        cursorY += H_SPACE_BEFORE[block.level] || 0;
        ensureSpace(size + 4);
        const runs = Core.parseInlineRuns(block.text).map(r => ({ ...r, bold: true }));
        const lines = layoutRuns(runs, contentWidth, size);
        drawLines(lines, PAGE.marginX, size, size * LINE_GAP);
        if (block.level <= 2) {
          // underline rule
          doc.setDrawColor(180, 180, 180);
          doc.setLineWidth(0.5);
          const y = cursorY - size * LINE_GAP + 2;
          doc.line(PAGE.marginX, y, pageWidth - PAGE.marginX, y);
        }
        cursorY += H_SPACE_AFTER[block.level] || 0;
        continue;
      }
      if (block.type === "hr") {
        ensureSpace(10);
        doc.setDrawColor(180, 180, 180);
        doc.setLineWidth(0.5);
        doc.line(PAGE.marginX, cursorY, pageWidth - PAGE.marginX, cursorY);
        cursorY += 8;
        continue;
      }
      if (block.type === "p") {
        const runs = Core.parseInlineRuns(block.text);
        const lines = layoutRuns(runs, contentWidth, BASE_SIZE);
        drawLines(lines, PAGE.marginX, BASE_SIZE, BASE_SIZE * LINE_GAP);
        cursorY += 3;
        continue;
      }
      if (block.type === "list") {
        const indent = 14;
        const bulletX = PAGE.marginX + 4;
        const textX = PAGE.marginX + indent;
        const itemWidth = contentWidth - indent;
        let idx = 1;
        for (const item of block.items) {
          const runs = Core.parseInlineRuns(item);
          const lines = layoutRuns(runs, itemWidth, BASE_SIZE);
          if (!lines.length) continue;
          ensureSpace(BASE_SIZE * LINE_GAP);
          // draw bullet on the first line of this item
          doc.setFontSize(BASE_SIZE);
          doc.setFont("helvetica", "normal");
          doc.setTextColor(0, 0, 0);
          const marker = block.ordered ? (idx + ".") : "•";
          doc.text(marker, bulletX, cursorY);
          drawLines(lines, textX, BASE_SIZE, BASE_SIZE * LINE_GAP);
          idx++;
        }
        cursorY += 3;
        continue;
      }
    }

    return doc;
  }

  function renderMarkdownToBlob(md) {
    const doc = renderMarkdownToPdf(md);
    return doc.output("blob");
  }

  root.PdfRenderer = { renderMarkdownToPdf, renderMarkdownToBlob };
})(typeof self !== "undefined" ? self : this);
