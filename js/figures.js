/* ==========================================================
   Figures: hand-drawn SVG diagrams used in the lessons.
   Each figure has a <title> and <desc> so screen readers
   get a full text description (alt text).
   ========================================================== */

// Small helper: wraps SVG markup with an accessible title and description
function svgFig(id, viewBox, title, desc, body) {
  return `<svg viewBox="${viewBox}" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <title id="${id}-t">${title}</title><desc id="${id}-d">${desc}</desc>${body}</svg>`;
}

const FIG = {};

/* ---------- Hero: a PC tower with a glass side panel ---------- */
FIG.hero = svgFig('hero', '0 0 420 360',
  'Illustration of a desktop PC tower',
  'A mid-tower PC case seen from the side through a glass panel. Inside you can see the motherboard, a tower CPU cooler, two memory sticks, a graphics card, the power supply at the bottom, and fans at the front and back.',
  `
  <rect x="70" y="20" width="280" height="320" rx="18" fill="#1e3a5f"/>
  <rect x="86" y="36" width="248" height="288" rx="10" fill="#0f2238"/>
  <!-- motherboard -->
  <rect x="150" y="52" width="160" height="190" rx="6" fill="#23476f"/>
  <!-- cpu cooler -->
  <rect x="190" y="76" width="56" height="62" rx="6" fill="#9fb4d1"/>
  <g stroke="#6f86a8" stroke-width="3"><line x1="196" y1="86" x2="240" y2="86"/><line x1="196" y1="98" x2="240" y2="98"/><line x1="196" y1="110" x2="240" y2="110"/><line x1="196" y1="122" x2="240" y2="122"/></g>
  <!-- ram -->
  <rect x="258" y="70" width="8" height="74" rx="2" fill="#60a5fa"/>
  <rect x="272" y="70" width="8" height="74" rx="2" fill="#60a5fa"/>
  <!-- gpu -->
  <rect x="104" y="172" width="206" height="40" rx="6" fill="#334155"/>
  <circle cx="160" cy="192" r="15" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="230" cy="192" r="15" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
  <rect x="104" y="172" width="206" height="6" fill="#60a5fa"/>
  <!-- psu shroud -->
  <rect x="96" y="262" width="228" height="52" rx="6" fill="#1b2f4a"/>
  <text x="210" y="293" text-anchor="middle" font-size="13" fill="#9fb4d1">POWER SUPPLY</text>
  <!-- front fans -->
  <circle cx="112" cy="80" r="20" fill="none" stroke="#60a5fa" stroke-width="3"/>
  <circle cx="112" cy="130" r="20" fill="none" stroke="#60a5fa" stroke-width="3"/>
  <!-- rear fan -->
  <circle cx="318" cy="90" r="14" fill="none" stroke="#9fb4d1" stroke-width="3"/>
  `);

/* ---------- Motherboard map ---------- */
FIG.motherboard = svgFig('mb', '0 0 640 470',
  'Labeled diagram of an ATX motherboard',
  'A top-down view of a motherboard. The CPU socket sits near the top middle. Four memory (RAM) slots are to its right, labeled A1, A2, B1 and B2. The 24-pin main power connector is on the right edge. The 8-pin CPU power connector is in the top-left corner. The rear input-output ports run down the left edge. An M.2 slot for an SSD sits below the CPU socket, and the long PCIe x16 slot for the graphics card is below that. The chipset and SATA ports are in the lower right, and the front-panel header is along the bottom edge.',
  `
  <rect x="10" y="10" width="620" height="450" rx="12" fill="#e8eefc" stroke="#1e3a5f" stroke-width="2"/>
  <!-- rear IO -->
  <rect x="22" y="40" width="46" height="220" rx="4" fill="#94a3b8"/>
  <text x="45" y="285" text-anchor="middle" font-size="13" fill="#1a2332" font-weight="600">Rear I/O</text>
  <!-- 8 pin cpu power -->
  <rect x="96" y="24" width="64" height="26" rx="3" fill="#1a2332"/>
  <text x="128" y="70" text-anchor="middle" font-size="13" fill="#1a2332" font-weight="600">8-pin CPU power</text>
  <!-- cpu socket -->
  <rect x="200" y="70" width="140" height="140" rx="6" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
  <rect x="222" y="92" width="96" height="96" rx="4" fill="#f8fafc" stroke="#64748b"/>
  <text x="270" y="145" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a5f">CPU socket</text>
  <!-- ram slots -->
  <g fill="#1e3a5f">
    <rect x="380" y="40" width="12" height="190" rx="2"/>
    <rect x="402" y="40" width="12" height="190" rx="2" fill="#1d4ed8"/>
    <rect x="424" y="40" width="12" height="190" rx="2"/>
    <rect x="446" y="40" width="12" height="190" rx="2" fill="#1d4ed8"/>
  </g>
  <g font-size="12" fill="#1a2332" text-anchor="middle" font-weight="600">
    <text x="386" y="248">A1</text><text x="408" y="248">A2</text><text x="430" y="248">B1</text><text x="452" y="248">B2</text>
  </g>
  <text x="419" y="268" text-anchor="middle" font-size="13" fill="#1a2332" font-weight="600">RAM slots</text>
  <!-- 24 pin -->
  <rect x="580" y="70" width="28" height="120" rx="3" fill="#1a2332"/>
  <text x="560" y="210" text-anchor="middle" font-size="13" fill="#1a2332" font-weight="600">24-pin power</text>
  <!-- m.2 -->
  <rect x="200" y="238" width="170" height="22" rx="3" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
  <text x="285" y="254" text-anchor="middle" font-size="12" fill="#1e3a5f" font-weight="700">M.2 slot (SSD)</text>
  <!-- pcie x16 -->
  <rect x="96" y="300" width="330" height="18" rx="3" fill="#1e3a5f"/>
  <text x="261" y="340" text-anchor="middle" font-size="13" fill="#1a2332" font-weight="600">PCIe x16 slot (graphics card)</text>
  <rect x="96" y="370" width="200" height="12" rx="3" fill="#64748b"/>
  <text x="196" y="400" text-anchor="middle" font-size="12" fill="#1a2332">Smaller PCIe slot</text>
  <!-- chipset -->
  <rect x="470" y="300" width="70" height="70" rx="6" fill="#cbd5e1" stroke="#64748b"/>
  <text x="505" y="340" text-anchor="middle" font-size="12" fill="#1a2332" font-weight="600">Chipset</text>
  <!-- sata -->
  <g fill="#1a2332"><rect x="568" y="290" width="40" height="14" rx="2"/><rect x="568" y="310" width="40" height="14" rx="2"/><rect x="568" y="330" width="40" height="14" rx="2"/></g>
  <text x="588" y="364" text-anchor="middle" font-size="12" fill="#1a2332" font-weight="600">SATA</text>
  <!-- front panel -->
  <rect x="500" y="420" width="60" height="18" rx="3" fill="#1a2332"/>
  <text x="440" y="433" text-anchor="end" font-size="12" fill="#1a2332" font-weight="600">Front-panel header</text>
  <!-- fan header -->
  <rect x="356" y="24" width="22" height="10" rx="2" fill="#1a2332"/>
  <text x="300" y="34" text-anchor="end" font-size="11" fill="#1a2332">CPU_FAN header</text>
  `);

/* ---------- RAM slots: dual channel ---------- */
FIG.ramSlots = svgFig('ram', '0 0 520 220',
  'Which memory slots to use with two sticks',
  'Four RAM slots are shown in a row next to the CPU socket, labeled A1, A2, B1 and B2. Slots A2 and B2, the second and fourth slots counting from the CPU, are highlighted in blue. With two sticks, use these two highlighted slots to run in dual-channel mode.',
  `
  <rect x="10" y="40" width="120" height="120" rx="8" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
  <text x="70" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a5f">CPU</text>
  <g>
    <rect x="170" y="20" width="28" height="160" rx="4" fill="#e2e8f0" stroke="#64748b"/>
    <rect x="230" y="20" width="28" height="160" rx="4" fill="#1d4ed8"/>
    <rect x="290" y="20" width="28" height="160" rx="4" fill="#e2e8f0" stroke="#64748b"/>
    <rect x="350" y="20" width="28" height="160" rx="4" fill="#1d4ed8"/>
  </g>
  <g font-size="14" font-weight="700" text-anchor="middle" fill="#1a2332">
    <text x="184" y="202">A1</text><text x="244" y="202">A2</text><text x="304" y="202">B1</text><text x="364" y="202">B2</text>
  </g>
  <text x="400" y="80" font-size="13" fill="#1d4ed8" font-weight="700">Blue = use these</text>
  <text x="400" y="100" font-size="13" fill="#1a2332">for 2 sticks</text>
  <text x="400" y="120" font-size="13" fill="#1a2332">(check your manual)</text>
  `);

/* ---------- Socket comparison ---------- */
FIG.sockets = svgFig('sock', '0 0 600 250',
  'Comparison of the AMD AM5 and Intel LGA1851 sockets',
  'Two CPU sockets side by side. On the left, AMD AM5, which fits Ryzen 7000 and 9000 processors and uses DDR5 memory only. On the right, Intel LGA1851, which fits Core Ultra 200 series processors and also uses DDR5 memory. Both sockets have the pins in the motherboard, not on the CPU. A note in the middle says the shapes and pin counts are different, so a processor only fits a board with its own socket.',
  `
  <g>
    <rect x="30" y="30" width="170" height="170" rx="10" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
    <rect x="55" y="55" width="120" height="120" rx="4" fill="#f8fafc" stroke="#64748b"/>
    <path d="M55 75 L75 55" stroke="#1d4ed8" stroke-width="4"/>
    <text x="115" y="120" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a5f">AM5</text>
    <text x="115" y="225" text-anchor="middle" font-size="13" fill="#1a2332">AMD Ryzen 7000 / 9000</text>
    <text x="115" y="243" text-anchor="middle" font-size="12" fill="#4b5563">DDR5 only</text>
  </g>
  <g>
    <rect x="400" y="30" width="170" height="170" rx="10" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
    <rect x="425" y="45" width="120" height="140" rx="4" fill="#f8fafc" stroke="#64748b"/>
    <path d="M425 65 L445 45" stroke="#1d4ed8" stroke-width="4"/>
    <text x="485" y="120" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a5f">LGA1851</text>
    <text x="485" y="225" text-anchor="middle" font-size="13" fill="#1a2332">Intel Core Ultra 200</text>
    <text x="485" y="243" text-anchor="middle" font-size="12" fill="#4b5563">DDR5 only</text>
  </g>
  <text x="300" y="105" text-anchor="middle" font-size="26" font-weight="800" fill="#b91c1c">≠</text>
  <text x="300" y="135" text-anchor="middle" font-size="12" fill="#1a2332">Different shape</text>
  <text x="300" y="151" text-anchor="middle" font-size="12" fill="#1a2332">and pin count</text>
  `);

/* ---------- Case layout and airflow ---------- */
FIG.caseLayout = svgFig('case', '0 0 560 400',
  'Where the parts go inside a mid-tower case',
  'A side view of an open mid-tower case. The motherboard is mounted on the tray in the upper part. The graphics card plugs in horizontally below the CPU cooler. The power supply sits in a covered area at the bottom. Arrows show cool air coming in through front fans on the right and warm air leaving through a rear fan at the top left, next to the rear input-output ports.',
  `
  <rect x="20" y="20" width="520" height="360" rx="14" fill="#f8fafc" stroke="#1e3a5f" stroke-width="3"/>
  <rect x="70" y="40" width="300" height="230" rx="6" fill="#e8eefc" stroke="#64748b"/>
  <text x="220" y="62" text-anchor="middle" font-size="13" fill="#1e3a5f" font-weight="700">Motherboard</text>
  <rect x="150" y="80" width="70" height="70" rx="6" fill="#9fb4d1"/>
  <text x="185" y="120" text-anchor="middle" font-size="11" fill="#1a2332" font-weight="700">CPU cooler</text>
  <rect x="240" y="76" width="10" height="80" rx="2" fill="#1d4ed8"/><rect x="258" y="76" width="10" height="80" rx="2" fill="#1d4ed8"/>
  <text x="300" y="120" font-size="11" fill="#1a2332" font-weight="600">RAM</text>
  <rect x="80" y="186" width="250" height="44" rx="6" fill="#334155"/>
  <text x="205" y="213" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">Graphics card</text>
  <rect x="40" y="300" width="480" height="64" rx="6" fill="#1e3a5f"/>
  <text x="280" y="337" text-anchor="middle" font-size="14" fill="#fff" font-weight="700">Power supply (under the shroud)</text>
  <rect x="34" y="60" width="26" height="110" rx="4" fill="#94a3b8"/>
  <text x="47" y="190" text-anchor="middle" font-size="11" fill="#1a2332">Rear I/O</text>
  <circle cx="470" cy="110" r="34" fill="none" stroke="#1d4ed8" stroke-width="4"/>
  <circle cx="470" cy="210" r="34" fill="none" stroke="#1d4ed8" stroke-width="4"/>
  <text x="470" y="270" text-anchor="middle" font-size="12" fill="#1a2332" font-weight="600">Front intake fans</text>
  <g stroke="#1d4ed8" stroke-width="3" fill="#1d4ed8">
    <line x1="545" y1="110" x2="512" y2="110"/><path d="M512 104 L500 110 L512 116 Z"/>
    <line x1="545" y1="210" x2="512" y2="210"/><path d="M512 204 L500 210 L512 216 Z"/>
  </g>
  <circle cx="100" cy="100" r="22" fill="none" stroke="#b91c1c" stroke-width="3"/>
  <g stroke="#b91c1c" stroke-width="3" fill="#b91c1c"><line x1="74" y1="100" x2="10" y2="100"/><path d="M14 94 L2 100 L14 106 Z"/></g>
  <text x="100" y="140" text-anchor="middle" font-size="11" fill="#b91c1c" font-weight="700">Rear exhaust</text>
  `);

/* ---------- Front panel header ---------- */
FIG.frontPanel = svgFig('fp', '0 0 560 230',
  'Typical front-panel header pin layout',
  'A two-row header with ten positions. The top row, from left, holds the power LED plus and minus pins, then the power switch pins. The bottom row holds the hard-drive activity LED plus and minus pins, then the reset switch pins. One corner position has no pin. Labels say that switches have no polarity, LEDs do, and to always check the motherboard manual because layouts vary.',
  `
  <rect x="140" y="40" width="280" height="110" rx="10" fill="#1a2332"/>
  <g fill="#e2e8f0">
    <circle cx="180" cy="75" r="9"/><circle cx="230" cy="75" r="9"/><circle cx="280" cy="75" r="9"/><circle cx="330" cy="75" r="9"/>
    <circle cx="180" cy="115" r="9"/><circle cx="230" cy="115" r="9"/><circle cx="280" cy="115" r="9"/><circle cx="330" cy="115" r="9"/><circle cx="380" cy="115" r="9"/>
  </g>
  <circle cx="380" cy="75" r="9" fill="none" stroke="#64748b" stroke-dasharray="3 3"/>
  <g font-size="12" font-weight="700" fill="#1a2332" text-anchor="middle">
    <text x="205" y="30">PLED + / −</text><text x="305" y="30">POWER SW</text>
    <text x="205" y="175">HDD LED + / −</text><text x="305" y="175">RESET SW</text>
  </g>
  <text x="280" y="205" text-anchor="middle" font-size="12" fill="#4b5563">Switches have no + or −. LEDs do. Layouts vary: always check your manual.</text>
  `);

/* ---------- Simple icons for component cards ---------- */
FIG.icon = function (name) {
  const icons = {
    cpu: '<rect x="12" y="12" width="40" height="40" rx="4" fill="#1e3a5f"/><rect x="22" y="22" width="20" height="20" rx="2" fill="#9fb4d1"/><g stroke="#1e3a5f" stroke-width="3"><line x1="20" y1="4" x2="20" y2="12"/><line x1="32" y1="4" x2="32" y2="12"/><line x1="44" y1="4" x2="44" y2="12"/><line x1="20" y1="52" x2="20" y2="60"/><line x1="32" y1="52" x2="32" y2="60"/><line x1="44" y1="52" x2="44" y2="60"/></g>',
    board: '<rect x="6" y="8" width="52" height="48" rx="4" fill="#23476f"/><rect x="22" y="16" width="16" height="16" rx="2" fill="#9fb4d1"/><rect x="44" y="14" width="4" height="22" fill="#60a5fa"/><rect x="12" y="42" width="34" height="5" fill="#94a3b8"/>',
    ram: '<rect x="6" y="22" width="52" height="20" rx="3" fill="#1d4ed8"/><g fill="#9fb4d1"><rect x="12" y="27" width="8" height="10"/><rect x="24" y="27" width="8" height="10"/><rect x="36" y="27" width="8" height="10"/></g><rect x="6" y="42" width="52" height="4" fill="#eab308"/>',
    ssd: '<rect x="4" y="24" width="56" height="16" rx="3" fill="#1e3a5f"/><rect x="12" y="28" width="12" height="8" fill="#9fb4d1"/><rect x="28" y="28" width="12" height="8" fill="#9fb4d1"/><circle cx="54" cy="32" r="3" fill="#eab308"/>',
    gpu: '<rect x="4" y="18" width="56" height="26" rx="4" fill="#334155"/><circle cx="20" cy="31" r="8" fill="#64748b"/><circle cx="44" cy="31" r="8" fill="#64748b"/><rect x="4" y="44" width="30" height="4" fill="#eab308"/>',
    psu: '<rect x="8" y="14" width="48" height="36" rx="4" fill="#1e3a5f"/><circle cx="32" cy="32" r="12" fill="none" stroke="#9fb4d1" stroke-width="3"/><line x1="32" y1="20" x2="32" y2="44" stroke="#9fb4d1" stroke-width="2"/>',
    case: '<rect x="16" y="4" width="32" height="56" rx="4" fill="#1e3a5f"/><rect x="22" y="10" width="20" height="30" rx="2" fill="#60a5fa"/><circle cx="32" cy="50" r="3" fill="#9fb4d1"/>',
    cooler: '<rect x="14" y="10" width="36" height="40" rx="4" fill="#9fb4d1"/><g stroke="#64748b" stroke-width="3"><line x1="18" y1="18" x2="46" y2="18"/><line x1="18" y1="26" x2="46" y2="26"/><line x1="18" y1="34" x2="46" y2="34"/><line x1="18" y1="42" x2="46" y2="42"/></g><rect x="20" y="50" width="24" height="6" fill="#1e3a5f"/>'
  };
  return `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">${icons[name] || ''}</svg>`;
};
