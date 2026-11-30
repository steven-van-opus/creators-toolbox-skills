import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { access } from 'node:fs/promises';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const [pagePath, outputPath, secondsArg = '9'] = process.argv.slice(2);
const duration = Number(secondsArg);
if (!pagePath || !outputPath || !/^.+\.mp4$/i.test(outputPath) || !Number.isFinite(duration) || duration <= 0 || duration > 120) {
  throw new Error('Usage: node export.mjs <HTML> <output.mp4> [seconds between 0 and 120]');
}
await access(pagePath);

const browser = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
const fps = 24;
try {
  const page = await browser.newPage();
  page.on('pageerror', error => console.error(error.message));
  await page.goto(pathToFileURL(pagePath).href);
  const encoder = spawn('ffmpeg', [
    '-nostdin', '-n', '-hide_banner', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(fps), '-vcodec', 'png', '-i', 'pipe:0',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outputPath,
  ], { stdio: ['pipe', 'ignore', 'inherit'] });

  async function* frames() {
    for (let frame = 0; frame < Math.ceil(duration * fps); frame++) {
      const png = await page.evaluate((at) => {
        window.renderClipFrame(at);
        return document.querySelector('canvas').toDataURL('image/png').split(',')[1];
      }, frame / fps);
      yield Buffer.from(png, 'base64');
    }
  }
  try {
    const [[code]] = await Promise.all([
      once(encoder, 'close'),
      pipeline(Readable.from(frames()), encoder.stdin),
    ]);
    if (code !== 0) throw new Error('FFmpeg could not export the clip.');
  } finally {
    if (encoder.exitCode === null) encoder.kill();
  }
} finally {
  await browser.close();
}
