const fs = require('fs');
const file = '/src/app/App.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace FigmaCrop definition
content = content.replace(
  /\/\* ══════════════════════════════════════════════════════════════════\n   FigmaCrop — picks out a specific rectangular region of a Figma frame[\s\S]*?className\?: string;\n}\) => \{[\s\S]*?return \(\n[\s\S]*?\n  \);\n};\n/m,
  ''
);

// Replace Hero section
content = content.replace(
  /\{\/\* Hero: Broken-down hero shot \*\/\}[\s\S]*?<\/div>\n          <\/div>/m,
  `{/* Hero: Laptop mockup */}
          <div className="relative mt-16 z-20">
            <div
              className="absolute -inset-10 rounded-[4rem] opacity-30 blur-3xl"
              style={{ background: 'linear-gradient(135deg,rgba(245,158,11,0.2),rgba(139,92,246,0.2))' }}
            />
            <LaptopMockup label="Generate Insight Console">
              <LandingPageDefault />
            </LaptopMockup>
          </div>`
);

// Replace The Challenge section
content = content.replace(
  /\{\/\* Break down the "before" state by picking out the empty prompt area and the sidebar \*\/\}[\s\S]*?<\/div>\n              <\/div>\n            <\/div>/m,
  `{/* The "before" state */}
            <div className="relative">
              <FigmaMockup label="Before State — Empty Canvas">
                <Screen0 />
              </FigmaMockup>
              {/* Callout explaining the empty state */}
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 z-20">
                <GlassCard className="!p-5 max-w-xs shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-rose-500/30">
                  <div className="text-rose-400 font-bold text-xs tracking-wider uppercase mb-1">The Problem</div>
                  <p className="text-white/60 text-sm">Users start with a blank screen and siloed navigation, providing zero context on how to begin complex queries.</p>
                </GlassCard>
              </div>
            </div>`
);

// Replace Discovery section
content = content.replace(
  /\{\/\* Break down prompt suggestions to explain the logic \*\/\}[\s\S]*?<\/div>\n              <\/div>\n            <\/div>/m,
  `{/* Prompt suggestions screen */}
            <div className="mb-12 relative">
              <FigmaMockup label="Smart Suggestions">
                <Screen1 />
              </FigmaMockup>
              <div className="absolute top-1/2 -translate-y-1/2 -right-6 md:-right-12 z-20 hidden lg:block">
                <GlassCard className="!p-5 max-w-xs shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-violet-500/30">
                  <div className="text-violet-400 font-bold text-xs tracking-wider uppercase mb-1">Intent Mapping</div>
                  <p className="text-white/60 text-sm">We surfaced the 4 most common analytical requests as one-click templates to eliminate the 'blank canvas' paralysis.</p>
                </GlassCard>
              </div>
            </div>`
);

// Replace Ideation section
content = content.replace(
  /\{\/\* Deconstruct the AI Response core interaction \*\/\}[\s\S]*?<\/div>\n              <\/div>\n            <\/div>/m,
  `<div className="relative mb-16">
              <FigmaMockup label="Core Interaction Concept">
                <Screen2 />
              </FigmaMockup>
              <div className="absolute -bottom-8 right-10 z-20 hidden md:block">
                <GlassCard className="!p-5 max-w-sm shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-amber-500/30">
                  <div className="text-amber-400 font-bold text-xs tracking-wider uppercase mb-1">Inline Citations</div>
                  <p className="text-white/60 text-sm">Every generated claim maps directly to a source document, ensuring consultant trust and immediate traceability.</p>
                </GlassCard>
              </div>
            </div>`
);

// Replace Process section (Create Presentation Flow)
content = content.replace(
  /\{\/\* Highlight the presentation generation features instead of just placing the screen \*\/\}[\s\S]*?<\/div>\n              <\/div>\n            <\/div>/m,
  `{/* Create Presentation Flow */}
            <div className="mt-16">
              <LaptopMockup label="Agentic Presentation Flow">
                <Screen3 />
              </LaptopMockup>
            </div>`
);

// Replace Visual Design section (Form-Fill Flow)
content = content.replace(
  /<div className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">[\s\S]*?<\/div>\n          <\/div>\n\n          <div className="grid md:grid-cols-2 gap-12 items-center">\n            <div className="grid grid-cols-2 gap-4">[\s\S]*?<\/div>\n            <\/div>/m,
  `<div className="mb-12 relative">
            <FigmaMockup label="Presentation Agent — Form-Fill Flow">
              <Screen4 />
            </FigmaMockup>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-md hidden md:block">
                 <GlassCard className="!p-5 shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-cyan-500/30 flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0">
                     <Layout className="w-5 h-5 text-cyan-400" />
                   </div>
                   <div>
                     <div className="text-cyan-400 font-bold text-xs tracking-wider uppercase mb-1">Form-Fill Architecture</div>
                     <p className="text-white/60 text-sm">A guided, progressive disclosure UI replaces overwhelming dashboards.</p>
                   </div>
                 </GlassCard>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mt-24">
            <FigmaMockup label="Key Interaction — Typographic Hierarchy">
              <Screen2 />
            </FigmaMockup>`
);

// Replace The Solution section
content = content.replace(
  /<div className="space-y-20">[\s\S]*?<\/div>\n              <\/div>\n            <\/div>\n          <\/div>/m,
  `<div className="space-y-32">
              {/* Feature 1 */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-400/60 mb-2">Feature 01</p>
                  <h3 className="text-2xl font-bold text-white mb-4">Generate Insights Chat</h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    A conversational interface that synthesizes data into actionable intelligence. Featuring markdown support, live streaming, and contextual follow-up prompts.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <LaptopMockup label="Generate Insights — AI Response">
                    <Screen2 />
                  </LaptopMockup>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 order-2 lg:order-1">
                  <FigmaMockup label="Prompt Suggestions Panel">
                    <Screen1 />
                  </FigmaMockup>
                </div>
                <div className="lg:col-span-4 space-y-4 order-1 lg:order-2">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400/60 mb-2">Feature 02</p>
                  <h3 className="text-2xl font-bold text-white mb-4">Guided Onboarding</h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    Smart suggestions act as training wheels, helping new users craft complex natural language queries with just a single click.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-400/60 mb-2">Feature 03</p>
                  <h3 className="text-2xl font-bold text-white mb-4">Agentic Presentations</h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    Instantly transform chat insights into fully structured, branded slide decks complete with auto-generated charts and speaker notes.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <LaptopMockup label="Presentation Created">
                    <Screen5 />
                  </LaptopMockup>
                </div>
              </div>
            </div>
          </div>`
);

fs.writeFileSync(file, content);
console.log("Done.");
