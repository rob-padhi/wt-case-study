function Title() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[114px]" data-name="title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Brand</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white">Vivid Violet</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px]">#A100FF</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px]">rgba(161,0,255,1)</p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[#a100ff] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="2">
      <div className="content-stretch flex items-start p-[24px] relative size-full">
        <Frame14 />
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px not-italic relative">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Royal Violet</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px] whitespace-nowrap">#7500C0</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px] w-[533px]">rgba(117,0,192,1)</p>
    </div>
  );
}

function Component2() {
  return (
    <div className="bg-[#7500c0] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="4">
      <div className="content-stretch flex items-start p-[24px] relative size-full">
        <Frame15 />
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white">Indigo</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px]">#460073</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#ccc] text-[20px]">rgba(70,0,115,1)</p>
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-[#460073] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="3">
      <div className="content-stretch flex items-start p-[24px] relative size-full">
        <Frame16 />
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Component />
      <Component2 />
      <Component1 />
    </div>
  );
}

function PlaceComponent() {
  return (
    <div className="bg-[#f7f7f7] relative rounded-[18px] shrink-0 w-full" data-name="Place -> Component">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <Frame23 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(204,204,204,0.5)] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function Section() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[56px] items-start left-[69px] top-[68px] w-[1712px]" data-name="section">
      <Title />
      <PlaceComponent />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[800px]" data-name="title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Accents</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white">Blue</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#fafafa] text-[20px]">rgba(5,0,255,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#fafafa] text-[20px]">#0500FF</p>
    </div>
  );
}

function Component3() {
  return (
    <div className="bg-[#0500ff] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="2">
      <div className="content-stretch flex gap-[42px] items-start p-[24px] relative size-full">
        <Frame17 />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black">Aquamarine</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">rgba(0,255,224,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">#00FFE0</p>
    </div>
  );
}

function Component4() {
  return (
    <div className="bg-[#00ffe0] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="5">
      <div className="content-stretch flex gap-[42px] items-start p-[24px] relative size-full">
        <Frame18 />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white">Neon Pink</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#fafafa] text-[20px]">rgba(255,13,106,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#fafafa] text-[20px]">#FF0D6A</p>
    </div>
  );
}

function Component5() {
  return (
    <div className="bg-[#ff0d6a] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="3">
      <div className="content-stretch flex gap-[42px] items-start p-[24px] relative size-full">
        <Frame19 />
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Component3 />
      <Component4 />
      <Component5 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black">Ice Blue</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">rgba(181,210,255,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">#B5D2FF</p>
    </div>
  );
}

function Component6() {
  return (
    <div className="bg-[#b5d2ff] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="2">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[42px] items-center p-[24px] relative size-full">
          <Frame20 />
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black">Lavender</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">rgba(240,215,255,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">#F0D7FF</p>
    </div>
  );
}

function Component7() {
  return (
    <div className="bg-[#f0d7ff] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="4">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[42px] items-center p-[24px] relative size-full">
          <Frame21 />
        </div>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black">Blush</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">rgba(254,223,213,1)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#505050] text-[20px]">#FEDFD5</p>
    </div>
  );
}

function Component8() {
  return (
    <div className="bg-[#fedfd5] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="5">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[42px] items-center p-[24px] relative size-full">
          <Frame22 />
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Component6 />
      <Component7 />
      <Component8 />
    </div>
  );
}

function PlaceComponent1() {
  return (
    <div className="bg-[#f7f7f7] relative rounded-[18px] shrink-0 w-full" data-name="Place -> Component">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start p-[32px] relative size-full">
          <Frame24 />
          <Frame25 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(204,204,204,0.5)] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[56px] items-start left-[69px] top-[452px] w-[1712px]" data-name="section 2">
      <Title1 />
      <PlaceComponent1 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black whitespace-nowrap">Gradients</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Warm Spectrum Pink</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px] whitespace-pre">{`#DB8368  #9115BE  `}</p>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame28 />
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(-47.0355deg, rgb(219, 131, 104) 0.71953%, rgb(145, 21, 190) 99.154%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame26 />
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Warm Spectrum Orange</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px] whitespace-pre">{`#FF6C00  #B500EF  #6F00EF`}</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame30 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(205.673deg, rgb(255, 108, 0) 26.092%, rgb(181, 0, 239) 79.545%, rgb(111, 0, 239) 97.656%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame29 />
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">Warm Spectrum Orange Light (10%)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#FF6C00  #B500EF  #6F00EF`}</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame32 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(205.673deg, rgba(255, 108, 0, 0.1) 26.092%, rgba(181, 0, 239, 0.1) 79.545%, rgba(111, 0, 239, 0.1) 97.656%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame31 />
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[24px] h-[180px] items-start relative shrink-0 w-full">
      <Frame />
      <Frame3 />
      <Frame1 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">{`Soft Neutral Light `}</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#E9ECFF  #FDF7FF`}</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame35 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="flex-[1_0_0] h-[180px] min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(-47.0355deg, rgb(233, 236, 255) 0.71953%, rgb(253, 247, 255) 99.154%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame34 />
        </div>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">Purple Core Light (20%)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#7500C0  #D299FF`}</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame37 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(164.79deg, rgba(117, 0, 192, 0.2) 11.735%, rgba(210, 153, 255, 0.2) 84.635%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame36 />
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Purple Core Dark</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px] whitespace-pre">{`#7500C0  #D299FF`}</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame39 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(164.79deg, rgb(117, 0, 192) 11.735%, rgb(210, 153, 255) 84.635%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame38 />
        </div>
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[24px] h-[180px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Frame2 />
      <Frame5 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">Lavender Flow Light (20%)</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#D299FF  #6DCCF4`}</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame42 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(96.53deg, rgba(210, 153, 255, 0.2) 2.6508%, rgba(109, 204, 244, 0.2) 155.93%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame41 />
        </div>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">Lavender Flow Dark</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#D299FF  #6DCCF4`}</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame44 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(96.53deg, rgb(210, 153, 255) 2.6508%, rgb(109, 204, 244) 155.93%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame43 />
        </div>
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[0] relative shrink-0 text-[28px] text-black">
        <span className="leading-[36px]">{`Plum Fade Light `}</span>
        <span className="leading-[36px]">(20%)</span>
      </p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px]">#EEAD92 #6018DC</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame46 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(-26.6168deg, rgba(238, 173, 146, 0.2) 13.886%, rgba(96, 24, 220, 0.2) 100%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame45 />
        </div>
      </div>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex gap-[24px] h-[180px] items-start relative shrink-0 w-full">
      <Frame6 />
      <Frame7 />
      <Frame8 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Plum Fade Dark</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px] whitespace-pre">{`#EEAD92  #6018DC`}</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame49 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(-26.6168deg, rgb(238, 173, 146) 13.886%, rgb(96, 24, 220) 100%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame48 />
        </div>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[0] relative shrink-0 text-[28px] text-black whitespace-nowrap">
        <span className="leading-[36px]">{`Indigo Teal Light `}</span>
        <span className="leading-[36px]">(20%)</span>
      </p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#7215BE  #68CEDB`}</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame51 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-gradient-to-r flex-[1_0_0] from-[45.475%] from-[rgba(114,21,190,0.2)] h-full min-w-px relative rounded-[18px] to-[92.836%] to-[rgba(104,206,219,0.2)]">
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame50 />
        </div>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white whitespace-nowrap">Indigo Teal Dark</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px] whitespace-pre">{`#7215BE  #68CEDB`}</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame53 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-gradient-to-r flex-[1_0_0] from-[#7215be] from-[45.475%] h-full min-w-px relative rounded-[18px] to-[#68cedb] to-[92.836%]">
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame52 />
        </div>
      </div>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[24px] h-[180px] items-start relative shrink-0 w-full">
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-black whitespace-nowrap">Sky Light</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#505050] text-[20px] whitespace-pre">{`#2BABFF  #FFFFFF`}</p>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame56 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="flex-[1_0_0] h-[180px] min-w-px relative rounded-[18px]" style={{ backgroundImage: "linear-gradient(190.737deg, rgb(43, 171, 255) 7.8119%, rgb(255, 255, 255) 105.69%)" }}>
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame55 />
        </div>
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-white">Black Grey</p>
      <p className="font-['Graphik:Regular',sans-serif] leading-[1.2] relative shrink-0 text-[#fafafa] text-[20px]">{`#000000 `}</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame58 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-gradient-to-b flex-[1_0_0] from-[rgba(0,0,0,0)] h-[180px] min-w-px relative rounded-[18px] to-[77%] to-black">
      <div aria-hidden className="absolute border border-[#f0f0f0] border-solid inset-0 pointer-events-none rounded-[18px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[24px] relative size-full">
          <Frame57 />
        </div>
      </div>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex gap-[24px] h-[180px] items-start relative shrink-0 w-full">
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full">
      <Frame27 />
      <Frame33 />
      <Frame40 />
      <Frame47 />
      <Frame54 />
    </div>
  );
}

function PlaceComponent2() {
  return (
    <div className="bg-[#f7f7f7] relative rounded-[18px] shrink-0 w-[1712px]" data-name="Place -> Component">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[32px] relative rounded-[inherit] size-full">
        <Frame59 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(204,204,204,0.5)] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function Gradients() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[56px] items-start left-[69px] top-[1024px] w-[1712px]" data-name="Gradients">
      <Title2 />
      <PlaceComponent2 />
    </div>
  );
}

export default function Color() {
  return (
    <div className="bg-[#f2f2f2] relative size-full" data-name="color">
      <Section />
      <Section1 />
      <Gradients />
    </div>
  );
}