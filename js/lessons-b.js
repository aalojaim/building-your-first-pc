/* ==========================================================
   Lessons B: Checking Compatibility, Workspace and Safety,
   Step-by-Step Assembly (sections 3, 4 and 5)
   ========================================================== */
(function () {
  const M = window.MODULE;

  /* New key terms used on these pages */
  Object.assign(M.glossary, {
    eps: { term: '8-pin CPU power (EPS)', def: 'The 8-pin cable that powers the processor. It plugs into the top-left corner of the motherboard and is often labeled "CPU". It is not the same as the 8-pin PCIe cable for a graphics card.' },
    gpupower: { term: '12V-2x6 (16-pin) connector', def: 'A single 16-pin power connector used by many newer NVIDIA graphics cards (it replaced the similar 12VHPWR). It must be pushed in all the way with no gap, and the cable should not be bent sharply right at the plug.' },
    flashback: { term: 'BIOS Flashback', def: 'A button on many motherboards that updates the BIOS from a USB stick, even before a CPU or RAM is installed. Useful when a board needs an update to support a newer processor.' },
    clearance: { term: 'Clearance', def: 'The space a part needs inside the case. Case spec pages list the maximum graphics card length and CPU cooler height in millimeters.' }
  });

  /* ======================= SECTION 3: CHECKING COMPATIBILITY ======================= */

  M.pages.push({
    id: 'compat-1', section: 'compat', title: 'Sockets and Chipsets',
    html: `
<p class="lead">The first and most important compatibility check is simple: the processor has to physically fit the motherboard.</p>

<h2>What it is</h2>
<p>Every ${T('cpu', 'CPU')} is made for one kind of ${T('socket', 'socket')}, the connector on the ${T('motherboard', 'motherboard')} that holds it. In 2026 the two current desktop sockets are:</p>
<ul>
  <li><strong>${T('am5', 'AM5')}</strong> for AMD Ryzen 7000, 8000 and 9000 processors.</li>
  <li><strong>${T('lga1851', 'LGA1851')}</strong> for Intel Core Ultra 200 series processors, such as the Core Ultra 5 250K Plus.</li>
</ul>
<p>You will also see two older sockets still on sale: AMD's ${T('am4', 'AM4')} (Ryzen 1000 to 5000) and Intel's ${T('lga1700', 'LGA1700')} (12th to 14th generation Core). They can save money, but they cannot be upgraded to the newest processors.</p>

<figure><div class="figure-box">${FIG.sockets}</div>
<figcaption>AM5 and LGA1851 have different shapes and pin counts. A processor only fits a board with its own socket.</figcaption></figure>

<h2>Why it matters</h2>
<p>There are no adapters between sockets. If the socket does not match, the CPU will not sit in the board, and pushing it in anyway bends the tiny pins. On both AM5 and LGA1851 those pins are in the motherboard, so a forced CPU can ruin the board.</p>

<h2>What to check</h2>
<ol>
  <li><strong>Match the socket names.</strong> The CPU's product page and the motherboard's product page should list the same socket.</li>
  <li><strong>Read the chipset name.</strong> The ${T('chipset', 'chipset')} in a board's name tells you its socket at a glance.</li>
  <li><strong>Check the BIOS support list.</strong> A board made before your CPU came out may need a ${T('bios', 'BIOS')} update first. Many boards have a ${T('flashback', 'BIOS Flashback')} button that updates from a USB stick with no CPU installed.</li>
</ol>

<div class="table-wrap"><table>
<caption>Chipset names and the socket they belong to</caption>
<thead><tr><th scope="col">Socket</th><th scope="col">Brand</th><th scope="col">Common chipsets in board names</th></tr></thead>
<tbody>
<tr><td>AM5 (current)</td><td>AMD</td><td>A620, B650, B650E, B850, X670, X870, X870E</td></tr>
<tr><td>LGA1851 (current)</td><td>Intel</td><td>H810, B860, Z890</td></tr>
<tr><td>AM4 (older)</td><td>AMD</td><td>A520, B550, X570</td></tr>
<tr><td>LGA1700 (older)</td><td>Intel</td><td>H610, B760, Z790</td></tr>
</tbody></table></div>

<div class="callout callout-tip"><span class="callout-title">Tip</span>
<p>PCPartPicker warns you about socket mismatches automatically, but still check the motherboard maker's CPU support list for your exact processor.</p></div>`
  });

  M.pages.push({
    id: 'compat-2', section: 'compat', title: 'Memory, Size and Clearance',
    html: `
<p class="lead">Once the CPU fits the board, check that the memory fits the board and that the board and parts fit the case.</p>

<h2>Memory type: DDR4 or DDR5</h2>
<p>${T('ram', 'RAM')} comes in two current types, ${T('ddr4', 'DDR4')} and ${T('ddr5', 'DDR5')}. The notch on the bottom of each stick sits in a different place, so the wrong type will not go into the slot. AM5 and LGA1851 boards take DDR5 only. AM4 boards take DDR4. LGA1700 boards come in both versions, so read the name: many DDR4 boards include "D4".</p>

<h2>Two sticks in the right slots</h2>
<p>Buy memory as a kit of two matching sticks and install them in the slots the manual names, usually A2 and B2. This runs the memory in ${T('dualchannel', 'dual channel')}, which is noticeably faster than one stick.</p>
<figure><div class="figure-box">${FIG.ramSlots}</div>
<figcaption>With two sticks, use the second and fourth slots from the CPU (A2 and B2) unless your manual says otherwise.</figcaption></figure>

<h2>How much RAM in 2026</h2>
<p>Memory prices jumped in 2026 because chip makers shifted production to AI data centers. As of December 1, 2026, the lowest tracked US prices were:</p>
<div class="table-wrap"><table>
<caption>Example memory prices, December 2026</caption>
<thead><tr><th scope="col">Kit</th><th scope="col" class="num">Price</th><th scope="col">Good for</th></tr></thead>
<tbody>
<tr><td>16 GB DDR5-6000 (2 × 8 GB)</td><td class="num">about $239–$250</td><td>School, everyday use, most games at 1080p</td></tr>
<tr><td>32 GB DDR5-6000 (2 × 16 GB)</td><td class="num">about $440</td><td>Editing, streaming, heavy multitasking, a PC that lasts longer</td></tr>
<tr><td>32 GB DDR4-3200 (2 × 16 GB)</td><td class="num">about $189</td><td>Only for DDR4 boards (AM4 or LGA1700 "D4")</td></tr>
</tbody></table></div>

<h2>Size: the form factor</h2>
<p>Motherboards come in three main sizes, called the ${T('formfactor', 'form factor')}: ${T('atx', 'ATX')} (full size), Micro-ATX (shorter) and Mini-ITX (small). The case's spec page lists which sizes it supports. A larger case usually fits smaller boards, but never the other way around.</p>

<h2>Clearance inside the case</h2>
<p>Check ${T('clearance', 'clearance')} too. Compare the graphics card's length and the CPU cooler's height with the case's listed maximums, both in millimeters. A card that is 10 mm too long simply will not fit.</p>`
  });

  M.pages.push({
    id: 'compat-3', section: 'compat', title: 'Power: How Many Watts?',
    html: `
<p class="lead">The ${T('psu', 'power supply')} has to deliver enough power for every part, with room to spare.</p>

<h2>What it is</h2>
<p>Each part uses a certain amount of power, measured in watts (${T('wattage', 'wattage')}). The CPU and the graphics card use most of it. Everything else, including the motherboard, RAM, SSD and fans, adds roughly another 100 W.</p>

<h2>The quick formula</h2>
<p>This is the same estimate the Plan My PC tool uses:</p>
<ol>
  <li>Add the CPU's power + the graphics card's power + about 100 W for everything else.</li>
  <li>Multiply by 1.4 to add about 40% headroom.</li>
  <li>Round up to the next common power supply size (550, 650, 750, 850 W).</li>
</ol>

<div class="table-wrap"><table>
<caption>Worked examples (approximate power draw)</caption>
<thead><tr><th scope="col">Build</th><th scope="col" class="num">CPU + GPU + rest</th><th scope="col" class="num">Estimate</th><th scope="col" class="num">× 1.4</th><th scope="col">Buy</th></tr></thead>
<tbody>
<tr><td>Ryzen 5 9600X + RTX 5060 Ti</td><td class="num">90 + 180 + 100</td><td class="num">370 W</td><td class="num">518 W</td><td>550 W or more (650 W is a safe pick)</td></tr>
<tr><td>Ryzen 7 7800X3D + RX 9070 XT</td><td class="num">120 + 304 + 100</td><td class="num">524 W</td><td class="num">734 W</td><td>750 W</td></tr>
<tr><td>Core Ultra 5 250K Plus + RX 9070 XT</td><td class="num">160 + 304 + 100</td><td class="num">564 W</td><td class="num">790 W</td><td>850 W</td></tr>
</tbody></table></div>

<h2>Why the headroom matters</h2>
<p>Parts briefly spike above their rated power. A power supply running near its limit gets hot, loud and can shut the PC off during a game. Headroom also leaves space for a future upgrade.</p>

<h2>What to check</h2>
<ul>
  <li><strong>The graphics card maker's recommendation.</strong> Its spec page lists a recommended power supply size. Use whichever number is bigger, yours or theirs.</li>
  <li><strong>The right connectors.</strong> Many cards use one to three 8-pin PCIe cables. Many newer NVIDIA cards use a single ${T('gpupower', '16-pin 12V-2x6')} connector, so look for a power supply that includes that cable.</li>
  <li><strong>Quality.</strong> Choose a known brand with good reviews, an ${T('plus80', '80 Plus')} Bronze or Gold rating and a long warranty.</li>
</ul>

<div class="callout callout-warn"><span class="callout-title">Don't cheap out here</span>
<p>An unnamed, no-review power supply is the one part that can fail and damage everything else. A good 650 to 850 W unit cost about $60 to $90 in December 2026.</p></div>`
  });

  M.mcq['compat-practice'] = {
    tag: 'Practice',
    title: 'Find the part that doesn\'t fit',
    intro: 'Each question shows a real parts decision. Pick an answer, check it, and read the feedback. Finish all four to complete this practice.',
    questions: [
      {
        q: 'Pick the right board: you already bought an AMD Ryzen 7 7700, which uses the AM5 socket. Which motherboard should you buy?',
        options: [
          { t: 'B860 motherboard (LGA1851 socket)', ok: false, fb: 'B860 is an Intel chipset for the LGA1851 socket. An AMD AM5 processor will not fit it.' },
          { t: 'B650 motherboard (AM5 socket)', ok: true, fb: 'B650 is an AM5 chipset, so the Ryzen 7 7700 drops right in. Check the board\'s CPU support list to confirm the BIOS version.' },
          { t: 'B550 motherboard (AM4 socket)', ok: false, fb: 'B550 is for AMD\'s older AM4 socket. Same brand, different socket, and AM4 boards use DDR4 memory.' },
          { t: 'Z790 motherboard (LGA1700 socket)', ok: false, fb: 'Z790 is for Intel\'s older LGA1700 socket. It does not fit any AMD processor.' }
        ]
      },
      {
        q: 'Here is a parts list: Ryzen 5 9600X (AM5), B650E motherboard (AM5, DDR5), 32 GB DDR4-3200 RAM, RTX 5060 Ti graphics card, 750 W power supply. Which part doesn\'t fit?',
        options: [
          { t: 'The Ryzen 5 9600X processor', ok: false, fb: 'The 9600X is an AM5 processor and the B650E is an AM5 board, so these two match.' },
          { t: 'The B650E motherboard', ok: false, fb: 'The board matches the CPU\'s socket. The problem is what goes in its memory slots.' },
          { t: 'The 32 GB DDR4 RAM', ok: true, fb: 'AM5 boards take DDR5 only. DDR4 is cheaper right now, but the notch is in a different place and it physically will not go in.' },
          { t: 'The 750 W power supply', ok: false, fb: 'This build needs about 550 W or more, so 750 W is plenty.' }
        ]
      },
      {
        q: 'A build has an Intel Core Ultra 5 225F, a B860 motherboard, 16 GB DDR5, a 1 TB SSD and a 650 W power supply, but no graphics card. The monitor stays black. What is missing?',
        options: [
          { t: 'More RAM', ok: false, fb: '16 GB is enough to start the PC. Memory is not why the screen is black.' },
          { t: 'A graphics card', ok: true, fb: 'The F at the end of 225F means the chip has no built-in graphics. Without a graphics card, nothing can send a picture to the monitor.' },
          { t: 'A bigger power supply', ok: false, fb: 'This build uses well under 650 W. Power is not the issue here.' },
          { t: 'A motherboard with a different socket', ok: false, fb: 'The 225F is an LGA1851 processor and B860 is an LGA1851 board, so they match.' }
        ]
      },
      {
        q: 'A build pairs a Ryzen 7 7800X3D (about 120 W) and a Radeon RX 9070 XT (about 304 W) with a 550 W power supply. Which part should you change?',
        options: [
          { t: 'The power supply, to 750 W or more', ok: true, fb: '120 + 304 + 100 = 524 W. With 40% headroom that is about 734 W, so a 750 W unit is the right choice.' },
          { t: 'The CPU, to a cheaper model', ok: false, fb: 'A slightly lower-power CPU still leaves almost no headroom on 550 W. The power supply is the part that is too small.' },
          { t: 'The RAM', ok: false, fb: 'Memory uses very little power. It does not change the power supply size much.' },
          { t: 'Nothing, because 550 W is more than 524 W', ok: false, fb: 'Running a power supply that close to its limit leaves no room for power spikes. Always add headroom.' }
        ]
      }
    ]
  };

  M.pages.push({
    id: 'compat-4', section: 'compat', title: 'Practice: Find the Part That Doesn\'t Fit',
    activity: 'mcq:compat-practice',
    html: `
<p class="lead">Time to use the three checks from this section: socket, memory type, graphics output and power.</p>
<p>Each question is a situation a first-time builder really runs into. The first one matches the "Pick the Right Board" screen from the module's practice lesson. Read each parts list carefully, choose the part that causes the problem, and use the feedback to see why. If you get one wrong, try again until you find the right answer.</p>
<div class="callout callout-info"><span class="callout-title">Remember the quick checks</span>
<ul>
  <li>Socket: the CPU and motherboard must list the same socket.</li>
  <li>Memory: DDR4 and DDR5 never mix.</li>
  <li>Picture: you need a graphics card or a CPU with built-in graphics.</li>
  <li>Power: CPU + GPU + 100 W, then about 40% more.</li>
</ul></div>
<div data-activity="mcq:compat-practice"></div>
<p>Want to try this with a full build? Go back to <a href="#/budget-3">Plan My PC</a> and use the compatibility checker, or print the <a href="#/checklist">compatibility checklist</a> to use while you shop.</p>`
  });

  /* ======================= SECTION 4: WORKSPACE AND SAFETY ======================= */

  M.pages.push({
    id: 'safety-1', section: 'safety', title: 'Set Up Your Workspace',
    html: `
<p class="lead">A calm, organized space prevents most beginner mistakes before they happen.</p>

<h2>Where to build</h2>
<ul>
  <li><strong>A hard table, not the floor or a bed.</strong> Carpet and blankets build up static and hide dropped screws. A kitchen or desk table works well.</li>
  <li><strong>Good light.</strong> Labels on the motherboard are tiny. Work near a bright lamp or a window.</li>
  <li><strong>Room to spread out.</strong> You need space for the open case, the motherboard box and all the part boxes.</li>
  <li><strong>No drinks, pets or small children nearby.</strong> One spill or one curious cat can end a build.</li>
</ul>

<h2>Tools you need</h2>
<div class="grid grid-2">
  <div class="card"><h3>Must have</h3>
  <ul>
    <li>A Phillips #2 screwdriver (a magnetic tip helps)</li>
    <li>A small bowl or tray for screws</li>
    <li>The motherboard and case manuals, open to the diagrams</li>
  </ul></div>
  <div class="card"><h3>Nice to have</h3>
  <ul>
    <li>Zip ties or reusable Velcro ties for cables</li>
    <li>A flashlight or phone light</li>
    <li>Flush cutters or scissors for trimming zip ties</li>
    <li>An anti-static wrist strap</li>
  </ul></div>
</div>

<h2>Get organized first</h2>
<p>Unbox everything and check it against your order before you start. Keep each part in its bag until you need it. Lay the motherboard's empty box on the table: it makes a safe, flat surface for preparing the board in the next section.</p>
<p>Keep the small screw bags labeled. Cases and motherboards come with several screw types, and the manual tells you which goes where.</p>

<h2>Give yourself time</h2>
<p>Most first builds take two to four hours. Pick a time when you will not be rushed, and plan for a break. Rushing is when people bend pins, skip a cable or force something that should slide in easily.</p>

<div class="callout callout-tip"><span class="callout-title">Tip</span>
<p>Take a photo of each step with your phone. If something does not work later, the photos make it easy to see what you did.</p></div>`
  });

  M.pages.push({
    id: 'safety-2', section: 'safety', title: 'Static, Handling and Power Safety',
    html: `
<p class="lead">PC parts are tougher than they look, but three things can damage them: static, rough handling and working with the power on.</p>

<h2>Static electricity</h2>
<p>${T('esd', 'Static (ESD)')} is the small shock you feel after walking across carpet. You often cannot feel the smaller shocks that can still damage a chip.</p>
<ul>
  <li>Build on a hard floor, not carpet, and avoid fuzzy sweaters and wool socks.</li>
  <li>Before you touch any part, touch an unpainted metal part of the case to release built-up static. Do it again every few minutes.</li>
  <li>For extra protection, wear an anti-static wrist strap with its clip on bare metal of the case.</li>
  <li>Keep parts in their anti-static bags until you install them.</li>
</ul>

<h2>Handling parts</h2>
<ul>
  <li><strong>Hold parts by the edges.</strong> Do not touch the gold contacts on RAM and graphics cards, or the chips on circuit boards.</li>
  <li><strong>Never force anything.</strong> Every connector only fits one way. If it will not go in, check the shape and the direction instead of pushing harder.</li>
  <li><strong>Protect the CPU socket.</strong> On both ${T('am5', 'AM5')} and ${T('lga1851', 'LGA1851')} boards, hundreds of tiny pins sit in the motherboard socket. Leave the plastic cover on until the CPU goes in, and never touch the pins.</li>
</ul>

<h2>Power safety</h2>
<ul>
  <li>Before working inside a PC that has been connected, switch the power supply's rear switch off (O) and unplug the power cord.</li>
  <li>Press the case power button for a few seconds after unplugging to drain leftover power.</li>
  <li><strong>Never open the power supply itself.</strong> Parts inside can hold a dangerous charge even when unplugged. If it fails, replace it.</li>
</ul>

<div class="callout callout-warn"><span class="callout-title">If something goes wrong</span>
<p>If you smell burning or see sparks when you power on, switch the power supply off at the back right away and unplug it. Do not turn it on again until you find the cause.</p></div>`
  });

  M.mcq['safety-check'] = {
    title: 'Safe or not?',
    intro: 'Three real situations. Pick the safest choice for each one.',
    questions: [
      {
        q: 'It is winter. You plan to build on your bedroom carpet while wearing wool socks. What should you do?',
        options: [
          { t: 'Keep going, but work fast so static doesn\'t build up', ok: false, fb: 'Speed does not prevent static. Carpet and wool build up charge no matter how fast you work.' },
          { t: 'Move to a hard table, and touch bare metal on the case before handling parts', ok: true, fb: 'A hard surface reduces static, and touching the case releases any charge you have built up. A wrist strap adds more protection.' },
          { t: 'Wear wool gloves so your hands never touch the parts', ok: false, fb: 'Wool creates more static, and gloves make it hard to hold small parts safely.' }
        ]
      },
      {
        q: 'You take a RAM stick out of its package. How should you hold it?',
        options: [
          { t: 'By the gold contacts along the bottom', ok: false, fb: 'Skin oils and static on the gold contacts can cause a bad connection. Avoid touching them.' },
          { t: 'By the short edges, without touching the chips or contacts', ok: true, fb: 'Holding parts by their edges keeps your fingers off the chips and contacts.' },
          { t: 'Pinched across the black memory chips', ok: false, fb: 'Pressing on the chips can damage them, and it puts your fingers right on the sensitive parts.' }
        ]
      },
      {
        q: 'Your PC turned on, but you need to reseat a cable inside. It is shut down but still plugged in with the power supply switch on. What do you do first?',
        options: [
          { t: 'Reach in quickly, since the PC is shut down', ok: false, fb: 'A shut-down PC still has power flowing to the motherboard while it is plugged in and switched on.' },
          { t: 'Switch the power supply off, unplug it, then press the power button for a few seconds', ok: true, fb: 'That fully cuts power and drains what is left, so it is safe to work inside.' },
          { t: 'Open the power supply to check its cables', ok: false, fb: 'Never open a power supply. Its internal parts can hold a dangerous charge even when unplugged.' }
        ]
      }
    ]
  };

  M.pages.push({
    id: 'safety-3', section: 'safety', title: 'Check: Safe or Not?',
    activity: 'mcq:safety-check',
    html: `
<p class="lead">Before you start building, make sure the safety habits from this section are second nature.</p>
<p>Each question describes a situation that happens to real first-time builders. Choose the safest option and read the feedback. These habits protect both your parts and you, so it is worth getting all three right before moving on to assembly.</p>
<div data-activity="mcq:safety-check"></div>
<div class="callout callout-tip"><span class="callout-title">Before you move on</span>
<p>Clear your table, set out your screwdriver and screw tray, open the manuals, and touch the case before every part. Then you're ready for <a href="#/asm-1">Step 1: Prepare the Motherboard</a>.</p></div>`
  });

  /* ======================= SECTION 5: STEP-BY-STEP ASSEMBLY ======================= */

  M.pages.push({
    id: 'asm-1', section: 'assembly', title: 'Step 1: Prepare the Motherboard',
    html: `
<p class="lead">Install the CPU, SSD and RAM while the motherboard is still outside the case, where you have room to see and work.</p>

<figure><div class="figure-box">${FIG.motherboard}</div>
<figcaption>Find these spots on your own board using its manual: the CPU socket, the RAM slots (A2 and B2), and the M.2 slot.</figcaption></figure>

<h2>What to do</h2>
<ol>
  <li><strong>Set up the board.</strong> Place the motherboard on top of its empty box.</li>
  <li><strong>Install the ${T('cpu', 'CPU')}.</strong> Lift the socket's metal lever (and frame, on Intel boards). Find the small gold triangle on one corner of the CPU and the matching triangle on the socket. Line them up and lower the CPU straight down. It should drop in with no pressure. Close the lever; the plastic socket cover pops off.</li>
  <li><strong>Install the ${T('m2', 'M.2')} ${T('ssd', 'SSD')}.</strong> Remove the M.2 heatsink if your board has one and peel the plastic film off its thermal pad. Slide the SSD into the slot at a slight angle, press it flat, and lock it with the screw or latch. Put the heatsink back.</li>
  <li><strong>Install the ${T('ram', 'RAM')}.</strong> Open the slot clips. Line up the notch on the stick with the bump in the slot, then press firmly on both ends until the clips click shut. With two sticks, use A2 and B2.</li>
</ol>

<h2>Why it matters</h2>
<p>These parts are easiest to install when the board is flat on the table. Inside the case, the CPU cooler and case edges get in the way, and it is harder to see whether the RAM clicked in.</p>

<h2>What to check</h2>
<ul>
  <li>The CPU sits flat and level, and the lever closed without force.</li>
  <li>The plastic film is off the SSD heatsink pad.</li>
  <li>Both RAM clips are fully closed on every stick. A stick that is half in is a top cause of a black screen on first boot.</li>
</ul>

<div class="callout callout-warn"><span class="callout-title">Careful</span>
<p>If the CPU does not drop in easily, stop. Lift it out, check the triangle, and try again. Never press on a CPU to make it fit.</p></div>`
  });

  M.pages.push({
    id: 'asm-2', section: 'assembly', title: 'Step 2: Cooler and Motherboard into the Case',
    html: `
<p class="lead">Mount the cooler on the CPU, then move the prepared motherboard into the case.</p>

<h2>What to do: the cooler</h2>
<ol>
  <li><strong>Check the ${T('thermalpaste', 'thermal paste')}.</strong> Many coolers come with paste already applied (a gray square on the bottom). If yours does not, put a pea-sized dot in the middle of the CPU.</li>
  <li><strong>Mount the ${T('cooler', 'cooler')}.</strong> Follow the cooler's manual for your socket. Tighten the screws a few turns at a time in an X pattern so it presses down evenly.</li>
  <li><strong>Plug in the fan.</strong> Connect the cooler's fan cable to the header labeled CPU_FAN.</li>
</ol>
<p>With an ${T('aio', 'AIO liquid cooler')}, mount the radiator in the case first, then attach the pump block to the CPU after the motherboard is in.</p>

<h2>What to do: the case</h2>
<ol>
  <li><strong>Open the case.</strong> Remove both side panels and set any glass panel somewhere it can't fall.</li>
  <li><strong>Check the ${T('standoffs', 'standoffs')}.</strong> These small posts hold the board off the metal. Make sure they line up with your board's screw holes. Most cases come set up for ATX boards.</li>
  <li><strong>Fit the ${T('io', 'I/O shield')}.</strong> If your board's rear plate is not built in, snap it into the case's rectangular opening from the inside.</li>
  <li><strong>Lower the board in.</strong> Tilt the board, slide its ports into the rear opening, then lay it on the standoffs.</li>
  <li><strong>Screw it down.</strong> Use the screws from the case. Snug is enough; do not overtighten.</li>
</ol>

<figure><div class="figure-box">${FIG.caseLayout}</div>
<figcaption>Where everything sits in a mid-tower case. Front fans pull cool air in; the rear fan pushes warm air out.</figcaption></figure>

<h2>What to check</h2>
<ul>
  <li>The rear ports line up cleanly with the opening, and no metal tabs are bent into a port.</li>
  <li>Every screw hole has a standoff under it, and no extra standoff touches the back of the board.</li>
  <li>The cooler does not wiggle when you gently push it.</li>
</ul>`
  });

  M.pages.push({
    id: 'asm-3', section: 'assembly', title: 'Step 3: Power Supply and Cables',
    html: `
<p class="lead">Install the power supply and connect the cables that bring the motherboard and case to life.</p>

<h2>What to do: the power supply</h2>
<ol>
  <li><strong>Choose the direction.</strong> If the case has a vent with a dust filter underneath, mount the ${T('psu', 'power supply')} with its fan facing down. If not, face the fan up.</li>
  <li><strong>Screw it in.</strong> Slide it into the bottom compartment and fix it with four screws through the back of the case.</li>
  <li><strong>Plug in only what you need.</strong> With a modular power supply, attach just the cables your build uses.</li>
</ol>

<h2>What to do: the main cables</h2>
<ul>
  <li><strong>24-pin motherboard cable.</strong> The widest connector. Route it to the right edge of the board and press until the clip clicks.</li>
  <li><strong>8-pin ${T('eps', 'CPU power (EPS)')}.</strong> Route it behind the motherboard tray and up through the top-left opening to the corner of the board. Do this before the graphics card goes in, while you still have room. Some boards have a second 4- or 8-pin connector; connect it if your cable has one.</li>
</ul>
<div class="callout callout-warn"><span class="callout-title">Don't mix them up</span>
<p>The CPU cable and the graphics card cable can both be 8-pin. They are labeled "CPU" and "PCIe" on the cable. Use the right one in each place.</p></div>

<h2>What to do: the small cables</h2>
<p>The case's power button, reset button and lights connect to the ${T('frontpanel', 'front-panel header')}, a set of tiny pins along the bottom edge of the board.</p>
<figure><div class="figure-box">${FIG.frontPanel}</div>
<figcaption>A common front-panel layout. Your motherboard manual shows the exact pin positions.</figcaption></figure>
<ul>
  <li>Power and reset switch wires can go either way around. LED wires have a + and a − side.</li>
  <li>Connect the front USB 3 cable, the USB-C cable (if your case has one) and the HD audio cable to their labeled headers.</li>
  <li>Plug case fans into headers labeled SYS_FAN or CHA_FAN.</li>
</ul>

<h2>What to check</h2>
<p>Gently tug each connector. A cable that is fully seated stays put. A loose 24-pin or CPU cable is one of the most common reasons a new PC won't turn on.</p>`
  });

  M.pages.push({
    id: 'asm-4', section: 'assembly', title: 'Step 4: Graphics Card and Final Look',
    html: `
<p class="lead">The graphics card goes in last because it is the biggest part and covers many of the cables.</p>

<h2>What to do</h2>
<ol>
  <li><strong>Remove the slot covers.</strong> Unscrew the metal covers at the back of the case that line up with the top long ${T('pcie', 'PCIe')} x16 slot. Most cards need two or three.</li>
  <li><strong>Open the latch.</strong> Push down the small clip at the end of the PCIe slot.</li>
  <li><strong>Insert the card.</strong> Line the ${T('gpu', 'graphics card')} up with the slot, with its ports facing the back of the case. Press straight down until the latch clicks.</li>
  <li><strong>Screw in the bracket.</strong> Fix the card's metal bracket to the case with the screws you removed.</li>
  <li><strong>Connect power.</strong> Plug in the card's 8-pin PCIe cables or its ${T('gpupower', '16-pin 12V-2x6')} cable. Push the 16-pin connector in all the way until there is no gap, and do not bend the cable sharply near the plug.</li>
  <li><strong>Support heavy cards.</strong> If the card sags, use the support bracket that came with it or with the case.</li>
</ol>

<h2>Tidy the cables</h2>
<p>Route extra cable behind the motherboard tray and hold it with Velcro or zip ties. Tidy cables are easier to troubleshoot and keep air moving through the case.</p>

<h2>What to check before first power-on</h2>
<ul>
  <li>Tilt the case slightly and listen. A rattle means a loose screw that could short the board.</li>
  <li>Every fan blade spins freely and no cable touches it.</li>
  <li>The monitor cable will go into the graphics card's ports, not the motherboard's. Connecting to the board is a top cause of "no signal".</li>
</ul>

<div class="callout callout-tip"><span class="callout-title">Leave the side panel off for now</span>
<p>Keep the panel off for the first power-on so you can see the fans and any ${T('debugled', 'debug lights')}. Close the case once the PC starts correctly in <a href="#/start-1">First Startup</a>. Use the <a href="#/checklist">final build checklist</a> before you press the button.</p></div>`
  });

  M.order['assembly'] = {
    title: 'Put the build in order',
    intro: 'These ten steps are shuffled. Use the ↑ and ↓ buttons to arrange them in an order that works, then select <em>Check my order</em>. More than one order can be correct, as long as each step comes after the parts it depends on.',
    items: [
      { id: 'cpu', text: 'Install the CPU in the socket' },
      { id: 'm2', text: 'Install the M.2 SSD' },
      { id: 'ram', text: 'Install the RAM sticks' },
      { id: 'cooler', text: 'Mount the CPU cooler' },
      { id: 'board', text: 'Put the motherboard in the case' },
      { id: 'psu', text: 'Install the power supply' },
      { id: 'cables', text: 'Connect the 24-pin and CPU power cables' },
      { id: 'gpu', text: 'Install the graphics card' },
      { id: 'front', text: 'Connect the front-panel, USB and fan cables' },
      { id: 'close', text: 'Close the case and plug the monitor into the graphics card' }
    ],
    start: ['gpu', 'ram', 'close', 'board', 'cpu', 'cables', 'm2', 'front', 'cooler', 'psu'],
    rules: [
      { first: 'cpu', then: 'cooler', why: 'The cooler sits on top of the CPU, so the CPU has to go in first.' },
      { first: 'board', then: 'gpu', why: 'The graphics card plugs into the motherboard\'s PCIe slot, so the motherboard must be in the case first.' },
      { first: 'board', then: 'front', why: 'The front-panel, USB and fan cables plug into the motherboard, so it has to be in the case before you connect them.' },
      { first: 'psu', then: 'cables', why: 'The 24-pin and CPU power cables come from the power supply, so install it before connecting them.' },
      { first: 'board', then: 'cables', why: 'The 24-pin and CPU power cables plug into the motherboard, which needs to be in the case first.' },
      { first: 'cooler', then: 'close', why: 'Close the case last: the CPU cooler still needs to be mounted inside.' },
      { first: 'gpu', then: 'close', why: 'Close the case last: the graphics card goes inside, and the monitor plugs into it.' },
      { first: 'front', then: 'close', why: 'Close the case last: the front-panel, USB and fan cables still need to be connected.' },
      { first: 'cables', then: 'close', why: 'Close the case last: the power cables still need to be connected.' },
      { first: 'm2', then: 'close', why: 'Close the case last: the M.2 SSD still needs to be installed.' },
      { first: 'ram', then: 'close', why: 'Close the case last: the RAM still needs to be installed.' }
    ]
  };

  M.pages.push({
    id: 'asm-5', section: 'assembly', title: 'Practice: Put the Build in Order',
    activity: 'order:assembly',
    html: `
<p class="lead">Show that you know which steps depend on which.</p>
<p>Builders do not all follow exactly the same order. Some install the SSD before the RAM, others the other way around. What matters is that every step comes after the parts it needs. The CPU has to be in before the cooler covers it, the motherboard has to be in the case before cards and cables plug into it, and the case closes last.</p>
<p>Use the arrow buttons to move each step up or down. They work with a mouse, a touchscreen or the keyboard (Tab to a button, then press Enter or Space). When you check your order, the feedback explains any step that is out of place.</p>
<div data-activity="order:assembly"></div>
<p>Next, you will power the PC on for the first time and install Windows.</p>`
  });
})();
