import svgPaths from "./svg-yaubiwo2nv";

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Small (1280 px screen)</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Medium (1440 px and bigger screen)</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex gap-[290px] items-start relative shrink-0 w-full">
      <Frame21 />
      <Frame20 />
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[56px] h-[304px] items-start relative shrink-0 w-full" data-name="section">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Avatars</p>
      <Frame22 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1712px]" data-name="title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Carousels Arrow</p>
    </div>
  );
}

function States() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[44px] h-[158px] items-start leading-[24px] py-[16px] right-[63px] text-[18px] top-[calc(50%+8px)]" data-name="States">
      <p className="relative shrink-0">Active</p>
      <p className="relative shrink-0">Hover</p>
      <p className="relative shrink-0">Disabled</p>
    </div>
  );
}

function Small() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="Small">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px] text-center">Small (1280 px screen)</p>
      <States />
    </div>
  );
}

function States1() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col font-['Graphik:Regular',sans-serif] gap-[48px] h-[158px] items-start leading-[24px] right-[136px] text-[18px] top-[calc(50%+31px)]" data-name="States">
      <p className="relative shrink-0">Active</p>
      <p className="relative shrink-0">Hover</p>
      <p className="relative shrink-0">Disabled</p>
    </div>
  );
}

function Medium() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="Medium">
      <p className="font-['Graphik:Medium',sans-serif] leading-[36px] relative shrink-0 text-[28px]">Medium (1440 px and bigger screen)</p>
      <States1 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[350px] items-center not-italic relative shrink-0 text-[#505050] w-full whitespace-nowrap">
      <Small />
      <Medium />
    </div>
  );
}

function CarouselsArrow() {
  return (
    <div className="content-stretch flex flex-col gap-[56px] items-start relative shrink-0 w-full" data-name="Carousels Arrow">
      <Title />
      <Frame25 />
    </div>
  );
}

function RadioButtonRow() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Radio Button ROW">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Radio Button</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Graphik:Medium',sans-serif] gap-[52px] items-start leading-[20px] left-0 not-italic text-[16px] text-black top-[39px] w-[69px]">
      <p className="relative shrink-0 w-full">Default</p>
      <p className="relative shrink-0 w-full">Hover</p>
      <p className="relative shrink-0 w-full">Selected</p>
      <p className="relative shrink-0 w-full">Disabled</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-[336px] relative shrink-0 w-[294px]">
      <Frame12 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start justify-center left-[838px] top-0 w-[493px]">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] min-w-full not-italic relative shrink-0 text-[#505050] text-[28px] w-[min-content]">Medium (1440 px and bigger screen)</p>
      <Frame18 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Graphik:Medium',sans-serif] gap-[40px] items-start leading-[20px] left-0 not-italic text-[16px] text-black top-[42px] w-[69px]">
      <p className="relative shrink-0 w-full">Default</p>
      <p className="relative shrink-0 w-full">Hover</p>
      <p className="relative shrink-0 w-full">Selected</p>
      <p className="relative shrink-0 w-full">Disabled</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="h-[284px] relative shrink-0 w-[249px]">
      <Frame19 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-0 top-0 w-[303px]">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] min-w-full not-italic relative shrink-0 text-[#505050] text-[28px] w-[min-content]">Small (1280 px screen)</p>
      <Frame13 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-[388px] relative shrink-0 w-full">
      <Frame15 />
      <Frame14 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[56px] items-start relative shrink-0 w-[1331px]">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Selection Chips</p>
      <Frame16 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[150px]" data-name="title">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[40px] text-black w-full">Buttons</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-center justify-between left-[117px] text-center top-[21px] w-[473px]">
      <div className="leading-[0] relative shrink-0 w-[78.746px]">
        <p className="leading-[24px] mb-0">Extra</p>
        <p className="leading-[24px]">Small</p>
      </div>
      <p className="flex-[1_0_0] leading-[24px] min-w-px relative">Small</p>
      <p className="flex-[1_0_0] leading-[24px] min-w-px relative">Medium</p>
      <p className="flex-[1_0_0] leading-[24px] min-w-px relative">Large</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute capitalize content-stretch flex flex-col h-[278px] items-end justify-between leading-[24px] left-[22px] text-right top-[89px] whitespace-nowrap">
      <p className="relative shrink-0">default</p>
      <p className="relative shrink-0">hover</p>
      <p className="relative shrink-0">selected</p>
      <p className="relative shrink-0">inactive</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="[word-break:break-word] font-['Graphik:Medium',sans-serif] h-[489px] not-italic relative shrink-0 text-[16px] text-black w-full">
      <Frame23 />
      <Frame />
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] h-[577px] items-start relative shrink-0 w-full" data-name="Buttons">
      <Title1 />
      <Frame24 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p361ce700} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pe8be0b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p1e62ce00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame1 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container />
      <Label2Container />
      <Label3Container />
      <Label3 />
      <Label5Container />
      <Label6Container />
      <Label7Container />
      <Label8Container />
    </div>
  );
}

function Bar1Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[9]" data-name="Bar 1 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[108px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar2Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 2 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[60px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar3Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 3 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar4Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 4 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[112px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar4">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar5Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[78px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 5">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar6Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 6 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[102px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 6">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar7Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 7 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[122px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 7">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar8Container() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 8 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[45px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 8">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphBg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 isolate items-start overflow-clip z-[1]" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-10.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 419.216 0.819444">
            <path d="M0.409722 0.409722H418.806" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label />
      <Label1 />
      <Label2 />
      <Label4 />
      <Label5 />
      <Label6 />
      <Label7 />
      <Label8 />
    </div>
  );
}

function XAxisLabel() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Vertical Bar Graph">
        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex isolate items-end px-[16px] relative size-full">
            <Bar1Container />
            <Bar2Container />
            <Bar3Container />
            <Bar4Container />
            <Bar5Container />
            <Bar6Container />
            <Bar7Container />
            <Bar8Container />
            <GraphBg />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="relative shrink-0 w-full" data-name="X-Axis">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center px-[16px] relative size-full">
            <LabelContainer1 />
            <XAxisLabel />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphXYAxis() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel />
          <LabelContainer />
        </div>
      </div>
      <GraphXAxis />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack1() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p361ce700} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pe8be0b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p1e62ce00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame2 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack1 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer1 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel1() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container1 />
      <Label2Container1 />
      <Label3Container1 />
      <Label9 />
      <Label5Container1 />
      <Label6Container1 />
      <Label7Container1 />
      <Label8Container1 />
    </div>
  );
}

function Bar1Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[9]" data-name="Bar 1 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[108px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar2Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 2 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[60px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar3Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 3 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar4Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 4 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[112px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar4">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar5Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[78px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 5">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar6Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 6 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[102px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 6">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar7Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 7 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[122px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 7">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar8Container1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 8 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[45px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 8">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-full">00</p>
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphBg1() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 isolate items-start overflow-clip z-[1]" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-10.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 419.216 0.819444">
            <path d="M0.409722 0.409722H418.806" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label10 />
      <Label11 />
      <Label12 />
      <Label13 />
      <Label14 />
      <Label15 />
      <Label16 />
      <Label17 />
    </div>
  );
}

function XAxisLabel1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Vertical Bar Graph">
        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex isolate items-end px-[16px] relative size-full">
            <Bar1Container1 />
            <Bar2Container1 />
            <Bar3Container1 />
            <Bar4Container1 />
            <Bar5Container1 />
            <Bar6Container1 />
            <Bar7Container1 />
            <Bar8Container1 />
            <GraphBg1 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="relative shrink-0 w-full" data-name="X-Axis">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center px-[16px] relative size-full">
            <LabelContainer3 />
            <XAxisLabel1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphXYAxis1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel1 />
          <LabelContainer2 />
        </div>
      </div>
      <GraphXAxis1 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Vertical Bar Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[331px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[501px]" data-name="Sm - Vertical Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection />
        <GraphXYAxis />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[331px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[501px]" data-name="Sm - Vertical Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection1 />
        <GraphXYAxis1 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack2() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p153c7f80} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p48ee070} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p38d3b3f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame3 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack2 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer2 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel2() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer4() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container2 />
      <Label2Container2 />
      <Label3Container2 />
      <Label18 />
      <Label5Container2 />
      <Label6Container2 />
      <Label7Container2 />
      <Label8Container2 />
    </div>
  );
}

function StackBars() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar1Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[9]" data-name="Bar 1 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[108px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar2Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 2 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[60px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar3Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 3 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar4Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 4 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[112px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar4">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar5Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[78px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 5">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar6Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 6 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[102px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 6">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar7Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 7 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[122px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 7">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackBars7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack bars">
      <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-[24px]" data-name="Stack 1" />
      <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 2" />
      <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 3" />
      <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 4" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 5" />
      <div className="bg-[#71c77a] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 6" />
      <div className="bg-[#e98e39] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 7" />
      <div className="bg-[#e47b5c] flex-[1_0_0] min-h-px relative w-[24px]" data-name="Stack 8" />
    </div>
  );
}

function Bar8Container2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 8 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[45px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 8">
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] min-w-full not-italic relative shrink-0 text-[#505050] text-[10px] text-center w-[min-content]">00</p>
            <StackBars7 />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphBg2() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 isolate items-start overflow-clip z-[1]" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-10.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 420.214 0.819444">
            <path d="M0.409722 0.409722H419.805" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Label19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label19 />
      <Label20 />
      <Label21 />
      <Label22 />
      <Label23 />
      <Label24 />
      <Label25 />
      <Label26 />
    </div>
  );
}

function XAxisLabel2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Vertical Bar Graph">
        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex isolate items-end px-[16px] relative size-full">
            <Bar1Container2 />
            <Bar2Container2 />
            <Bar3Container2 />
            <Bar4Container2 />
            <Bar5Container2 />
            <Bar6Container2 />
            <Bar7Container2 />
            <Bar8Container2 />
            <GraphBg2 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="relative shrink-0 w-full" data-name="X-Axis">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center px-[16px] relative size-full">
            <LabelContainer5 />
            <XAxisLabel2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphXYAxis2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel2 />
          <LabelContainer4 />
        </div>
      </div>
      <GraphXAxis2 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Vertical Stack Bar Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[332px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[502px]" data-name="Horizontal Stack Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection2 />
        <GraphXYAxis2 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="bg-[#4887f6] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_1 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_2">
            <div className="bg-[#6167f0] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legends_2 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_3">
            <div className="bg-[#59c3cf] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_3 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_4">
            <div className="bg-[#9c73c5] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_4 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_5">
            <div className="bg-[#f0a5cb] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_5 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_6">
            <div className="bg-[#71c77a] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_6 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_7">
            <div className="bg-[#e98e39] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_7 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_8">
            <div className="bg-[#e47b5c] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_8 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack3() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p1fcc9bf0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p422cd00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p149861b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame4 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack3 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer3 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel3() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer6() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container3 />
      <Label2Container3 />
      <Label3Container3 />
      <Label27 />
      <Label5Container3 />
      <Label6Container3 />
      <Label7Container3 />
      <Label8Container3 />
    </div>
  );
}

function Bar1Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[9]" data-name="Bar 1 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[51px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[62px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[62px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar2Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 2 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[100px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar3Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 3 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[51px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[62px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[62px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar4Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 4 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[71px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[51px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar5Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[43px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[100px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[128px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[128px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar6Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 6 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[88px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[51px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[128px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[128px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar7Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 7 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[140px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[76px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar8Container3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 8 Container">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[2px] items-end justify-center px-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[85px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[51px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 2">
            <div className="bg-[#6167f0] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 3">
            <div className="bg-[#59c3cf] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-[103px] items-center justify-end max-w-[40px] min-w-[8px] relative" data-name="Bar 4">
            <div className="bg-[#9c73c5] flex-[1_0_0] min-h-px relative rounded-tl-[4px] rounded-tr-[4px] w-full" data-name="Bar element" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphBg3() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 isolate items-start overflow-clip z-[1]" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-10.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 419.216 0.819444">
            <path d="M0.409722 0.409722H418.806" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Label28() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label28 />
      <Label29 />
      <Label30 />
      <Label31 />
      <Label32 />
      <Label33 />
      <Label34 />
      <Label35 />
    </div>
  );
}

function XAxisLabel3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Vertical Bar Graph">
        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex isolate items-end px-[8px] relative size-full">
            <Bar1Container3 />
            <Bar2Container3 />
            <Bar3Container3 />
            <Bar4Container3 />
            <Bar5Container3 />
            <Bar6Container3 />
            <Bar7Container3 />
            <Bar8Container3 />
            <GraphBg3 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="relative shrink-0 w-full" data-name="X-Axis">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center px-[8px] relative size-full">
            <LabelContainer7 />
            <XAxisLabel3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphXYAxis3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel3 />
          <LabelContainer6 />
        </div>
      </div>
      <GraphXAxis3 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Vertical Grouped Bar Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[332px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[501px]" data-name="Vertical Grouped Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection3 />
        <GraphXYAxis3 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_2">
            <div className="bg-[#4887f6] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legends_2 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_3">
            <div className="bg-[#6167f0] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_3 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_4">
            <div className="bg-[#59c3cf] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_4 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_5">
            <div className="bg-[#9c73c5] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_5 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack4() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p361ce700} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pe8be0b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p1e62ce00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame5 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack4 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer4 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel4() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer8() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container4 />
      <Label2Container4 />
      <Label3Container4 />
      <Label36 />
      <Label5Container4 />
      <Label6Container4 />
      <Label7Container4 />
      <Label8Container4 />
    </div>
  );
}

function GraphBg4() {
  return (
    <div className="content-stretch flex flex-col isolate items-start overflow-clip relative size-full" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-56.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_-0.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 245.466 0.819444">
            <path d="M0.409722 0.409722H245.057" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Bar8Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 8 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[179px]" data-name="Horizontal Bar 8">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar7Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 7 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[103px]" data-name="Horizontal Bar 7">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar6Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 6 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[215px]" data-name="Horizontal Bar 6">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar5Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 5 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[103px]" data-name="Horizontal Bar 5">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar4Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 4 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[273px]" data-name="Horizontal Bar 4">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar3Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 3 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[160px]" data-name="Horizontal Bar 3">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar2Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 2 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[245px]" data-name="Horizontal Bar 2">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar1Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 1 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[219px]" data-name="Horizontal Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px]" />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label38() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label44() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label37 />
      <Label38 />
      <Label39 />
      <Label40 />
      <Label41 />
      <Label42 />
      <Label43 />
      <Label44 />
    </div>
  );
}

function XAxisLabel4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Horizontal Bar Graph">
        <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-start justify-end py-[4px] relative size-full">
            <div className="absolute flex inset-[0.2%_0.14%_-0.2%_-0.14%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                <GraphBg4 />
              </div>
            </div>
            <Bar8Container4 />
            <Bar7Container4 />
            <Bar6Container4 />
            <Bar5Container4 />
            <Bar4Container4 />
            <Bar3Container4 />
            <Bar2Container4 />
            <Bar1Container4 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="X-Axis">
        <LabelContainer9 />
        <XAxisLabel4 />
      </div>
    </div>
  );
}

function GraphXYAxis4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel4 />
          <LabelContainer8 />
        </div>
      </div>
      <GraphXAxis4 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Horizontal Bar Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[395px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[492px]" data-name="Horizontal Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection4 />
        <GraphXYAxis4 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack5() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p1fcc9bf0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p422cd00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p149861b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame6 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack5 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer5 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel5() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer10() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container5 />
      <Label2Container5 />
      <Label3Container5 />
      <Label45 />
      <Label5Container5 />
      <Label6Container5 />
      <Label7Container5 />
      <Label8Container5 />
    </div>
  );
}

function GraphBg5() {
  return (
    <div className="content-stretch flex flex-col isolate items-start overflow-clip relative size-full" data-name="Graph Bg">
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[9]" data-name="." />
      <div className="-translate-y-1/2 absolute h-0 left-0 right-[0.14%] top-[calc(50%-56.22px)] z-[8]">
        <div className="absolute inset-[-0.41px_-0.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 245.466 0.819444">
            <path d="M0.409722 0.409722H245.057" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
          </svg>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar8Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 8 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[179px]" data-name="Horizontal Bar 8">
            <Frame31 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar7Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 7 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[103px]" data-name="Horizontal Bar 7">
            <Frame33 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar6Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 6 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[215px]" data-name="Horizontal Bar 6">
            <Frame34 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar5Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 5 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[103px]" data-name="Horizontal Bar 5">
            <Frame35 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar4Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 4 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[273px]" data-name="Horizontal Bar 4">
            <Frame36 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar3Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 3 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[160px]" data-name="Horizontal Bar 3">
            <Frame37 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar2Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 2 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[245px]" data-name="Horizontal Bar 2">
            <Frame38 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Bar1Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Bar 1 Container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[8px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center max-h-[40px] min-h-[8px] relative w-[219px]" data-name="Horizontal Bar 1">
            <Frame39 />
            <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[12px] not-italic relative shrink-0 text-[#505050] text-[10px] text-center whitespace-nowrap">00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer11() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label46 />
      <Label47 />
      <Label48 />
      <Label49 />
      <Label50 />
      <Label51 />
      <Label52 />
      <Label53 />
    </div>
  );
}

function XAxisLabel5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Horizontal Bar Graph">
        <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-start justify-end py-[4px] relative size-full">
            <div className="absolute flex inset-[0.2%_0.14%_-0.2%_-0.14%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                <GraphBg5 />
              </div>
            </div>
            <Bar8Container5 />
            <Bar7Container5 />
            <Bar6Container5 />
            <Bar5Container5 />
            <Bar4Container5 />
            <Bar3Container5 />
            <Bar2Container5 />
            <Bar1Container5 />
          </div>
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="X-Axis">
        <LabelContainer11 />
        <XAxisLabel5 />
      </div>
    </div>
  );
}

function GraphXYAxis5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel5 />
          <LabelContainer10 />
        </div>
      </div>
      <GraphXAxis5 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Horizontal Stack Bar Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[395px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[472px]" data-name="Horizontal Bar Graph">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection5 />
        <GraphXYAxis5 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="bg-[#4887f6] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_1 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_2">
            <div className="bg-[#6167f0] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legends_2 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_3">
            <div className="bg-[#59c3cf] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_3 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_4">
            <div className="bg-[#9c73c5] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_4 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_5">
            <div className="bg-[#f0a5cb] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_5 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_6">
            <div className="bg-[#71c77a] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_6 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_7">
            <div className="bg-[#e98e39] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_7 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_8">
            <div className="bg-[#e47b5c] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_8 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack6() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p361ce700} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pe8be0b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p1e62ce00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame7 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack6 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer6 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel6() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer12() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container6 />
      <Label2Container6 />
      <Label3Container6 />
      <Label54 />
      <Label5Container6 />
      <Label6Container6 />
      <Label7Container6 />
      <Label8Container6 />
    </div>
  );
}

function GraphBg6() {
  return (
    <div className="content-stretch flex flex-col isolate items-start overflow-clip relative size-full" data-name="Graph Bg">
      <div className="absolute flex inset-[0.02%_55.34%_0.12%_44.66%] items-center justify-center z-[9]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[0.2886cqw] w-[11820000000cqh]">
          <div className="relative size-full">
            <div className="absolute inset-[-0.41px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 418.217 0.819444">
                <path d="M0.409722 0.409722H417.807" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[8]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function AreaChart() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="Area chart 1">
      <div className="absolute inset-[2.4%_-0.04%_0.51%_0.04%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 418 75.7248">
          <path d={svgPaths.p1147b380} fill="var(--fill-0, #4887F6)" id="Vector 1132" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[5.96%] right-[92.85%] top-[calc(50%-25.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[17.61%] right-[81.2%] top-[calc(50%-6.76px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[30.48%] right-[68.33%] top-[calc(50%-25.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[43.38%] right-[55.43%] top-[calc(50%+5.67px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[55.87%] right-[42.93%] top-[calc(50%-36.86px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[68.37%] right-[30.44%] top-[calc(50%-10.38px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[80.39%] right-[18.42%] top-[calc(50%-31.9px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[93.36%] right-[5.45%] top-[calc(50%+8.57px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.97619 4.97619">
          <ellipse cx="2.4881" cy="2.4881" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.4881" ry="2.4881" />
        </svg>
      </div>
    </div>
  );
}

function Label55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label59() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label61() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label62() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label55 />
      <Label56 />
      <Label57 />
      <Label58 />
      <Label59 />
      <Label60 />
      <Label61 />
      <Label62 />
    </div>
  );
}

function XAxisLabel6() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line Graph">
        <div className="content-stretch flex flex-col items-start justify-end overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute flex inset-[0.2%_0.14%_-0.2%_-0.14%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <GraphBg6 />
            </div>
          </div>
          <AreaChart />
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="X-Axis">
        <LabelContainer13 />
        <XAxisLabel6 />
      </div>
    </div>
  );
}

function GraphXYAxis6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel6 />
          <LabelContainer12 />
        </div>
      </div>
      <GraphXAxis6 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Area Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[283px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[500px]" data-name="Area Chart">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection6 />
        <GraphXYAxis6 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack7() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p153c7f80} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p48ee070} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p38d3b3f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer7() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame8 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack7 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer7 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel7() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label63() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer14() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container7 />
      <Label2Container7 />
      <Label3Container7 />
      <Label63 />
      <Label5Container7 />
      <Label6Container7 />
      <Label7Container7 />
      <Label8Container7 />
    </div>
  );
}

function GraphBg7() {
  return (
    <div className="content-stretch flex flex-col isolate items-start overflow-clip relative size-full" data-name="Graph Bg">
      <div className="absolute flex inset-[0.02%_55.34%_0.12%_44.66%] items-center justify-center z-[9]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[0.2886cqw] w-[11820000000cqh]">
          <div className="relative size-full">
            <div className="absolute inset-[-0.41px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 411.227 0.819444">
                <path d="M0.409722 0.409722H410.817" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[8]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function AreaChart1() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="Area chart 1">
      <div className="absolute inset-[2.4%_-0.04%_0.51%_0.04%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 411 75.7248">
          <path d={svgPaths.pf36cd00} fill="var(--fill-0, #4887F6)" id="Vector 1132" />
        </svg>
      </div>
      <div className="absolute inset-[38.68%_-0.04%_0.51%_0.04%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 411 47.4264">
          <path d={svgPaths.p3a841f40} fill="var(--fill-0, #6167F0)" id="Vector 1133" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[5.96%] right-[92.85%] top-[calc(50%-25.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[5.96%] right-[92.85%] top-[calc(50%-1.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[17.61%] right-[81.2%] top-[calc(50%-6.76px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[17.61%] right-[81.2%] top-[calc(50%+10.24px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[30.48%] right-[68.33%] top-[calc(50%-25.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[30.48%] right-[68.33%] top-[calc(50%-1.19px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[43.38%] right-[55.43%] top-[calc(50%+5.67px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[43.38%] right-[55.43%] top-[calc(50%+17.67px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[55.87%] right-[42.93%] top-[calc(50%-36.86px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[55.87%] right-[42.93%] top-[calc(50%-8.86px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[68.37%] right-[30.44%] top-[calc(50%-10.38px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[68.37%] right-[30.44%] top-[calc(50%+7.62px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[80.39%] right-[18.42%] top-[calc(50%-31.9px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[80.39%] right-[18.42%] top-[calc(50%-5.9px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[93.36%] right-[5.45%] top-[calc(50%+8.57px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[93.36%] right-[5.45%] top-[calc(50%+19.57px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.89286 4.89286">
          <ellipse cx="2.44643" cy="2.44643" fill="var(--fill-0, #633491)" id="Ellipse 33996" rx="2.44643" ry="2.44643" />
        </svg>
      </div>
    </div>
  );
}

function Label64() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label65() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label66() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label67() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label68() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label69() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label64 />
      <Label65 />
      <Label66 />
      <Label67 />
      <Label68 />
      <Label69 />
      <Label70 />
      <Label71 />
    </div>
  );
}

function XAxisLabel7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line Graph">
        <div className="content-stretch flex flex-col items-start justify-end overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute flex inset-[0.2%_0.14%_-0.2%_-0.14%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <GraphBg7 />
            </div>
          </div>
          <AreaChart1 />
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="X-Axis">
        <LabelContainer15 />
        <XAxisLabel7 />
      </div>
    </div>
  );
}

function GraphXYAxis7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel7 />
          <LabelContainer14 />
        </div>
      </div>
      <GraphXAxis7 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Stack Area Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[294px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[493px]" data-name="Area Chart">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection7 />
        <GraphXYAxis7 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_2">
            <div className="bg-[#4887f6] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legends_2 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_3">
            <div className="bg-[#6167f0] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_3 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack8() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p153c7f80} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p48ee070} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p38d3b3f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame9 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack8 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer8 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function YAxisLabel8() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center relative shrink-0" data-name="Y_axis Label">
      <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-[12px]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none w-[100cqh]">
          <div className="[word-break:break-word] flex flex-col font-['Graphik:Medium',sans-serif] h-[12px] justify-center leading-[0] not-italic relative text-[#505050] text-[10px] text-center w-full">
            <p className="leading-[12px]">Y-Axis</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label72() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer16() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container8 />
      <Label2Container8 />
      <Label3Container8 />
      <Label72 />
      <Label5Container8 />
      <Label6Container8 />
      <Label7Container8 />
      <Label8Container8 />
    </div>
  );
}

function GraphBg8() {
  return (
    <div className="content-stretch flex flex-col isolate items-start overflow-clip relative size-full" data-name="Graph Bg">
      <div className="absolute flex inset-[0.02%_63.34%_0.12%_36.66%] items-center justify-center z-[9]" style={{ containerType: "size" }}>
        <div className="-rotate-90 flex-none h-[0.2886cqw] w-[11820000000cqh]">
          <div className="relative size-full">
            <div className="absolute inset-[-0.41px_-0.1%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 396.249 0.819444">
                <path d="M0.409722 0.409722H395.839" id="Line 12568" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="4.1 4.1" strokeLinecap="round" strokeWidth="0.819444" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[8]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[7]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[6]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[5]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[4]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[3]" data-name="." />
      <div className="bg-[#f1f2ff] flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="." />
      <div className="flex-[1_0_0] min-h-px relative w-full z-[1]" data-name="." />
    </div>
  );
}

function Stack() {
  return (
    <div className="absolute contents left-[0.04%] right-[-0.04%] top-[-1.36px]" data-name="Stack 1">
      <div className="absolute inset-[2.87%_-0.04%_5.64%_0.04%]">
        <div className="absolute inset-[-1.09%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 396.435 46.7453">
            <path d={svgPaths.p17450080} id="Vector 1132" stroke="var(--stroke-0, #4887F6)" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[60.12%_-0.04%_-3.57%_0.04%]">
        <div className="absolute inset-[-2.3%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 396.224 22.7279">
            <path d={svgPaths.p20ca480} id="Vector 1133" stroke="var(--stroke-0, #59C3CF)" />
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[5.96%] right-[92.32%] top-[calc(50%-11.7px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[6.22%] right-[92.05%] top-[calc(50%+11.63px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[17.61%] right-[80.66%] top-[calc(50%+6.73px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[17.88%] right-[80.39%] top-[calc(50%+20.38px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[30.48%] right-[67.79%] top-[calc(50%-11.7px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[30.75%] right-[67.52%] top-[calc(50%+11.63px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[43.38%] right-[54.89%] top-[calc(50%+19.16px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[43.65%] right-[54.62%] top-[calc(50%+26.29px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[55.87%] right-[42.4%] top-[calc(50%-23.36px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[56.14%] right-[42.13%] top-[calc(50%+6.73px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[68.37%] right-[29.9%] top-[calc(50%+3.11px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[68.64%] right-[29.63%] top-[calc(50%+18.66px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[80.39%] right-[17.88%] top-[calc(50%-18.41px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[80.65%] right-[17.62%] top-[calc(50%+8.44px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[93.36%] right-[4.91%] top-[calc(50%+22.07px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #4887F6)" id="Ellipse 33996" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[4.300000190734863/4.299999713897705] left-[93.62%] right-[4.65%] top-[calc(50%+27.02px)]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84726 6.84726">
          <ellipse cx="3.42363" cy="3.42363" fill="var(--fill-0, #59C3CF)" id="Ellipse 34004" rx="3.42363" ry="3.42363" />
        </svg>
      </div>
    </div>
  );
}

function LineChart() {
  return (
    <div className="h-[50px] relative shrink-0 w-full" data-name="Line chart">
      <Stack />
    </div>
  );
}

function Label73() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="label 1">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 1">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 2">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label75() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 3">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label76() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 5">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label78() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 6">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label79() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 7">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label80() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px relative" data-name="Label 8">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#737373] text-[10px] text-center">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Label Container">
      <Label73 />
      <Label74 />
      <Label75 />
      <Label76 />
      <Label77 />
      <Label78 />
      <Label79 />
      <Label80 />
    </div>
  );
}

function XAxisLabel8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="X_axis Label">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[10px] text-center">
        <p className="leading-[12px]">X-Axis</p>
      </div>
    </div>
  );
}

function GraphXAxis8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px relative" data-name="Graph (x axis)">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Line Graph">
        <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute flex inset-[0.2%_0.14%_-0.2%_-0.14%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <GraphBg8 />
            </div>
          </div>
          <LineChart />
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-l border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full" data-name="X-Axis">
        <LabelContainer17 />
        <XAxisLabel8 />
      </div>
    </div>
  );
}

function GraphXYAxis8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="h-full relative shrink-0" data-name="Y-Axis">
        <div className="content-stretch flex gap-[4px] items-start pb-[36px] relative size-full">
          <YAxisLabel8 />
          <LabelContainer16 />
        </div>
      </div>
      <GraphXAxis8 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Line Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[301px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[478px]" data-name="Line Chart">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection8 />
        <GraphXYAxis8 />
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center relative shrink-0 w-full z-[1]" data-name="Chart/Legends">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_1">
            <div className="h-0 relative shrink-0 w-[12px]">
              <div className="absolute inset-[-0.5px_-4.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                  <path d="M0.5 0.5H12.5" id="Line 12568" stroke="var(--stroke-0, #505050)" strokeDasharray="2 2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Base Line</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_2">
            <div className="bg-[#4887f6] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legends_2 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Legend_3">
            <div className="bg-[#6167f0] relative rounded-[10.125px] shrink-0 size-[8px]" data-name="Legend_3 Color" />
            <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
              <p className="leading-[12px]">Label</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack9() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p361ce700} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pe8be0b0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p1e62ce00} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer9() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame10 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack9 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection9() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer9 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function Funnel() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 1">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[200px]" data-name="Funnel Bar 1">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 2">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[180px]" data-name="Funnel Bar 2">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel2() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 3">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[160px]" data-name="Funnel Bar 3">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel3() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 4">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[140px]" data-name="Funnel Bar 4">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 5">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[120px]" data-name="Funnel Bar 5">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 6">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[100px]" data-name="Funnel Bar 6">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel6() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 7">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[80px]" data-name="Funnel Bar 7">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Funnel7() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 8">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[60px]" data-name="Funnel Bar 8">
            <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-[4px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label81() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer18() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container9 />
      <Label2Container9 />
      <Label3Container9 />
      <Label81 />
      <Label5Container9 />
      <Label6Container9 />
      <Label7Container9 />
      <Label8Container9 />
    </div>
  );
}

function GraphXYAxis9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Funnel Chart">
        <div className="content-stretch flex flex-col items-start justify-end overflow-clip relative rounded-[inherit] size-full">
          <Funnel />
          <Funnel1 />
          <Funnel2 />
          <Funnel3 />
          <Funnel4 />
          <Funnel5 />
          <Funnel6 />
          <Funnel7 />
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex gap-[4px] h-full items-start relative shrink-0" data-name="Y-Axis">
        <LabelContainer18 />
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Funnel Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[265px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[454px]" data-name="Funnel Chart">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection9 />
        <GraphXYAxis9 />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Graphik:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[14px] text-black text-left whitespace-nowrap">This Week</p>
      <div className="relative shrink-0 size-[16px]" data-name="Chevron, Arrow Down">
        <div className="-translate-x-1/2 absolute aspect-[20/11] bottom-1/4 left-1/2 top-[29.17%]" data-name="Path">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 7.33333">
            <path d={svgPaths.p3cfb7480} fill="var(--fill-0, black)" id="Path" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Component01General05Icons02Line20X20Icon20ExternalBlack10() {
  return (
    <div className="absolute inset-[8.33%]" data-name="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="01 General/05 Icons/02 Line-20x20/icon-20-external-black">
          <path clipRule="evenodd" d={svgPaths.p153c7f80} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p48ee070} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p38d3b3f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function TitleContainer10() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title Container">
      <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Chart/Title">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Medium',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[16px] text-black">
          <p className="leading-[20px]">Chart Title</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Action items Container">
        <button className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-[88px]" data-name="Filter Accordian">
          <Frame11 />
        </button>
        <div className="relative shrink-0 size-[20px]" data-name="Share, Export">
          <Component01General05Icons02Line20X20Icon20ExternalBlack10 />
        </div>
        <div className="relative shrink-0 size-[20px]" data-name="Ask Ai">
          <div className="absolute inset-[8.33%]" data-name="Path 419395">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
              <path clipRule="evenodd" d={svgPaths.p347393c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Path 419395" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderSection10() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[3]" data-name="Header Section">
      <TitleContainer10 />
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Chart/Description">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#505050] text-[12px]">
          <p className="leading-[14px]">This is the description for the chart.</p>
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel8() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 1">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[200px]" data-name="Funnel Bar 1">
            <Frame45 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel9() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 2">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[180px]" data-name="Funnel Bar 2">
            <Frame46 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel10() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 3">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[160px]" data-name="Funnel Bar 3">
            <Frame47 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel11() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 4">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[140px]" data-name="Funnel Bar 4">
            <Frame48 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel12() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 5">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[120px]" data-name="Funnel Bar 5">
            <Frame49 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel13() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 6">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[100px]" data-name="Funnel Bar 6">
            <Frame50 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel14() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 7">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[80px]" data-name="Funnel Bar 7">
            <Frame51 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full isolate items-center min-w-px relative">
      <div className="bg-[#e47b5c] flex-[1_0_0] h-full min-w-px relative z-[8]" data-name="Bar 8" />
      <div className="bg-[#e98e39] flex-[1_0_0] h-full min-w-px relative z-[7]" data-name="Bar 7" />
      <div className="bg-[#71c77a] flex-[1_0_0] h-full min-w-px relative z-[6]" data-name="Bar 6" />
      <div className="bg-[#f0a5cb] flex-[1_0_0] h-full min-w-px relative z-[5]" data-name="Bar 5" />
      <div className="bg-[#9c73c5] flex-[1_0_0] h-full min-w-px relative z-[4]" data-name="Bar 4" />
      <div className="bg-[#59c3cf] flex-[1_0_0] h-full min-w-px relative z-[3]" data-name="Bar 3" />
      <div className="bg-[#6167f0] flex-[1_0_0] h-full min-w-px relative z-[2]" data-name="Bar 2" />
      <div className="bg-[#4887f6] flex-[1_0_0] h-full min-w-px relative rounded-br-[4px] rounded-tr-[4px] z-[1]" data-name="Bar 1" />
    </div>
  );
}

function Funnel15() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Funnel 8">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[4px] relative size-full">
          <div className="content-stretch flex h-full items-center max-h-[40px] min-h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[60px]" data-name="Funnel Bar 8">
            <Frame52 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Label1Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_1 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_1">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label2Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_2 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_2">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label3Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_3 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_3">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label82() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label4">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_4">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label5Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_5 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_5">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label6Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_6 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_6">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label7Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_7 Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_7">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function Label8Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative" data-name="Label_8Container">
      <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label_8">
        <div className="[word-break:break-word] flex flex-col font-['Graphik:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[12px]">Label</p>
        </div>
      </div>
    </div>
  );
}

function LabelContainer19() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Label Container">
      <Label1Container10 />
      <Label2Container10 />
      <Label3Container10 />
      <Label82 />
      <Label5Container10 />
      <Label6Container10 />
      <Label7Container10 />
      <Label8Container10 />
    </div>
  );
}

function GraphXYAxis10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px relative w-full z-[2]" data-name="Graph (x+y axis)">
      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Funnel Chart">
        <div className="content-stretch flex flex-col items-start justify-end overflow-clip relative rounded-[inherit] size-full">
          <Funnel8 />
          <Funnel9 />
          <Funnel10 />
          <Funnel11 />
          <Funnel12 />
          <Funnel13 />
          <Funnel14 />
          <Funnel15 />
        </div>
        <div aria-hidden className="absolute border-[#505050] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <div className="content-stretch flex gap-[4px] h-full items-start relative shrink-0" data-name="Y-Axis">
        <LabelContainer19 />
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#505050] text-[28px] whitespace-nowrap">Funnel Stack Chart</p>
      <div className="bg-white content-stretch drop-shadow-[0px_2px_5.5px_rgba(0,0,0,0.1)] flex flex-col gap-[16px] h-[300px] isolate items-start p-[16px] relative rounded-[8px] shrink-0 w-[485px]" data-name="Funnel Stack Chart">
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <HeaderSection10 />
        <GraphXYAxis10 />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="relative rounded-[24px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(-76.1214deg, rgb(233, 236, 255) 0.71953%, rgb(253, 247, 255) 99.154%)" }}>
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-y-[48px] items-start justify-between p-[56px] relative size-full">
          <Frame26 />
          <Frame27 />
          <Frame32 />
          <Frame29 />
          <Frame30 />
          <Frame40 />
          <Frame41 />
          <Frame42 />
          <Frame43 />
          <Frame44 />
        </div>
      </div>
    </div>
  );
}

function DataVisualization() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Data Visualization">
      <p className="[word-break:break-word] font-['Graphik:Medium',sans-serif] leading-[48px] not-italic relative shrink-0 text-[#505050] text-[40px] whitespace-nowrap">Data Visualization</p>
      <Frame28 />
    </div>
  );
}

function Cards() {
  return (
    <div className="h-[863px] relative shrink-0 w-full" data-name="Cards">
      <p className="[word-break:break-word] absolute font-['Graphik:Medium',sans-serif] leading-[48px] left-0 not-italic text-[#505050] text-[40px] top-0 whitespace-nowrap">Cards</p>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[60px] items-start px-[70px] py-[92px] relative size-full" data-name="Component">
      <Section />
      <CarouselsArrow />
      <RadioButtonRow />
      <Frame17 />
      <Buttons />
      <DataVisualization />
      <Cards />
    </div>
  );
}