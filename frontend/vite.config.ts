import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function edgeTtsPlugin(): Plugin {
  const cacheDir = path.resolve(__dirname, 'public/audio_cache');
  if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
  }

  const inFlight = new Map<string, Promise<boolean>>();

  return {
    name: 'edge-tts-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/tts')) {
          return next();
        }

        try {
          const reqUrl = new URL(req.url, 'http://localhost');
          const rawText = reqUrl.searchParams.get('text') || '';
          const text = rawText.trim();
          const voice = reqUrl.searchParams.get('voice') || 'en-GB-SoniaNeural';
          const rateParam = reqUrl.searchParams.get('rate') || '0.95';

          if (!text) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Text parameter is required' }));
            return;
          }

          // Safety check: skip if contains Vietnamese letters
          const hasVietnamese = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text);
          if (hasVietnamese) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Vietnamese text is not permitted in English TTS' }));
            return;
          }

          // Rate calculation (0.95 -> -5%, 1.0 -> +0%, 0.85 -> -15%)
          const rateNum = parseFloat(rateParam);
          const ratePercent = Math.round((rateNum - 1.0) * 100);
          const rateStr = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;

          // Consistent normalized hash
          const normKey = `${voice}_${rateStr}_${text.toLowerCase().replace(/\s+/g, ' ')}`;
          const hash = crypto.createHash('md5').update(normKey).digest('hex');
          const filePath = path.join(cacheDir, `${hash}.mp3`);

          // Fast-path: if audio file already exists and is non-empty, stream immediately
          if (fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            fs.createReadStream(filePath).pipe(res);
            return;
          }

          // Deduplicate concurrent requests for the exact same hash
          let genPromise = inFlight.get(hash);
          if (!genPromise) {
            genPromise = new Promise<boolean>((resolve) => {
              const pyArgs = [
                '-m', 'edge_tts',
                '--voice', voice,
                `--rate=${rateStr}`,
                '--text', text,
                '--write-media', filePath
              ];

              execFile('python', pyArgs, (err) => {
                if (err || !fs.existsSync(filePath) || fs.statSync(filePath).size < 500) {
                  console.error('[edge-tts-server] Child process error:', err?.message || 'Empty file');
                  resolve(false);
                } else {
                  resolve(true);
                }
              });
            });

            inFlight.set(hash, genPromise);
            genPromise.finally(() => {
              inFlight.delete(hash);
            });
          }

          const success = await genPromise;

          if (success && fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            fs.createReadStream(filePath).pipe(res);
          } else {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'TTS audio file could not be generated' }));
          }
        } catch (err: any) {
          console.error('[edge-tts-server] Middleware exception:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message || 'TTS generation failed' }));
        }
      });
    }
  };
}

function localVideoStreamPlugin(): Plugin {
  const courseDirs: Record<string, string> = {
    b1: 'D:\\youtube\\04_Videos',
    b2: 'D:\\youtube\\05_Videos_B2',
    c1c2: 'D:\\youtube\\06_Videos_C1C2',
  };

  const resolveVideoFile = (course: string, unit: number, type: string): string | null => {
    const baseDir = courseDirs[course];
    if (!baseDir || !fs.existsSync(baseDir)) return null;

    const padded = String(unit).padStart(2, '0');
    const entries = fs.readdirSync(baseDir, { withFileTypes: true });
    const unitFolder = entries.find(
      (e) => e.isDirectory() && (e.name.startsWith(`Unit_${padded}_`) || e.name.startsWith(`Unit_${unit}_`))
    );
    if (!unitFolder) return null;

    const folderPath = path.join(baseDir, unitFolder.name);
    const mp4s = fs
      .readdirSync(folderPath)
      .filter((f) => f.toLowerCase().endsWith('.mp4'))
      .sort();

    if (type === 'master') {
      const master = mp4s.find((f) => f.toLowerCase().includes('master'));
      return master ? path.join(folderPath, master) : null;
    }

    const shorts = mp4s.filter((f) => f.toLowerCase().includes('short'));
    if (type === 'short1' && shorts[0]) return path.join(folderPath, shorts[0]);
    if (type === 'short2' && shorts[1]) return path.join(folderPath, shorts[1]);

    return null;
  };

  return {
    name: 'local-video-stream',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/api/video-stream')) {
          return next();
        }

        try {
          const reqUrl = new URL(req.url, 'http://localhost');
          const course = (reqUrl.searchParams.get('course') || 'b1').toLowerCase();
          const unit = parseInt(reqUrl.searchParams.get('unit') || '0', 10);
          const type = (reqUrl.searchParams.get('type') || 'master').toLowerCase();

          if (!unit || isNaN(unit)) {
            res.statusCode = 400;
            res.end('Invalid unit');
            return;
          }

          const videoPath = resolveVideoFile(course, unit, type);
          if (!videoPath || !fs.existsSync(videoPath)) {
            res.statusCode = 404;
            res.end('Video not found');
            return;
          }

          const stat = fs.statSync(videoPath);
          const fileSize = stat.size;
          const range = req.headers.range;

          if (req.method === 'HEAD') {
            res.writeHead(200, {
              'Content-Length': fileSize,
              'Content-Type': 'video/mp4',
              'Accept-Ranges': 'bytes',
            });
            res.end();
            return;
          }

          if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + 2 * 1024 * 1024 - 1, fileSize - 1);

            if (isNaN(start) || start >= fileSize || end >= fileSize || start > end) {
              res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
              res.end();
              return;
            }

            const chunkSize = end - start + 1;
            res.writeHead(206, {
              'Content-Range': `bytes ${start}-${end}/${fileSize}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': chunkSize,
              'Content-Type': 'video/mp4',
              'Cache-Control': 'public, max-age=3600',
            });

            const stream = fs.createReadStream(videoPath, { start, end });
            req.on('close', () => stream.destroy());
            stream.pipe(res);
          } else {
            res.writeHead(200, {
              'Content-Length': fileSize,
              'Content-Type': 'video/mp4',
              'Accept-Ranges': 'bytes',
              'Cache-Control': 'public, max-age=3600',
            });
            const stream = fs.createReadStream(videoPath);
            req.on('close', () => stream.destroy());
            stream.pipe(res);
          }
        } catch (err: any) {
          console.error('[local-video-stream] Error:', err);
          res.statusCode = 500;
          res.end('Video streaming error');
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), edgeTtsPlugin(), localVideoStreamPlugin()],
});
