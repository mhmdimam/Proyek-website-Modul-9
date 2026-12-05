import fs from 'fs';
for (const f of ['src/components/CheckoutModal.tsx','src/components/ProductArt.tsx']) {
  let s = fs.readFileSync(f,'utf8');
  s = s.replace(/\{item\.customization\.toppingNames\.length > 0\s+.\s+\(/g, '{item.customization.toppingNames.length > 0 ? (');
  s = s.replace(/\{isCopied\s+.\s+\(/g, '{isCopied ? (');
  s = s.replace(/=== "coffee"\s+.\s+"Coffee"/g, '=== "coffee"\n          ? "Coffee"');
  fs.writeFileSync(f,s,'utf8');
  console.log('fixed',f);
}
