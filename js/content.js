/* ==========================================================
   Building Your First PC: core module data
   Sections, learning objectives, glossary, tool data.
   Lesson pages are added in lessons-a.js, lessons-b.js and lessons-c.js.
   ========================================================== */

// Shortcut used inside lesson text: makes a tappable key term
function T(key, label) { return `<button type="button" class="term" data-term="${key}">${label}</button>`; }

window.MODULE = {
  pages: [],
  mcq: {},
  match: {},
  order: {},

  /* ---------- Sections (from the proposal's module outline) ---------- */
  sections: [
    { id: 'welcome', num: 1, title: 'Welcome', short: 'What this module teaches, who it is for, and how to use it.', objective: null },
    { id: 'components', num: 2, title: 'Know Your Components', short: 'The eight main parts of a PC and the job each one does.', objective: 'Identify the main parts of a PC and explain what each one does.' },
    { id: 'budget', num: 3, title: 'Budget and Purpose', short: 'Pick what the PC is for, split your budget, find deals, and decide whether to build or buy.', objective: 'Set a realistic budget for your purpose and decide whether building or buying a prebuilt is the better value.' },
    { id: 'compat', num: 4, title: 'Checking Compatibility', short: 'Make sure your processor, motherboard, memory, case and power supply all work together.', objective: 'Check that a list of parts will work together and spot the part that doesn\'t fit.' },
    { id: 'safety', num: 5, title: 'Workspace and Safety', short: 'Set up a safe, organized space and handle parts without damaging them.', objective: 'Prepare a safe workspace and handle components without static or physical damage.' },
    { id: 'assembly', num: 6, title: 'Step-by-Step Assembly', short: 'Put the PC together in a working order, one step at a time.', objective: 'Assemble a desktop PC in a correct, working order.' },
    { id: 'startup', num: 7, title: 'First Startup and OS Install', short: 'Turn it on, check the BIOS, and install Windows.', objective: 'Start the PC for the first time, check the BIOS, and install Windows from a USB drive.' },
    { id: 'trouble', num: 8, title: 'Troubleshooting and Final Checklist', short: 'Fix the four most common first-boot problems and run a final check.', objective: 'Diagnose and fix the four most common first-boot problems.' },
    { id: 'review', num: 9, title: 'Final Review', short: 'A ten-question quiz covering every objective, with feedback.', objective: 'Show what you learned across every objective in the module.' }
  ],

  /* ---------- Glossary (every tappable key term) ---------- */
  glossary: {
    cpu: { term: 'CPU (processor)', def: 'The "brain" of the computer. It runs programs and does most of the general work. It sits in the motherboard\'s socket.' },
    motherboard: { term: 'Motherboard', def: 'The main circuit board. Every other part plugs into it or connects to it with a cable.' },
    socket: { term: 'Socket', def: 'The connector on the motherboard that holds the CPU. A CPU only fits a motherboard with the same socket type, such as AM5 or LGA1851.' },
    am5: { term: 'AM5', def: 'AMD\'s current desktop socket, used by Ryzen 7000 and 9000 processors. AM5 boards use DDR5 memory only.' },
    am4: { term: 'AM4', def: 'AMD\'s older socket for Ryzen 1000 to 5000 processors. It uses DDR4 memory. Still sold as a lower-cost option.' },
    lga1851: { term: 'LGA1851', def: 'Intel\'s current desktop socket, used by Core Ultra 200 series processors (for example the Core Ultra 5 250K Plus). These boards use DDR5 memory.' },
    lga1700: { term: 'LGA1700', def: 'Intel\'s previous socket, used by 12th, 13th and 14th generation Core processors. Depending on the board, it takes DDR4 or DDR5 memory.' },
    chipset: { term: 'Chipset', def: 'The motherboard\'s support chip. Its name (B650, B850, B860, Z890 and so on) tells you which socket the board has and which features it supports.' },
    bios: { term: 'BIOS / UEFI', def: 'The motherboard\'s built-in settings program. It runs before Windows and lets you check that parts are detected, change the boot order and turn on memory profiles.' },
    ram: { term: 'RAM (memory)', def: 'Short-term working memory. It holds what the CPU is using right now and clears when the PC turns off. More RAM lets you run more at once.' },
    ddr4: { term: 'DDR4', def: 'An older type of RAM. It is cheaper in 2026 but only fits DDR4 motherboards. The notch is in a different place than DDR5.' },
    ddr5: { term: 'DDR5', def: 'The current type of RAM, required by AM5 and LGA1851 motherboards. It cannot be mixed with DDR4.' },
    dualchannel: { term: 'Dual channel', def: 'Using two matching memory sticks in the right slots (usually A2 and B2) so the CPU can read from both at once. It is noticeably faster than one stick.' },
    xmp: { term: 'XMP / EXPO', def: 'Memory speed profiles you turn on in the BIOS. Without them, RAM runs at a slower default speed.' },
    ssd: { term: 'SSD', def: 'Solid-state drive. Long-term storage for Windows, games and files. Much faster than an old spinning hard drive.' },
    nvme: { term: 'NVMe', def: 'A fast way for an SSD to talk to the computer over PCIe. NVMe drives usually come as small M.2 sticks.' },
    m2: { term: 'M.2', def: 'A small slot on the motherboard for stick-shaped SSDs. The drive slides in at an angle and is held by a screw or latch.' },
    sata: { term: 'SATA', def: 'An older, slower connection for 2.5-inch SSDs and hard drives. It needs a data cable and a power cable.' },
    gpu: { term: 'GPU (graphics card)', def: 'The part that draws images and sends them to your monitor. It matters most for gaming, 3D and video work.' },
    vram: { term: 'VRAM', def: 'Memory built into the graphics card. Newer games at high settings can use more than 8 GB, so 12 to 16 GB lasts longer.' },
    igpu: { term: 'Integrated graphics', def: 'Basic graphics built into some CPUs. Fine for school, video and light games. Intel CPUs ending in F have none.' },
    pcie: { term: 'PCIe', def: 'The fast connection used by graphics cards and NVMe SSDs. The graphics card goes in the long PCIe x16 slot.' },
    psu: { term: 'PSU (power supply)', def: 'The box that turns wall power into the power every part uses. A good one protects your other parts.' },
    wattage: { term: 'Wattage', def: 'How much power a part uses, or how much a power supply can deliver. Your power supply should be rated well above what your parts use.' },
    plus80: { term: '80 Plus rating', def: 'An efficiency label on power supplies (Bronze, Gold, Platinum). Higher means less power is wasted as heat.' },
    formfactor: { term: 'Form factor', def: 'The standard size of a part. Motherboards come in ATX (full size), Micro-ATX (shorter) and Mini-ITX (small). Your case must support your board\'s size.' },
    atx: { term: 'ATX', def: 'The most common full-size motherboard and power supply standard. Most mid-tower cases fit ATX boards.' },
    standoffs: { term: 'Standoffs', def: 'Small brass or metal posts in the case that hold the motherboard up so it never touches the metal case directly.' },
    io: { term: 'I/O shield', def: 'The metal plate around the motherboard\'s rear ports. Many new boards have it built in; on others you snap it into the case first.' },
    thermalpaste: { term: 'Thermal paste', def: 'A thin layer of paste between the CPU and its cooler that helps heat move into the cooler. Many coolers come with it already applied.' },
    cooler: { term: 'CPU cooler', def: 'A heatsink and fan (air cooler) or a liquid loop with a radiator (AIO) that keeps the CPU from overheating.' },
    aio: { term: 'AIO liquid cooler', def: '"All-in-one" liquid cooler: a sealed pump, tubes and radiator. Looks clean and cools well, but costs more than a tower air cooler.' },
    esd: { term: 'Static (ESD)', def: 'Electrostatic discharge: the small shock you feel after walking on carpet. It can damage electronics without you noticing.' },
    post: { term: 'POST', def: 'Power-On Self-Test. The checks the motherboard runs right after you press power, before anything appears on screen.' },
    memtrain: { term: 'Memory training', def: 'On a first boot, DDR5 systems test the RAM to find stable settings. The screen can stay black for several minutes. This is normal.' },
    debugled: { term: 'Debug LEDs', def: 'Small lights on many motherboards labeled CPU, DRAM, VGA and BOOT. If one stays lit, that is the part the board is stuck on.' },
    frontpanel: { term: 'Front-panel header', def: 'Tiny pins on the motherboard where the case\'s power button, reset button and lights connect.' },
    cmos: { term: 'Clear CMOS', def: 'Resetting the BIOS to factory settings, using a button, a jumper, or by removing the coin battery for a few minutes with the PC unplugged.' },
    prebuilt: { term: 'Prebuilt', def: 'A complete PC that a company assembles and sells ready to use, usually with a warranty on the whole system.' },
    bottleneck: { term: 'Bottleneck', def: 'When one part is much slower than the rest and holds the whole PC back.' },
    usb: { term: 'Bootable USB', def: 'A USB flash drive (8 GB or larger) with the Windows installer on it. You start the new PC from it to install Windows.' },
    tpm: { term: 'TPM', def: 'A security feature Windows 11 requires. Modern boards have it built in (AMD calls it fTPM, Intel calls it PTT) and usually turn it on by default.' }
  },

  /* ---------- Plan My PC tool data (example US prices, early December 2026) ---------- */
  planner: {
    intro: 'Pick a purpose and budget, choose parts, then select <em>Check compatibility</em>. The tool checks sockets, memory type, graphics output, power and your budget, and offers a one-click fix for each problem. This build starts with one mistake on purpose. Can you find it?',
    purposes: [
      { id: 'gaming', label: 'Gaming', sub: 'Spend most on the graphics card' },
      { id: 'school', label: 'School / everyday', sub: 'Built-in graphics are fine' },
      { id: 'creator', label: 'Video & creative', sub: 'More CPU cores and 32 GB RAM' }
    ],
    budgets: [
      { amount: 1000, sub: 'Tight in 2026' },
      { amount: 1500, sub: '1080p to 1440p gaming' },
      { amount: 2200, sub: 'High settings, 32 GB RAM' }
    ],
    defaults: { purpose: 'gaming', budget: 1500, cpu: 'r5-9600x', board: 'b860', ram: 'd5-16', gpu: 'rtx5060ti8', ssd: '1tb', psu: '750' },
    parts: {
      cpu: [
        { id: 'r5-9600x', name: 'AMD Ryzen 5 9600X (AM5)', socket: 'AM5', igpu: true, watts: 90, price: 169 },
        { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D (AM5)', socket: 'AM5', igpu: true, watts: 120, price: 339 },
        { id: 'u5-225f', name: 'Intel Core Ultra 5 225F (LGA1851)', socket: 'LGA1851', igpu: false, watts: 120, price: 129 },
        { id: 'u5-250kp', name: 'Intel Core Ultra 5 250K Plus (LGA1851)', socket: 'LGA1851', igpu: true, watts: 160, price: 219 }
      ],
      board: [
        { id: 'b650e', name: 'B650E ATX motherboard (AM5, DDR5)', socket: 'AM5', mem: 'DDR5', price: 139 },
        { id: 'b850', name: 'B850 ATX motherboard (AM5, DDR5)', socket: 'AM5', mem: 'DDR5', price: 209 },
        { id: 'b860', name: 'B860 ATX motherboard (LGA1851, DDR5)', socket: 'LGA1851', mem: 'DDR5', price: 139 }
      ],
      ram: [
        { id: 'd5-16', name: '16 GB (2 × 8 GB) DDR5-6000', type: 'DDR5', size: 16, price: 250 },
        { id: 'd5-32', name: '32 GB (2 × 16 GB) DDR5-6000', type: 'DDR5', size: 32, price: 440 },
        { id: 'd4-32', name: '32 GB (2 × 16 GB) DDR4-3200', type: 'DDR4', size: 32, price: 189 }
      ],
      gpu: [
        { id: 'none', name: 'No graphics card (use the CPU\'s built-in graphics)', watts: 0, price: 0 },
        { id: 'rx7600', name: 'Radeon RX 7600, 8 GB', watts: 165, price: 389 },
        { id: 'rtx5060', name: 'GeForce RTX 5060, 8 GB', watts: 145, price: 440 },
        { id: 'rtx5060ti8', name: 'GeForce RTX 5060 Ti, 8 GB', watts: 180, price: 520 },
        { id: 'rtx5060ti16', name: 'GeForce RTX 5060 Ti, 16 GB', watts: 180, price: 780 },
        { id: 'rx9070xt', name: 'Radeon RX 9070 XT, 16 GB', watts: 304, price: 980 }
      ],
      ssd: [
        { id: '512', name: '512 GB NVMe SSD', price: 80 },
        { id: '1tb', name: '1 TB NVMe SSD', price: 150 },
        { id: '2tb', name: '2 TB NVMe SSD', price: 360 }
      ],
      psu: [
        { id: '650', name: '650 W, 80 Plus Bronze', watts: 650, price: 60 },
        { id: '750', name: '750 W, 80 Plus Gold', watts: 750, price: 70 },
        { id: '850', name: '850 W, 80 Plus Gold', watts: 850, price: 89 }
      ]
    },
    fixed: [
      { name: 'an ATX mid-tower case', short: 'Case', price: 69 },
      { name: 'a tower air cooler', short: 'CPU cooler', price: 24 }
    ]
  },

  /* ---------- Build or buy decision tool ---------- */
  decide: {
    title: 'Should you build or buy a prebuilt?',
    intro: 'Answer four questions about your situation. The tool weighs them the way this section does and explains its reasoning.',
    questions: [
      { q: 'What is your total budget for the tower?', options: [
        { t: 'Under $1,600', score: 2, why: 'At this budget, late-2026 memory and SSD prices make prebuilts the cheaper way to get the same performance.' },
        { t: '$1,600 to $2,400', score: 0, why: 'In the middle range, prices are close, so compare a real parts list against real prebuilt deals.' },
        { t: 'Over $2,400', score: -2, why: 'At high budgets the graphics card is most of the cost, and building usually wins again.' } ] },
      { q: 'Do you already own parts you could reuse, such as a case, power supply, SSD or RAM?', options: [
        { t: 'Yes, a few', score: -2, why: 'Reusing parts, especially RAM and SSDs, saves the money that makes building expensive right now.' },
        { t: 'No, I need everything', score: 1, why: 'Buying every part new means paying full retail for memory and storage.' } ] },
      { q: 'How much do you care about choosing every part and upgrading later?', options: [
        { t: 'A lot', score: -1, why: 'Building lets you pick a quality power supply, a standard motherboard and parts you can upgrade.' },
        { t: 'A little', score: 0, why: 'Either way works if you check the prebuilt\'s parts list carefully.' },
        { t: 'Not really, I just want it to work', score: 1, why: 'A prebuilt comes assembled, tested, and with one warranty for the whole system.' } ] },
      { q: 'When do you need the PC?', options: [
        { t: 'Soon', score: 1, why: 'Prebuilts arrive ready to use, and holiday sales often include free upgrades.' },
        { t: 'I can wait a few months', score: -1, why: 'Waiting lets you watch prices, catch bundles, and buy parts one at a time.' } ] }
    ],
    verdicts: {
      buy: { title: 'Lean toward a prebuilt', text: 'Right now a prebuilt is likely your better value. Use what you learned in this module to check its parts: two RAM sticks (not one), a named power supply brand, an NVMe SSD with a known model, and a standard motherboard.' },
      build: { title: 'Lean toward building', text: 'Building is likely your better value, and you get to choose every part. Use Plan My PC and the compatibility checklist to put your list together.' },
      close: { title: 'It\'s a close call: compare both', text: 'Price out your parts list on PCPartPicker, then compare it with two or three prebuilts that have the same graphics card and RAM. Pick whichever is cheaper once you count the case, power supply and Windows license.' }
    }
  },

  /* ---------- Checklists (printable) ---------- */
  checklists: {
    compat: {
      title: 'Compatibility checklist (before you buy)',
      intro: 'Check each item against the product pages or PCPartPicker before you order anything.',
      items: [
        '<strong>Socket:</strong> the CPU and motherboard have the same socket (for example, both AM5 or both LGA1851).',
        '<strong>BIOS support:</strong> the motherboard\'s CPU support list includes your exact CPU, and you know whether it needs a BIOS update.',
        '<strong>Memory type:</strong> the RAM type (DDR4 or DDR5) matches what the motherboard takes, and you bought two matching sticks.',
        '<strong>Size:</strong> the case supports the motherboard size (ATX, Micro-ATX or Mini-ITX).',
        '<strong>Clearance:</strong> the graphics card length and cooler height are under the case\'s listed maximums.',
        '<strong>Power:</strong> the power supply wattage is at least the graphics card maker\'s recommendation, and it has the right GPU power connector.',
        '<strong>Storage:</strong> the motherboard has a free M.2 slot for your NVMe SSD.',
        '<strong>Display:</strong> you have a graphics card, or your CPU has built-in graphics (Intel "F" chips do not).'
      ]
    },
    build: {
      title: 'Final build checklist (before first power-on)',
      intro: 'Go through this list with the side panel off. Most first-boot problems are one of these.',
      items: [
        'The 24-pin motherboard power cable is clicked in all the way.',
        'The 8-pin CPU power cable (top-left of the board) is connected.',
        'Every RAM stick is pressed in until both clips lock, in slots A2 and B2 for two sticks.',
        'The CPU cooler is mounted firmly and its fan is plugged into CPU_FAN.',
        'The graphics card is clicked into the top PCIe slot, screwed in, and its power cable is connected.',
        'The front-panel power switch wires are on the correct pins.',
        'The SSD is installed and screwed or latched down.',
        'No loose screws are rattling around inside the case.',
        'The monitor cable is plugged into the graphics card, not the motherboard.',
        'The power supply switch on the back is set to on ( I ).'
      ]
    }
  }
};
