/**
 * Builds a ~90s DreamHouse platform intro MP4 from storyboard frames.
 * Usage: node scripts/build-intro-video.js
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'scripts', 'intro-frames');
const OUT_DIR = path.join(ROOT, 'public', 'videos');
const OUT_FILE = path.join(OUT_DIR, 'dreamhouse-intro.mp4');
const WORK = path.join(ROOT, 'scripts', '.intro-work');

const slides = [
  {
    file: 'intro-01-title.jpg',
    duration: 12,
    caption: 'DreamHouse — 3D · AI · Web3 real estate',
  },
  {
    file: 'intro-02-3d.jpg',
    duration: 15,
    caption: 'Tour tokenized homes in immersive 3D before you invest',
  },
  {
    file: 'intro-03-ai.jpg',
    duration: 15,
    caption: 'AI ranks opportunities with clear yield and risk signals',
  },
  {
    file: 'intro-04-nft.jpg',
    duration: 16,
    caption: 'Own fractional NFT shares starting from just $10',
  },
  {
    file: 'intro-05-market.jpg',
    duration: 15,
    caption: 'Fund on primary markets — trade anytime on secondary',
  },
  {
    file: 'intro-06-cta.jpg',
    duration: 17,
    caption: 'Connect your wallet. Explore the marketplace today.',
  },
];

function escapeDrawtext(text) {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/:/g, '\\:')
    .replace(/'/g, "\\'")
    .replace(/%/g, '\\%');
}

function main() {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    console.error('ffmpeg-static binary not found');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(WORK, { recursive: true });

  const segmentPaths = [];

  slides.forEach((slide, i) => {
    const input = path.join(ASSETS, slide.file);
    if (!fs.existsSync(input)) {
      console.error('Missing frame:', input);
      process.exit(1);
    }

    const segment = path.join(WORK, `seg-${String(i + 1).padStart(2, '0')}.mp4`);
    const fadeOutStart = Math.max(slide.duration - 1, 0.5);
    const caption = escapeDrawtext(slide.caption);

    // Scale to 1920x1080, mild Ken Burns zoom, fade, and burned-in caption
    const filter = [
      `scale=1920:1080:force_original_aspect_ratio=decrease`,
      `pad=1920:1080:(ow-iw)/2:(oh-ih)/2`,
      `setsar=1`,
      `zoompan=z='min(1.08,1+0.0008*on)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${slide.duration * 30}:s=1920x1080:fps=30`,
      `fade=t=in:st=0:d=0.8`,
      `fade=t=out:st=${fadeOutStart}:d=0.9`,
      `drawbox=x=0:y=ih-110:w=iw:h=110:color=black@0.55:t=fill`,
      `drawtext=text='${caption}':fontcolor=white:fontsize=36:x=(w-text_w)/2:y=h-70:shadowcolor=black@0.6:shadowx=2:shadowy=2`,
    ].join(',');

    const args = [
      '-y',
      '-loop',
      '1',
      '-i',
      input,
      '-vf',
      filter,
      '-t',
      String(slide.duration),
      '-r',
      '30',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-preset',
      'veryfast',
      '-crf',
      '20',
      segment,
    ];

    console.log(`Encoding slide ${i + 1}/${slides.length} (${slide.duration}s)…`);
    const result = spawnSync(ffmpegPath, args, { encoding: 'utf8' });
    if (result.status !== 0) {
      console.error(result.stderr || result.stdout);
      process.exit(result.status || 1);
    }
    segmentPaths.push(segment);
  });

  const listFile = path.join(WORK, 'concat.txt');
  fs.writeFileSync(
    listFile,
    segmentPaths.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'),
    'utf8'
  );

  console.log('Concatenating final intro…');
  const concat = spawnSync(
    ffmpegPath,
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listFile,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      '-crf',
      '20',
      OUT_FILE,
    ],
    { encoding: 'utf8' }
  );

  if (concat.status !== 0) {
    console.error(concat.stderr || concat.stdout);
    process.exit(concat.status || 1);
  }

  const total = slides.reduce((n, s) => n + s.duration, 0);
  const sizeMb = (fs.statSync(OUT_FILE).size / (1024 * 1024)).toFixed(2);
  console.log(`Done: ${OUT_FILE}`);
  console.log(`Duration ~${total}s · ${sizeMb} MB`);

  // Cleanup work segments
  for (const p of segmentPaths) {
    try {
      fs.unlinkSync(p);
    } catch (_) {
      /* ignore */
    }
  }
  try {
    fs.unlinkSync(listFile);
    fs.rmdirSync(WORK);
  } catch (_) {
    /* ignore */
  }
}

main();
