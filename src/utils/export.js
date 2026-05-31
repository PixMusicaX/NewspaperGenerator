import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Helper to get newspaper CSS styles for self-contained HTML download
const getNewspaperStyles = (paperColor, inkColor, titleFont, bodyFont) => `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --paper-color: ${paperColor};
    --ink-color: ${inkColor};
    --rule-color: ${inkColor};
  }

  body {
    margin: 0;
    padding: 0;
    background: var(--paper-color);
  }

  .newspaper {
    width: 1920px;
    height: 1080px;
    background: var(--paper-color);
    color: var(--ink-color);
    position: relative;
    overflow: hidden;
    padding: 0;
    box-sizing: border-box;
    font-family: '${bodyFont}', 'Libre Baskerville', serif;
  }

  .np-vignette {
    position: absolute;
    inset: 0;
    box-shadow: inset 0 0 160px rgba(80, 50, 10, 0.32);
    pointer-events: none;
    z-index: 10;
  }

  .np-masthead {
    margin: 15px 28px 0;
    border-top: 3.5px double var(--rule-color);
    border-bottom: 3.5px double var(--rule-color);
    text-align: center;
    padding: 8px 0 6px;
  }

  .np-masthead-meta {
    display: flex;
    justify-content: space-between;
    font-family: 'IM Fell English', serif;
    font-size: 11px;
    color: var(--ink-color);
    opacity: 0.85;
    padding: 0 16px;
    margin-bottom: 3px;
  }

  .np-title {
    font-family: '${titleFont}', 'UnifrakturMaguntia', cursive;
    font-size: 96px;
    color: var(--ink-color);
    line-height: 0.95;
    letter-spacing: 2px;
    font-weight: normal;
  }

  .np-tagline {
    font-family: 'IM Fell English', serif;
    font-size: 12.5px;
    letter-spacing: 8px;
    color: var(--ink-color);
    opacity: 0.85;
    text-transform: uppercase;
    margin-top: 3px;
  }

  .np-masthead hr {
    border: none;
    border-top: 1.5px solid var(--rule-color);
    margin: 4px 0;
    opacity: 0.7;
  }

  .np-ticker {
    background: var(--rule-color);
    color: var(--paper-color);
    font-family: 'IM Fell English', serif;
    font-size: 9.5px;
    letter-spacing: 4px;
    text-align: center;
    padding: 3px 0;
    margin: 0 28px;
    text-transform: uppercase;
  }

  .np-body {
    display: flex;
    height: calc(1080px - 188px);
    padding: 10px 28px 8px;
    gap: 0;
  }

  .np-col {
    flex: 1;
    padding: 0 9px;
    overflow: hidden;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .np-col-rule {
    width: 1px;
    background: var(--rule-color);
    opacity: 0.3;
    margin: 0 3px;
    flex-shrink: 0;
  }

  .np-article-head {
    font-family: 'Playfair Display', serif;
    font-weight: 900;
    color: var(--ink-color);
    line-height: 1.08;
    margin-bottom: 6px;
    border-bottom: 1.5px solid var(--rule-color);
    padding-bottom: 4px;
    word-wrap: break-word;
  }

  .np-article-head.xl  { font-size: 28px; }
  .np-article-head.lg  { font-size: 21px; }
  .np-article-head.md  { font-size: 15px; }
  .np-article-head.sm  { font-size: 12px; }

  .np-byline {
    font-family: 'IM Fell English', serif;
    font-size: 9.5px;
    font-style: italic;
    color: var(--ink-color);
    opacity: 0.75;
    border-bottom: 0.5px solid var(--ink-color);
    padding-bottom: 2.5px;
    margin-bottom: 6px;
  }

  .np-body-text {
    font-family: '${bodyFont}', 'IM Fell English', serif;
    font-size: 11.5px;
    color: var(--ink-color);
    opacity: 0.9;
    line-height: 1.45;
    hyphens: auto;
    word-wrap: break-word;
  }

  .np-body-text p {
    text-indent: 14px;
    margin-bottom: 0;
    text-align: justify;
  }

  .np-body-text p:first-of-type,
  .np-body-text p.dropcap {
    text-indent: 0;
  }

  .np-body-text p.dropcap::first-letter {
    font-family: 'UnifrakturMaguntia', cursive;
    font-size: 42px;
    float: left;
    line-height: 0.72;
    margin: 2px 4px 0 0;
    color: var(--ink-color);
  }

  .np-rule {
    border: none;
    border-top: 1.5px solid var(--rule-color);
    margin: 6px 0;
  }

  .np-rule.thin {
    border-top-width: 0.5px;
    opacity: 0.45;
    margin: 5px 0;
  }

  .np-img-box {
    border: 1.5px dashed var(--ink-color);
    opacity: 0.8;
    background: rgba(120, 90, 30, 0.04);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 5px 0;
    position: relative;
    overflow: hidden;
  }

  .np-img-box-num {
    font-family: 'Playfair Display', serif;
    font-size: 11px;
    font-weight: 700;
    color: var(--ink-color);
  }

  .np-img-box-label {
    font-family: 'IM Fell English', serif;
    font-size: 8px;
    color: var(--ink-color);
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  .np-ad-box {
    border: 2px solid var(--rule-color);
    padding: 8px;
    text-align: center;
    margin-top: auto;
    margin-bottom: 4px;
  }

  .np-ad-title {
    font-family: 'UnifrakturMaguntia', cursive;
    font-size: 18px;
    color: var(--ink-color);
  }

  .np-ad-body {
    font-family: 'IM Fell English', serif;
    font-size: 8px;
    color: var(--ink-color);
    opacity: 0.85;
    font-style: italic;
    margin-top: 4px;
  }
`;

// Export as self-contained HTML page
export const downloadAsHTML = (elementId, name, paperColor, inkColor, titleFont, bodyFont) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const fontImports = `<link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=IM+Fell+English:ital@0;1&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cinzel+Decorative:wght@700&family=Special+Elite&family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap" rel="stylesheet">`;
  const customStyles = `<style>${getNewspaperStyles(paperColor, inkColor, titleFont, bodyFont)}</style>`;
  
  // Clone element content but remove transform wrapper styles if present
  const content = element.outerHTML.replace(/style="[^"]*transform:[^"]*"/g, '');
  
  const fullHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${name}</title>
  ${fontImports}
  ${customStyles}
</head>
<body>
  ${content}
</body>
</html>`;

  const blob = new Blob([fullHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.html`;
  a.click();
  URL.revokeObjectURL(url);
};

// Export as PNG image (high-res 2x scale)
export const downloadAsPNG = async (elementId, name) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Temporarily reset transform so html2canvas renders the full 1920x1080 canvas
  const originalTransform = element.style.transform;
  element.style.transform = 'none';

  try {
    const canvas = await html2canvas(element, {
      width: 1920,
      height: 1080,
      scale: 2, // 2x scaling for ultra high quality 3840x2160 output
      useCORS: true,
      logging: false,
      backgroundColor: null,
    });

    // Restore original zoom transform
    element.style.transform = originalTransform;

    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png`;
    a.click();
  } catch (error) {
    console.error('Error rendering PNG:', error);
    // Restore transform in case of error
    element.style.transform = originalTransform;
  }
};

// Export as PDF (landscape Broad-sheet layout)
export const downloadAsPDF = async (elementId, name) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Temporarily reset transform
  const originalTransform = element.style.transform;
  element.style.transform = 'none';

  try {
    const canvas = await html2canvas(element, {
      width: 1920,
      height: 1080,
      scale: 2, // High DPI capture
      useCORS: true,
      logging: false,
      backgroundColor: null,
    });

    element.style.transform = originalTransform;

    const imgData = canvas.toDataURL('image/png');
    
    // Landscape PDF setup
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1920, 1080],
    });

    pdf.addImage(imgData, 'PNG', 0, 0, 1920, 1080);
    pdf.save(`${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    element.style.transform = originalTransform;
  }
};
