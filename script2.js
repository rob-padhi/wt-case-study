const fs = require('fs');
const file = '/src/app/App.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  /<FigmaMockup label="Key Interaction — Typographic Hierarchy">\s*<Screen2 \/>\s*<\/FigmaMockup>/m,
  `<FigmaMockup label="Key Interaction — Typographic Hierarchy">\n              <Screen6 />\n            </FigmaMockup>`
);

content = content.replace(
  /<LaptopMockup label="Generate Insights — AI Response">\s*<Screen2 \/>\s*<\/LaptopMockup>/m,
  `<LaptopMockup label="Generate Insights — AI Response">\n                    <Screen7 />\n                  </LaptopMockup>`
);

content = content.replace(
  /<FigmaMockup label="Prompt Suggestions Panel">\s*<Screen1 \/>\s*<\/FigmaMockup>/m,
  `<FigmaMockup label="Prompt Library Panel">\n                    <PromptLibrary />\n                  </FigmaMockup>`
);

fs.writeFileSync(file, content);
console.log("Done.");
