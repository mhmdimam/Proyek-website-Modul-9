import fs from 'fs';
const files = ['src/components/CheckoutModal.tsx','src/components/Outlets.tsx','src/components/ProductArt.tsx','src/components/Hero.tsx'];
for (const f of files) {
  let s = fs.readFileSync(f,'utf8');
  const before = s;
  // fix corrupted ternary/question-mark sequences
  s = s.replace(/(\b(?:isActive|!isPastry|item\.popular|customization)\b)\s*[^\w\s"'`({<\[?\-]+\s*(?=["'`(])/g, '$1 ? ');
  s = s.replace(/(> 0)\s*[^\w\s"'`({<\[?\-]+\s*(?=`)/g, '$1 ? ');
  s = s.replace(/("non-coffee")\s*[^\w\s"'`({<\[?\-]+\s*(?="Non-coffee")/g, '$1 ? ');
  // fix separators
  s = s.replace(/\s*A\ufffd\s*/g, ' • ');
  s = s.replace(/\s*�\?"\s*/g, ' - ');
  s = s.replace(/\s*\ufffd\?"\s*/g, ' - ');
  s = s.replace(/Kedai kopi lokal \? Garut/g, 'Kedai kopi lokal • Garut');
  s = s.replace(/\{activeOutlet\.area\} \? Garut/g, '{activeOutlet.area} • Garut');
  s = s.replace(/SMALL BATCH \? GARUT/g, 'SMALL BATCH • GARUT');
  s = s.replace(/Pusat .*? Garut/g, 'Pusat • Kota Garut');
  // remaining replacement chars
  s = s.replace(/\ufffd\?/g, '?');
  s = s.replace(/\uFFFD/g, '');
  fs.writeFileSync(f, s, 'utf8');
  console.log(f, s !== before ? 'changed' : 'same');
}
