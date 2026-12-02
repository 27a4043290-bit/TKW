#!/usr/bin/env node
/*
 * relink.js — tự sửa lại đường dẫn (href / src / url() / chuỗi trong JS) sau khi đổi cấu trúc thư mục.
 *
 * Cách dùng (chạy trong thư mục "The muse"):
 *   node relink.js              -> chỉ XEM TRƯỚC những gì sẽ đổi (không sửa gì)
 *   node relink.js --write      -> sửa thật vào file
 *   node relink.js "đường/dẫn/tới/The muse" [--write]
 *
 * Nguyên tắc: với mỗi đường dẫn tới một file (.html .css .js .png ...) mà HIỆN TẠI KHÔNG TRỎ ĐÚNG,
 * script tìm file cùng tên trong dự án rồi viết lại thành đường dẫn tương đối đúng.
 * Đường dẫn đã đúng thì giữ nguyên, link http(s)/mailto/#... thì bỏ qua. Chạy nhiều lần vẫn an toàn.
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const ROOT = path.resolve(args.find(a => !a.startsWith('--')) || '.');
const SKIP_DIRS = new Set(['.git', 'node_modules', '.vscode', '.idea']);
const LINK_EXT = /\.(html?|css|js|mjs|json|png|jpe?g|gif|webp|svg|ico|avif|mp4|webm|mp3|woff2?|ttf|otf|pdf)$/i;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

if (!fs.existsSync(ROOT)) { console.error('Không thấy thư mục: ' + ROOT); process.exit(1); }
const files = walk(ROOT);
const byName = new Map();                       // tên file (chữ thường) -> [đường dẫn đầy đủ]
for (const f of files) {
  const k = path.basename(f).toLowerCase();
  if (!byName.has(k)) byName.set(k, []);
  byName.get(k).push(f);
}
const htmlFiles = files.filter(f => /\.html?$/i.test(f));
const cssFiles = files.filter(f => /\.css$/i.test(f));
const jsFiles = files.filter(f => /\.m?js$/i.test(f));

const rel = p => path.relative(ROOT, p).split(path.sep).join('/');
const safeDecode = s => { try { return decodeURI(s); } catch { return s; } };
const splitRef = ref => { const m = ref.match(/^([^?#]*)([?#][\s\S]*)?$/); return [m[1], m[2] || '']; };
const skipRef = pathPart =>
  !pathPart || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(pathPart) || pathPart.includes('${') ||
  pathPart.includes('{{') || /[\s<>]/.test(pathPart) || !LINK_EXT.test(pathPart) ||
  path.basename(pathPart).startsWith('.');

const changes = [];      // {file, from, to}
const warnings = [];     // chuỗi mô tả
const unresolved = [];   // {file, ref}

// Tìm file đích cho đường dẫn `pathPart` (đã bỏ ?query và #hash)
function findTarget(pathPart) {
  const cands = byName.get(path.basename(safeDecode(pathPart)).toLowerCase());
  if (!cands) return { none: true };
  if (cands.length === 1) return { target: cands[0] };
  // nhiều file trùng tên: ưu tiên file khớp nhiều thư mục cuối nhất với đường dẫn cũ
  const segs = safeDecode(pathPart).split('/').filter(s => s && s !== '.' && s !== '..').map(s => s.toLowerCase());
  let best = [], bestScore = -1;
  for (const c of cands) {
    const cs = rel(c).split('/').map(s => s.toLowerCase());
    let score = 0;
    for (let i = 1; i <= Math.min(segs.length, cs.length); i++) {
      if (segs[segs.length - i] === cs[cs.length - i]) score++; else break;
    }
    if (score > bestScore) { bestScore = score; best = [c]; } else if (score === bestScore) best.push(c);
  }
  return best.length === 1 ? { target: best[0] } : { ambiguous: best };
}

// Sửa 1 đường dẫn. baseDirs = các thư mục mà đường dẫn được tính tương đối từ đó.
// Trả về chuỗi mới, hoặc null nếu giữ nguyên / không sửa được.
function fixRef(ref, baseDirs, ctxFile) {
  const [pathPart, tail] = splitRef(ref);
  if (skipRef(pathPart)) return null;
  const okEverywhere = baseDirs.every(b => fs.existsSync(path.resolve(b, safeDecode(pathPart))));
  if (okEverywhere) return null;                                   // đã đúng
  const r = findTarget(pathPart);
  if (r.none) { unresolved.push({ file: ctxFile, ref }); return null; }
  if (r.ambiguous) {
    warnings.push(`${ctxFile}: "${ref}" trùng tên với nhiều file: ${r.ambiguous.map(rel).join(' | ')} (bỏ qua)`);
    return null;
  }
  const news = new Set(baseDirs.map(b => {
    let p = path.relative(b, r.target).split(path.sep).join('/');
    return p;
  }));
  if (news.size !== 1) {
    warnings.push(`${ctxFile}: "${ref}" cần đường dẫn khác nhau tuỳ trang nạp nó (${[...news].join(' | ')}) — hãy sửa tay`);
    return null;
  }
  const np = [...news][0] + tail;
  return np === ref ? null : np;
}

function replaceAll(text, re, groupIdx, baseDirs, ctxFile) {
  return text.replace(re, (...m) => {
    const full = m[0];
    const ref = m[groupIdx];
    const fixed = fixRef(ref, baseDirs, ctxFile);
    if (fixed === null) return full;
    changes.push({ file: ctxFile, from: ref, to: fixed });
    return full.replace(ref, () => fixed);
  });
}

const RE_ATTR = /(\b(?:href|src|data-src|poster|action)\s*=\s*)(["'])((?:(?!\2)[^\n])*?)\2/gi;
const RE_URL = /url\(\s*(["']?)([^"')\s]+)\1\s*\)/gi;
const RE_IMPORT = /@import\s+(["'])([^"']+)\1/gi;
const RE_JSSTR = /(["'`])((?:(?!\1)[^\\\n<>\s])+?\.(?:html?|css|m?js|json|png|jpe?g|gif|webp|svg|ico|avif|mp4|webm|mp3|pdf)(?:[?#][^"'`\n]*)?)\1/gi;

const out = new Map();   // file -> nội dung mới

// ---- HTML ----
for (const f of htmlFiles) {
  const dir = path.dirname(f), name = rel(f);
  let t = fs.readFileSync(f, 'utf8');
  const orig = t;
  t = replaceAll(t, RE_ATTR, 3, [dir], name);
  t = replaceAll(t, RE_URL, 2, [dir], name);
  // chuỗi đường dẫn trong <script> viết thẳng trong HTML (không có src)
  t = t.replace(/(<script\b(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, body, close) =>
    open + replaceAll(body, RE_JSSTR, 2, [dir], name) + close);
  if (t !== orig) out.set(f, t);
}

// ---- CSS (đường dẫn tính từ chính file css) ----
for (const f of cssFiles) {
  const dir = path.dirname(f), name = rel(f);
  let t = fs.readFileSync(f, 'utf8');
  const orig = t;
  t = replaceAll(t, RE_URL, 2, [dir], name);
  t = replaceAll(t, RE_IMPORT, 2, [dir], name);
  if (t !== orig) out.set(f, t);
}

// ---- JS (đường dẫn tính từ TRANG HTML nạp file js đó, không phải từ thư mục js) ----
const loaders = new Map();   // tên js -> [thư mục các trang html nạp nó]
for (const h of htmlFiles) {
  const txt = fs.readFileSync(h, 'utf8');
  for (const m of txt.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)) {
    const [p] = splitRef(m[1]);
    if (!/\.m?js$/i.test(p)) continue;
    const k = path.basename(safeDecode(p)).toLowerCase();
    if (!loaders.has(k)) loaders.set(k, new Set());
    loaders.get(k).add(path.dirname(h));
  }
}
for (const f of jsFiles) {
  const name = rel(f);
  const dirs = loaders.get(path.basename(f).toLowerCase());
  let t = fs.readFileSync(f, 'utf8');
  if (!RE_JSSTR.test(t)) { RE_JSSTR.lastIndex = 0; continue; }
  RE_JSSTR.lastIndex = 0;
  if (!dirs) { warnings.push(`${name}: không trang HTML nào nạp file này nên bỏ qua đường dẫn bên trong`); continue; }
  const orig = t;
  t = replaceAll(t, RE_JSSTR, 2, [...dirs], name);
  if (t !== orig) out.set(f, t);
}

// ---- Báo cáo ----
console.log(`Thư mục gốc: ${ROOT}`);
console.log(`Đã quét: ${htmlFiles.length} html, ${cssFiles.length} css, ${jsFiles.length} js\n`);
if (changes.length) {
  console.log(`=== ${changes.length} đường dẫn ${WRITE ? 'ĐÃ SỬA' : 'SẼ SỬA'} ===`);
  let cur = '';
  for (const c of changes) {
    if (c.file !== cur) { console.log(`\n${c.file}`); cur = c.file; }
    console.log(`  ${c.from}  ->  ${c.to}`);
  }
} else {
  console.log('Không có đường dẫn nào cần sửa.');
}
if (unresolved.length) {
  const seen = new Set();
  console.log(`\n=== KHÔNG TÌM THẤY FILE (thiếu file hoặc gõ sai tên) ===`);
  for (const u of unresolved) { const k = u.file + '|' + u.ref; if (seen.has(k)) continue; seen.add(k); console.log(`  ${u.file}: ${u.ref}`); }
}
if (warnings.length) {
  console.log(`\n=== CẦN XEM TAY ===`);
  for (const w of [...new Set(warnings)]) console.log('  ' + w);
}

if (WRITE) {
  for (const [f, t] of out) fs.writeFileSync(f, t, 'utf8');
  console.log(`\nĐã ghi ${out.size} file. Mở trang kiểm tra lại, nếu có gì sai dùng "git restore ." để hoàn tác.`);
} else if (changes.length) {
  console.log('\n(Đây mới là xem trước. Chạy lại với --write để sửa thật.)');
}