import { readFileSync } from 'node:fs';

const hasText = text => typeof text === 'string' && text.trim() !== '';

function render({ title, purpose, action, beats, static: staticTreatment }) {
  if (![title, purpose, action, staticTreatment].every(hasText)) {
    throw new Error('Provide a title, purpose, action and static treatment.');
  }
  if (!Array.isArray(beats) || beats.length < 2 || beats.some(beat =>
    !hasText(beat?.reader) || !hasText(beat?.motion))) {
    throw new Error('Provide at least two beats, each with a reading goal and a motion cue.');
  }
  return [
    `# ${title}`, '', purpose, `Primary action: ${action}`, '',
    '## Scene order', '',
    ...beats.map((beat, index) => `${index + 1}. ${beat.reader} ${beat.motion}`),
    '', '## Layout and acceptance checks', '',
    '- Use native scrolling. End the sticky region at the last beat.',
    `- Reduced motion or unsupported animation: ${staticTreatment}`,
    '- Keep the action in document order and use a visible keyboard focus style.',
    '- Check text at a narrow width and with zoom. Confirm the action works before adding motion.',
  ].join('\n');
}

try {
  if (!process.argv[2]) throw new Error('Usage: node scripts/brief.mjs scene.json');
  console.log(render(JSON.parse(readFileSync(process.argv[2], 'utf8'))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
