// ============================================================
// story.js — line-by-line reveal for the "Our Story" paragraph
// Add this file next to story.css, and add this line to
// story.html right before </body> (after your other scripts):
//   <script src="story.js"></script>
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paragraph = document.querySelector('.story-text');
  if (!paragraph || prefersReducedMotion) return;

  // Wait for the italic Playfair Display font to finish loading before
  // measuring line breaks — otherwise the fallback font's different
  // width can throw off where lines actually wrap.
  if (document.fonts && document.fonts.ready) {
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      revealByLine(paragraph);
    };
    document.fonts.ready.then(run);
    setTimeout(run, 500); // safety net in case fonts.ready never resolves
  } else {
    revealByLine(paragraph);
  }
});

function revealByLine(paragraph) {
  const originalText = paragraph.textContent.trim().replace(/\s+/g, ' ');
  const words = originalText.split(' ');

  // Step 1: lay out each word in its own span so we can read back
  // its offsetTop and figure out which visual line it landed on.
  paragraph.innerHTML = words
    .map(word => `<span class="reveal-measure">${word}</span>`)
    .join(' ');

  const wordEls = Array.from(paragraph.querySelectorAll('.reveal-measure'));
  if (!wordEls.length) return;

  const lines = [];
  let currentTop = null;
  let currentLine = [];

  wordEls.forEach(wordEl => {
    const top = wordEl.offsetTop;
    if (currentTop === null || Math.abs(top - currentTop) < 2) {
      currentLine.push(wordEl.textContent);
      currentTop = top;
    } else {
      lines.push(currentLine);
      currentLine = [wordEl.textContent];
      currentTop = top;
    }
  });
  if (currentLine.length) lines.push(currentLine);

  // Step 2: rebuild the paragraph as one overflow-hidden wrapper per
  // line, each containing an inner span that slides in from the left.
  const baseDelay = 0.55;
  const stepDelay = 0.14;

  paragraph.innerHTML = lines
    .map((lineWords, i) => {
      const delay = (baseDelay + i * stepDelay).toFixed(2);
      const text = lineWords.join(' ');
      return `<span class="reveal-line"><span class="reveal-line-inner" style="--line-delay:${delay}s">${text}</span></span>`;
    })
    .join('');
}