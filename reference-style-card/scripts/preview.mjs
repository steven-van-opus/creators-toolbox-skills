import { readFileSync } from 'node:fs';

const escape = text => text.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function luminance(color) {
  const channels = [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((first, second) => first - second);
  return (light + 0.05) / (dark + 0.05);
}

function render(card) {
  const { eyebrow, headline, body, traits, spacing } = card;
  const { paper, ink, accent } = card.palette ?? {};
  if ([eyebrow, headline, body, traits].some(text => typeof text !== 'string' || !text.trim())) {
    throw new Error('Supply nonempty eyebrow, headline, body and traits fields.');
  }
  if (![paper, ink, accent].every(color => typeof color === 'string' && /^#[a-f\d]{6}$/i.test(color))) {
    throw new Error('Supply six-digit hex colors for paper, ink and accent.');
  }
  if (!Number.isInteger(spacing) || spacing < 8 || spacing > 64) {
    throw new Error('Supply a spacing value from 8 to 64 pixels.');
  }
  for (const color of [paper, accent]) {
    if (contrast(color, ink) < 4.5) {
      throw new Error('Choose an ink color with at least 4.5:1 contrast on paper and accent.');
    }
  }
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(headline)}</title>
<style>
  * { box-sizing: border-box }
  body { margin: 0; background: ${paper}; color: ${ink}; font: 20px/1.55 system-ui, sans-serif }
  main { width: min(90%, 1000px); margin: 12vh auto; display: grid; gap: ${spacing}px }
  h1 { font: 700 clamp(3rem, 9vw, 7rem)/.95 Georgia, serif; margin: 0; max-width: 10ch }
  p { margin: 0; max-width: 48ch }
  small { font-size: .85em; font-weight: 700 }
  aside { background: ${accent}; padding: ${spacing}px; max-width: 40ch }
</style>
<main><small>${escape(eyebrow)}</small><h1>${escape(headline)}</h1>
<p>${escape(body)}</p><aside>${escape(traits)}</aside></main>
</html>`;
}

try {
  if (!process.argv[2]) throw new Error('Usage: node scripts/preview.mjs card.json');
  console.log(render(JSON.parse(readFileSync(process.argv[2], 'utf8'))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
