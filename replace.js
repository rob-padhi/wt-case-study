const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, '../src/app/App.tsx');
let content = fs.readFileSync(p, 'utf8');

// Replace white text with a dark indigo
content = content.replace(/text-white\//g, 'text-indigo-950/');

// Replace white borders with dark borders
content = content.replace(/border-white\//g, 'border-indigo-950/');

// Replace white backgrounds with dark background for cards
content = content.replace(/bg-white\/\[0\.03\]/g, 'bg-indigo-950/[0.03]');
content = content.replace(/bg-white\/\[0\.05\]/g, 'bg-indigo-950/[0.05]');

// Change global background and color
content = content.replace(/background: '#07070c'/g, "background: '#FCFBFF'");
content = content.replace(/color: '#ffffff'/g, "color: '#1A0541'");

// Change linear gradients in GlassCards
content = content.replace(/linear-gradient\(135deg,#ffffff/g, 'linear-gradient(135deg,#fcfbff');

// Change noise filter from 0.025 to 0.08 to be visible on white
content = content.replace(/opacity-\[0\.025\]/g, 'opacity-[0.08]');

// Change some specific border and colors in App.tsx
content = content.replace(/bg-\[\#0c0c0e\]/g, 'bg-[#151515]'); // Laptop mockup bezel

fs.writeFileSync(p, content, 'utf8');
console.log('Done');
