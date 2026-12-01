// Ghép các phần trong deck/ thành 1 tệp HTML5 tự chứa.
// Quy ước "Nu" trong CSS (ví dụ 3.5u) => calc(var(--u)*3.5)
import fs from 'node:fs';

const names = ['p1_head', 'p2_slides_css', 'p3_slides_a', 'p4_slides_b', 'p5_script'];
const parts = names.map((n) => fs.readFileSync(new URL(`./${n}.html`, import.meta.url), 'utf8'));

const conv = (s) => s.replace(/(?<![\w.#-])(-?\d*\.?\d+)u(?![\w-])/g, (m, n) => `calc(var(--u)*${n})`);
const tf = (h) =>
  h
    .replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => '<style>' + conv(c) + '</style>')
    .replace(/style="([^"]*)"/g, (m, c) => 'style="' + conv(c) + '"');

const out = parts.slice(0, 4).map(tf).join('\n') + '\n' + parts[4];
fs.mkdirSync(new URL('../public/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../index.html', import.meta.url), out);
fs.writeFileSync(new URL('../public/studycheck_ai_presentation.html', import.meta.url), out);
console.log('OK', out.length, 'bytes');
