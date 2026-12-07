import svgPaths from "./svg-dx54n5okkj";

function Frame1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[51.271px]">
      <div className="absolute inset-[-4.47%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.2707 17.4293">
          <g id="Frame 2147213102">
            <path d={svgPaths.p3e0601c0} fill="url(#paint0_linear_50_2787)" id="Polygon 1" />
            <path d="M21 1.00015L30.2707 16.4292" id="Vector 1" stroke="url(#paint1_linear_50_2787)" strokeLinecap="round" strokeWidth="2" />
            <g id="Group 1">
              <path d={svgPaths.p16286900} fill="url(#paint2_linear_50_2787)" id="Rectangle 2" />
              <path d={svgPaths.p1edd3d00} fill="url(#paint3_linear_50_2787)" id="Rectangle 3" />
            </g>
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_50_2787" x1="8.18552" x2="16.7104" y1="8.71466" y2="8.71466">
              <stop stopColor="#7215BE" />
              <stop offset="1" stopColor="#68CEDB" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_50_2787" x1="24.7873" x2="29.1779" y1="8.27403" y2="15.5813">
              <stop stopColor="#7215BE" />
              <stop offset="1" stopColor="#68CEDB" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_50_2787" x1="41.4562" x2="49.9811" y1="5.80562" y2="5.80562">
              <stop stopColor="#7215BE" />
              <stop offset="1" stopColor="#68CEDB" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_50_2787" x1="44.4462" x2="45.7529" y1="10.5078" y2="16.5679">
              <stop stopColor="#7500C0" />
              <stop offset="1" stopColor="#D299FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#b3b2b5] text-[0px] whitespace-nowrap">
        <span className="bg-clip-text leading-[1.1] text-[20px] text-[transparent] tracking-[-0.6px]" style={{ backgroundImage: "linear-gradient(91.9236deg, rgb(167, 45, 212) 6.2532%, rgb(104, 219, 186) 97.457%)" }}>
          NEU
        </span>
        <span className="leading-[normal] text-[20px]">{` `}</span>
        <span className="leading-[normal] text-[20px] text-black">Design System</span>
      </p>
      <Frame1 />
    </div>
  );
}

function HeaderTitle() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 w-full" data-name="header Title">
      <p className="font-['Graphik:Medium',sans-serif] leading-[74px] relative shrink-0 text-[64px] text-black whitespace-nowrap">Typography</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[28px] relative shrink-0 text-[#505050] text-[24px] w-[914px]">Our typography is still based on our main typeface, Graphik, which is simple and sleek. Overall typographic style is strong and bold. When possible, we use big headlines.</p>
    </div>
  );
}

function Title() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#6929c4] text-[18px] w-[140px]">Hero 1/Medium</p>
    </div>
  );
}

function Infos() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[16px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[259px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[259px]">64px / 64px / 0.00% / Original</p>
    </div>
  );
}

function Section() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title />
      <Infos />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[74px] min-w-px not-italic overflow-hidden relative text-[64px] text-black text-ellipsis whitespace-nowrap">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#6929c4] text-[18px] w-[140px]">Hero 2/Medium</p>
    </div>
  );
}

function Infos1() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[16px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[259px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[259px]">48px / 56px / 0.00% / Original</p>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title1 />
      <Infos1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[56px] min-w-px not-italic overflow-hidden relative text-[48px] text-black text-ellipsis whitespace-nowrap">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#6929c4] text-[18px] w-[140px]">Hero 3/Medium</p>
    </div>
  );
}

function Infos2() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[16px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[262px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[262px]">40px / 48px / 0.00% / Original</p>
    </div>
  );
}

function Section2() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title2 />
      <Infos2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[48px] min-w-px not-italic overflow-hidden relative text-[40px] text-black text-ellipsis whitespace-nowrap">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">Hero 4/Medium</p>
    </div>
  );
}

function Infos3() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[16px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[262px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[262px]">32px / 40px / 0.00% / Original</p>
    </div>
  );
}

function Section3() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title3 />
      <Infos3 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[40px] min-w-px not-italic relative text-[32px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Group() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Group">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[40px] text-black whitespace-nowrap">Hero</p>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Title4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H1/Semibold</p>
    </div>
  );
}

function Infos4() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">28px / 36px / 0.00% / Original</p>
    </div>
  );
}

function Section4() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title4 />
      <Infos4 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[36px] min-w-px not-italic relative text-[28px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H1/Medium</p>
    </div>
  );
}

function Infos5() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">28px / 36px / 0.00% / Original</p>
    </div>
  );
}

function Section5() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title5 />
      <Infos5 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[36px] min-w-px not-italic relative text-[28px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title6() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H2/Semibold</p>
    </div>
  );
}

function Infos6() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">24px / 28px / 0.00% / Original</p>
    </div>
  );
}

function Section6() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title6 />
      <Infos6 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[28px] min-w-px not-italic relative text-[24px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title7() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H2/Medium</p>
    </div>
  );
}

function Infos7() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">24px / 28px / 0.00% / Original</p>
    </div>
  );
}

function Section7() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title7 />
      <Infos7 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[28px] min-w-px not-italic relative text-[24px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title8() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H3/Semibold</p>
    </div>
  );
}

function Infos8() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">20px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section8() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title8 />
      <Infos8 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[24px] min-w-px not-italic relative text-[20px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title9() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H3/Medium</p>
    </div>
  );
}

function Infos9() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">20px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section9() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title9 />
      <Infos9 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[20px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title10() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H4/Semibold</p>
    </div>
  );
}

function Infos10() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">18px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section10() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title10 />
      <Infos10 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[24px] min-w-px not-italic relative text-[18px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title11() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H4/Medium</p>
    </div>
  );
}

function Infos11() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">18px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section11() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title11 />
      <Infos11 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[18px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title12() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H5/Semibold</p>
    </div>
  );
}

function Infos12() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">16px / 20px / 0.00% / Original</p>
    </div>
  );
}

function Section12() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title12 />
      <Infos12 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title13() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H5/Medium</p>
    </div>
  );
}

function Infos13() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">16px / 20px / 0.00% / Original</p>
    </div>
  );
}

function Section13() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title13 />
      <Infos13 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title14() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H6/Semibold</p>
    </div>
  );
}

function Infos14() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section14() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title14 />
      <Infos14 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[18px] min-w-px not-italic relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title15() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H6/Medium</p>
    </div>
  );
}

function Infos15() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section15() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title15 />
      <Infos15 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[18px] min-w-px not-italic relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title16() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H7/Semibold</p>
    </div>
  );
}

function Infos16() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Semibold</p>
      <p className="relative shrink-0 w-[250px]">12px / 16px / 0.00% / Original</p>
    </div>
  );
}

function Section16() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title16 />
      <Infos16 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Semibold',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title17() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">H7/Medium</p>
    </div>
  );
}

function Infos17() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">12px / 16px / 0.00% / Original</p>
    </div>
  );
}

function Section17() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title17 />
      <Infos17 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Group">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[40px] text-black whitespace-nowrap">Heading</p>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
      <Section12 />
      <Section13 />
      <Section14 />
      <Section15 />
      <Section16 />
      <Section17 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Title18() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XXL/Light</p>
    </div>
  );
}

function Infos18() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">24px / 28px / 0.00% / Original</p>
    </div>
  );
}

function Section18() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title18 />
      <Infos18 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[28px] min-w-px not-italic relative text-[24px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title19() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XXL/Regular</p>
    </div>
  );
}

function Infos19() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">24px / 28px / 0.00% / Original</p>
    </div>
  );
}

function Section19() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title19 />
      <Infos19 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[28px] min-w-px not-italic relative text-[24px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title20() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XXL/Medium</p>
    </div>
  );
}

function Infos20() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">24px / 28px / 0.00% / Original</p>
    </div>
  );
}

function Section20() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title20 />
      <Infos20 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[28px] min-w-px not-italic relative text-[24px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title21() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XL/Light</p>
    </div>
  );
}

function Infos21() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">20px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section21() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title21 />
      <Infos21 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[24px] min-w-px not-italic relative text-[20px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title22() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XL/Regular</p>
    </div>
  );
}

function Infos22() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">20px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section22() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title22 />
      <Infos22 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[20px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title23() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XL/Medium</p>
    </div>
  );
}

function Infos23() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">20px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section23() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title23 />
      <Infos23 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[20px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title24() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Light</p>
    </div>
  );
}

function Infos24() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">18px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section24() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title24 />
      <Infos24 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[24px] min-w-px not-italic relative text-[18px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title25() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Regular</p>
    </div>
  );
}

function Infos25() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">18px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section25() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title25 />
      <Infos25 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[24px] min-w-px not-italic relative text-[18px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title26() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Medium</p>
    </div>
  );
}

function Infos26() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">18px / 24px / 0.00% / Original</p>
    </div>
  );
}

function Section26() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title26 />
      <Infos26 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[24px] min-w-px not-italic relative text-[18px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title27() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">M/Light</p>
    </div>
  );
}

function Infos27() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">16px / 20px / 0.00% / Original</p>
    </div>
  );
}

function Section27() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title27 />
      <Infos27 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title28() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">M/Regular</p>
    </div>
  );
}

function Infos28() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">16px / 20px / 0.00% / Original</p>
    </div>
  );
}

function Section28() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title28 />
      <Infos28 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title29() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">M/Medium</p>
    </div>
  );
}

function Infos29() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">16px / 20px / 0.00% / Original</p>
    </div>
  );
}

function Section29() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title29 />
      <Infos29 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[20px] min-w-px not-italic relative text-[16px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title30() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Light</p>
    </div>
  );
}

function Infos30() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section30() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title30 />
      <Infos30 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[18px] min-w-px not-italic relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title31() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Regular</p>
    </div>
  );
}

function Infos31() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section31() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title31 />
      <Infos31 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[18px] min-w-px not-italic relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title32() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Regular_italic</p>
    </div>
  );
}

function Infos32() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular Italic</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section32() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title32 />
      <Infos32 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular_Italic',sans-serif] italic leading-[18px] min-w-px relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title33() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Medium</p>
    </div>
  );
}

function Infos33() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">14px / 18px / 0.00% / Original</p>
    </div>
  );
}

function Section33() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title33 />
      <Infos33 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[18px] min-w-px not-italic relative text-[14px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title34() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XS/Light</p>
    </div>
  );
}

function Infos34() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">12px / 16px / 0.00% / Original</p>
    </div>
  );
}

function Section34() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title34 />
      <Infos34 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title35() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">XS/Regular</p>
    </div>
  );
}

function Infos35() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">12px / 16px / 0.00% / Original</p>
    </div>
  );
}

function Section35() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title35 />
      <Infos35 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title36() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#6929c4] text-[18px] w-[140px]">XS/Medium</p>
    </div>
  );
}

function Infos36() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Inter - Medium</p>
      <p className="relative shrink-0 w-[250px]">12px / 16px / 0.00% / Original</p>
    </div>
  );
}

function Section36() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title36 />
      <Infos36 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Group">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[40px] text-black whitespace-nowrap">Body</p>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Section18 />
      <Section19 />
      <Section20 />
      <Section21 />
      <Section22 />
      <Section23 />
      <Section24 />
      <Section25 />
      <Section26 />
      <Section27 />
      <Section28 />
      <Section29 />
      <Section30 />
      <Section31 />
      <Section32 />
      <Section33 />
      <Section34 />
      <Section35 />
      <Section36 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Title37() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Light</p>
    </div>
  );
}

function Infos37() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">12px / 14px / 0.00% / Original</p>
    </div>
  );
}

function Section37() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title37 />
      <Infos37 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title38() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Regular</p>
    </div>
  );
}

function Infos38() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">12px / 14px / 0.00% / Original</p>
    </div>
  );
}

function Section38() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title38 />
      <Infos38 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title39() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Regular_Italic</p>
    </div>
  );
}

function Infos39() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular Italic</p>
      <p className="relative shrink-0 w-[250px]">12px / 14px / 0.00% / Original</p>
    </div>
  );
}

function Section39() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title39 />
      <Infos39 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular_Italic',sans-serif] italic leading-[14px] min-w-px relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title40() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">L/Medium</p>
    </div>
  );
}

function Infos40() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">12px / 14px / 0.00% / Original</p>
    </div>
  );
}

function Section40() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title40 />
      <Infos40 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[14px] min-w-px not-italic relative text-[12px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title41() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Light</p>
    </div>
  );
}

function Infos41() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light</p>
      <p className="relative shrink-0 w-[250px]">10px / 12px / 0.00% / Original</p>
    </div>
  );
}

function Section41() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title41 />
      <Infos41 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light',sans-serif] leading-[12px] min-w-px not-italic relative text-[10px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title42() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Light_Italic</p>
    </div>
  );
}

function Infos42() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Light Italic</p>
      <p className="relative shrink-0 w-[250px]">10px / 12px / 0.00% / Original</p>
    </div>
  );
}

function Section42() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title42 />
      <Infos42 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Light_Italic',sans-serif] italic leading-[12px] min-w-px relative text-[10px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title43() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Regular</p>
    </div>
  );
}

function Infos43() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular</p>
      <p className="relative shrink-0 w-[250px]">10px / 12px / 0.00% / Original</p>
    </div>
  );
}

function Section43() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title43 />
      <Infos43 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular',sans-serif] leading-[12px] min-w-px not-italic relative text-[10px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title44() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Regular_Italic</p>
    </div>
  );
}

function Infos44() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Regular Italic</p>
      <p className="relative shrink-0 w-[250px]">10px / 12px / 0.00% / Original</p>
    </div>
  );
}

function Section44() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title44 />
      <Infos44 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Regular_Italic',sans-serif] italic leading-[12px] min-w-px relative text-[10px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Title45() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7500c0] text-[18px] w-[140px]">S/Medium</p>
    </div>
  );
}

function Infos45() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[8px] items-start leading-[18px] not-italic overflow-clip relative shrink-0 text-[14px] text-black" data-name="Infos">
      <p className="relative shrink-0 w-[250px]">Graphik - Medium</p>
      <p className="relative shrink-0 w-[250px]">10px / 12px / 0.00% / Original</p>
    </div>
  );
}

function Section45() {
  return (
    <div className="bg-white content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Section">
      <Title45 />
      <Infos45 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-px not-italic relative text-[10px] text-black">The quick brown fox jumps over the lazy dog.</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Group">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[40px] text-black whitespace-nowrap">Caption</p>
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Section37 />
      <Section38 />
      <Section39 />
      <Section40 />
      <Section41 />
      <Section42 />
      <Section43 />
      <Section44 />
      <Section45 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1584 2">
            <line id="Divider" opacity="0.05" stroke="var(--stroke-0, black)" strokeWidth="2" x2="1584" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Typography1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Typography">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[64px] items-start p-[64px] relative size-full">
          <Group />
          <Group1 />
          <Group2 />
          <Group3 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[120px] items-start relative shrink-0 w-[1712px]">
      <HeaderTitle />
      <Typography1 />
    </div>
  );
}

export default function Typography() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[120px] items-center pb-[204px] relative size-full" data-name="Typography">
      <div className="backdrop-blur-[17px] bg-[rgba(255,255,255,0.6)] h-[84px] relative shrink-0 w-full" data-name="top header">
        <div aria-hidden className="absolute border-[#a100ff] border-l-4 border-solid inset-0 pointer-events-none shadow-[0px_4px_4px_0px_rgba(0,0,0,0.07)]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[1122px] items-center px-[104px] py-[40px] relative size-full">
            <Frame />
          </div>
        </div>
      </div>
      <Frame2 />
    </div>
  );
}