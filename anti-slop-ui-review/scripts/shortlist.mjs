import { readFileSync } from 'node:fs';

const nonempty = value => typeof value === 'string' && value.trim().length > 0;
try {
  if (!process.argv[2]) throw new Error('Usage: node scripts/shortlist.mjs short-list.json');
  const { task, surface, evidence, candidates } = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  if (![task, surface].every(nonempty) || !Array.isArray(evidence) || !evidence.length || !evidence.every(nonempty)) {
    throw new Error('Provide the task, surface and observed evidence.');
  }
  if (!Array.isArray(candidates) || candidates.length < 2 || candidates.length > 3) {
    throw new Error('Choose two or three candidates.');
  }
  const stages = new Set();
  for (const candidate of candidates) {
    if (![candidate?.stage, candidate?.skill, candidate?.job].every(nonempty)) {
      throw new Error('Each candidate needs a stage, skill and concrete job.');
    }
    const stage = candidate.stage.trim().toLowerCase();
    if (stages.has(stage)) throw new Error('Give each skill a separate review stage.');
    stages.add(stage);
  }
  console.log(`# ${surface} review\n\nTask: ${task}\n\nEvidence: ${evidence.join(', ')}\n\n## Assignment\n`);
  console.log(candidates.map(({ skill, job }) => `- **${skill}** · ${job}`).join('\n'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
