/**
 * Gera ficheiros MP3 via ElevenLabs para ensaios do Montaigne.
 *
 * Uso:
 *   export ELEVENLABS_API_KEY=sk_...
 *   node scripts/generate-audio.mjs of-friendship of-solitude
 *   node scripts/generate-audio.mjs --list-voices   (lista vozes disponíveis)
 *   node scripts/generate-audio.mjs --all            (gera todos os ensaios)
 */

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ESSAYS_DIR = join(ROOT, 'src/content/essays');
const AUDIO_DIR = join(ROOT, 'public/audio');

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('❌  ELEVENLABS_API_KEY não definida. Corre: export ELEVENLABS_API_KEY=sk_...');
  process.exit(1);
}

// Voz padrão: "Daniel" (British English, authoritative)
// Corre com --list-voices para ver todas as opções
const DEFAULT_VOICE_ID = 'onwK4e9ZLuTAKqWW03F9';
const MODEL_ID = 'eleven_multilingual_v2';

// ─── Helpers ────────────────────────────────────────────────────────────────

function stripMarkdown(text) {
  return text
    .replace(/^---[\s\S]*?---\n/, '')   // remove frontmatter
    .replace(/^>\s*/gm, '')             // remove blockquote markers
    .replace(/[*_`]/g, '')              // remove emphasis markers
    .replace(/\n{3,}/g, '\n\n')         // normaliza espaços
    .trim();
}

async function listVoices() {
  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': API_KEY },
  });
  const data = await res.json();
  console.log('\nVozes disponíveis:\n');
  data.voices
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach(v => console.log(`  ${v.voice_id}  ${v.name}  (${v.labels?.accent ?? '—'}, ${v.labels?.gender ?? '—'})`));
}

async function generateAudio(slug) {
  const filePath = join(ESSAYS_DIR, `${slug}.md`);
  let raw;
  try {
    raw = readFileSync(filePath, 'utf8');
  } catch {
    console.error(`❌  Ensaio não encontrado: ${slug}.md`);
    return false;
  }

  const text = stripMarkdown(raw);
  console.log(`🎙  A gerar áudio para "${slug}" (${text.length} caracteres)…`);

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${DEFAULT_VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.55,
        similarity_boost: 0.75,
        style: 0.2,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error(`❌  Erro da API (${res.status}): ${err}`);
    return false;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = join(AUDIO_DIR, `${slug}.mp3`);
  writeFileSync(outPath, buffer);
  console.log(`✓   Guardado em public/audio/${slug}.mp3 (${(buffer.length / 1024).toFixed(0)} KB)`);
  return true;
}

// ─── Main ───────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);

if (args.includes('--list-voices')) {
  await listVoices();
  process.exit(0);
}

let slugs = args.filter(a => !a.startsWith('--'));

if (args.includes('--all')) {
  slugs = readdirSync(ESSAYS_DIR)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace('.md', ''));
}

if (slugs.length === 0) {
  console.error('Uso: node scripts/generate-audio.mjs <slug> [slug...]\n       node scripts/generate-audio.mjs --all\n       node scripts/generate-audio.mjs --list-voices');
  process.exit(1);
}

for (const slug of slugs) {
  await generateAudio(slug);
}
