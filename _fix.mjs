import fs from 'fs';

const fixes = [
  {
    file: 'src/components/CheckoutModal.tsx',
    replacements: [
      [`const details = customization\n        �?� \`\\n   \${customization.sizeName} A� \${customization.milkName} A� \${customization.sugarName} A� \${customization.iceName}\${`,
       `const details = customization\n        ? \`\\n   \${customization.sizeName} • \${customization.milkName} • \${customization.sugarName} • \${customization.iceName}\${`],
      [`customization.toppingNames.length > 0\n              �?� \`\\n   Topping: \${customization.toppingNames.join(\", \")}\``,
       `customization.toppingNames.length > 0\n              ? \`\\n   Topping: \${customization.toppingNames.join(\", \")}\``],
      [`return \`\${index + 1}. \${item.name} x\${item.quantity} �?" \${formatRupiah(`,
       `return \`\${index + 1}. \${item.name} x\${item.quantity} - \${formatRupiah(`],
    ],
  },
  {
    file: 'src/components/Outlets.tsx',
    replacements: [
      [`isActive �?� "text-cream" : "text-muted hover:text-espresso",`, `isActive ? "text-cream" : "text-muted hover:text-espresso",`],
      [`{isActive �?� (`, `{isActive ? (`],
      [`isActive �?� "text-cream/45" : "text-muted/60",`, `isActive ? "text-cream/45" : "text-muted/60",`],
      [`{activeOutlet.area} • Garut`, `{activeOutlet.area} • Garut`],
    ],
  },
  {
    file: 'src/components/ProductArt.tsx',
    replacements: [
      [`{!isPastry �?� (`, `{!isPastry ? (`],
      [`{item.popular �?� (`, `{item.popular ? (`],
      [`? "Coffee"\n          : item.category === "non-coffee"\n            �?� "Non-coffee"`, `? "Coffee"\n          : item.category === "non-coffee"\n            ? "Non-coffee"`],
    ],
  },
];

for (const {file, replacements} of fixes) {
  let s = fs.readFileSync(file, 'utf8');
  for (const [from, to] of replacements) {
    if (!s.includes(from)) {
      console.log('MISS', file, JSON.stringify(from.slice(0,40)));
    } else {
      s = s.replace(from, to);
      console.log('OK', file);
    }
  }
  // generic cleanup for remaining corrupted ternary question marks
  s = s.replace(/(\S)\s+�\?�\s+/g, '$1 ? ');
  s = s.replace(/ �?" /g, ' - ');
  fs.writeFileSync(file, s, 'utf8');
}
console.log('done');
