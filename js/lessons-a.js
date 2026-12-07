/* ==========================================================
   Lessons A: Welcome, Know Your Components, Budget and Purpose
   ========================================================== */
(function () {
  const M = window.MODULE;

  /* ---------- Lettered diagram for the "label the parts" activity ---------- */
  const badge = (x, y, l) => `<g><circle cx="${x}" cy="${y}" r="16" fill="#f59e0b" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#1d1d1f">${l}</text></g>`;
  const labelFig = svgFig('lbl', '0 0 560 400',
    'Inside of a PC with seven parts marked A to G',
    'A side view of an open PC case. Letter A marks the cooler sitting on top of the processor. Letter B marks two tall thin sticks next to it. Letter C marks the large board that everything is mounted on. Letter D marks the long horizontal card in the lower middle of the board. Letter E marks the box in the covered area at the bottom of the case. Letter F marks a small flat stick on the board between the processor and the long card. Letter G marks the round fans at the front of the case.',
    `
    <rect x="20" y="20" width="520" height="360" rx="14" fill="#f8fafc" stroke="#1e3a5f" stroke-width="3"/>
    <rect x="70" y="40" width="300" height="230" rx="6" fill="#e8eefc" stroke="#64748b"/>
    <rect x="150" y="70" width="70" height="70" rx="6" fill="#9fb4d1"/>
    <g stroke="#64748b" stroke-width="3"><line x1="158" y1="84" x2="212" y2="84"/><line x1="158" y1="98" x2="212" y2="98"/><line x1="158" y1="112" x2="212" y2="112"/><line x1="158" y1="126" x2="212" y2="126"/></g>
    <rect x="240" y="66" width="10" height="84" rx="2" fill="#1d4ed8"/><rect x="258" y="66" width="10" height="84" rx="2" fill="#1d4ed8"/>
    <rect x="150" y="160" width="110" height="12" rx="3" fill="#1e3a5f"/>
    <rect x="80" y="196" width="250" height="44" rx="6" fill="#334155"/>
    <circle cx="150" cy="218" r="14" fill="#475569"/><circle cx="260" cy="218" r="14" fill="#475569"/>
    <rect x="40" y="300" width="480" height="64" rx="6" fill="#1e3a5f"/>
    <circle cx="470" cy="110" r="34" fill="none" stroke="#1d4ed8" stroke-width="4"/>
    <circle cx="470" cy="210" r="34" fill="none" stroke="#1d4ed8" stroke-width="4"/>
    ${badge(185, 56, 'A')}${badge(285, 56, 'B')}${badge(345, 255, 'C')}${badge(345, 205, 'D')}${badge(280, 332, 'E')}${badge(205, 188, 'F')}${badge(470, 160, 'G')}
    `);

  const fig = (svg, cap) => `<figure><div class="figure-box">${svg}</div><figcaption>${cap}</figcaption></figure>`;
  const src = (label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;

  /* ==========================================================
     WELCOME
     ========================================================== */
  M.pages.push({
    id: 'welcome-1', section: 'welcome', title: 'Building Your First PC', hideObjective: true, hideEyebrow: true, wide: true,
    html: () => `
      <p class="welcome-sub">A step-by-step guide for first-time builders</p>
      <img class="hero-photo" src="img/pc-build.jpg" width="2000" height="1500"
        alt="The inside of a finished gaming PC: a liquid CPU cooler with a lit pump, white memory sticks, a large graphics card, and glowing blue case fans.">
      <p class="welcome-meta">About 35 short screens · Free · No account needed · Progress saves in your browser</p>
      <div class="welcome-actions">
        <a class="btn btn-secondary" href="#/budget-3">Plan My PC</a>
        <a class="btn" href="#/welcome-2">Start</a>
      </div>
      ${M.resumeFrom ? `<p class="welcome-resume"><a href="#/${M.resumeFrom.id}">Welcome back! Resume where you left off: ${M.resumeFrom.title} →</a></p>` : ''}
      <div class="content">
      <h2>Who this module is for</h2>
      <p>This module is for people who have <strong>never built a computer before</strong>. Maybe you want a gaming PC, a computer for school, or a machine for editing videos, and you have heard that building one yourself can save money and lets you choose every part. You are comfortable using a computer, but words like ${T('socket', 'socket')}, ${T('ddr5', 'DDR5')} and ${T('psu', 'PSU')} are new to you. That is exactly where we start.</p>
      <h2>What makes building feel hard</h2>
      <p>Building a PC is less about skill and more about knowing <strong>what to do next</strong> and <strong>whether you did it right</strong>. First-time builders usually worry about three things: buying parts that don't work together, breaking something expensive while installing it, and pressing the power button only to see a black screen. One wrong part, such as a motherboard that doesn't fit the processor, can cost you a return trip, a restocking fee, or a weekend.</p>
      <p>This module handles those worries one at a time. Each section teaches a single task in short chunks, shows you a labeled picture, and then lets you practice with instant feedback before you move on.</p>
      <div class="grid grid-3">
        <div class="card"><h3>Learn</h3><p>Short lessons in plain English. Tap any <button type="button" class="term" data-term="cpu">highlighted term</button> to see its meaning.</p></div>
        <div class="card"><h3>Practice</h3><p>Activities after every lesson, with feedback that explains <em>why</em> an answer is right or wrong.</p></div>
        <div class="card"><h3>Build</h3><p>Use the Plan My PC tool and the printable checklists for your real build.</p></div>
      </div>
      <div class="callout callout-info"><span class="callout-title">Time needed</span><p>About 60 to 90 minutes in total. You can stop anytime: your progress is saved in this browser, and <a href="#/progress">My Progress</a> takes you back to where you left off.</p></div>
      </div>`
  });

  M.pages.push({
    id: 'welcome-2', section: 'welcome', title: 'What Do You Want to Learn?', hideObjective: true, hideEyebrow: true,
    html: `
      <div data-activity="sectiongrid"></div>
      <h2>What you will be able to do</h2>
      <p>The sections follow the real order of a build: learn the parts, plan and budget, check compatibility, get ready, assemble, start up, and fix problems. By the end of this module, you will be able to:</p>
      <ol>
        <li><strong>Identify</strong> the main parts of a PC and explain what each one does.</li>
        <li><strong>Set a budget</strong> for your purpose and decide whether building or buying a ${T('prebuilt', 'prebuilt')} is the better value right now.</li>
        <li><strong>Check</strong> that a list of parts will work together and spot the part that doesn't fit.</li>
        <li><strong>Prepare</strong> a safe workspace and handle parts without damaging them.</li>
        <li><strong>Assemble</strong> a desktop PC in a correct, working order.</li>
        <li><strong>Start</strong> the PC for the first time, check the ${T('bios', 'BIOS')}, and install Windows.</li>
        <li><strong>Troubleshoot</strong> the four most common first-boot problems.</li>
      </ol>
      <p>Each section starts by reminding you which of these goals it covers, and ends with practice. The final review quiz checks all seven.</p>
      <h2>Getting around</h2>
      <ul>
        <li>The <strong>progress bar</strong> under the header shows where you are in the current section, for example "Step 2 of 5".</li>
        <li><strong>Glossary</strong> lists every key term. Inside lessons, tap a highlighted word to see a short definition. Close it with the × button, the Escape key, or by clicking anywhere outside the box.</li>
        <li><strong>My Progress</strong> shows which sections you have finished, based on the screens you opened and the activities you completed.</li>
      </ul>
      <h2>About the prices in this module</h2>
      <p>PC part prices changed a lot in 2026. Demand from AI data centers has pushed up the cost of memory and storage, so a kit of 32 GB of RAM that cost under $100 a couple of years ago sold for about $440 in early December 2026. All prices here are <strong>example US prices from early December 2026</strong>, with sources listed on the <a href="#/references">References</a> page. Always check current prices before you buy.</p>
      <div class="callout callout-tip"><span class="callout-title">Accessibility</span><p>Every screen works with a keyboard (Tab, Shift+Tab, Enter and Space), every diagram and photo has a text description for screen readers, and colors meet WCAG contrast guidelines. See <a href="#/about">About &amp; accessibility</a> for details.</p></div>`
  });

  /* ==========================================================
     SECTION 1: KNOW YOUR COMPONENTS
     ========================================================== */
  M.pages.push({
    id: 'comp-1', section: 'components', title: 'The Processor and the Motherboard',
    html: `
      <p class="lead">Every desktop PC is built from the same eight main parts. We start with the two that decide what everything else must match: the processor and the motherboard.</p>
      ${fig(FIG.motherboard, 'A motherboard from above. The CPU socket is near the top, with the memory slots beside it and the long graphics card slot below.')}
      <div class="grid grid-2">
        <div class="card">${FIG.icon('cpu')}<h3>The processor (CPU)</h3>
          <p><strong>What it is:</strong> the ${T('cpu', 'CPU')} is the "brain" of the computer. It runs your programs, your games' logic, and Windows itself.</p>
          <p><strong>Why it matters:</strong> a faster CPU makes everything feel snappier and keeps the graphics card fed in games. Video editing loves extra cores.</p>
          <p><strong>What to check:</strong> its ${T('socket', 'socket')} type, such as ${T('am5', 'AM5')} for AMD Ryzen or ${T('lga1851', 'LGA1851')} for Intel Core Ultra. You also check whether it has ${T('igpu', 'built-in graphics')}.</p></div>
        <div class="card">${FIG.icon('board')}<h3>The motherboard</h3>
          <p><strong>What it is:</strong> the ${T('motherboard', 'motherboard')} is the large board everything connects to: the CPU, memory, storage, graphics card and power.</p>
          <p><strong>Why it matters:</strong> it decides which CPU, which memory type and how many drives you can use. It also provides your USB ports, audio and often Wi-Fi.</p>
          <p><strong>What to check:</strong> the socket must match your CPU, and its ${T('chipset', 'chipset')} name (B650, B860 and so on) and size (${T('formfactor', 'form factor')}) must suit your plans and your case.</p></div>
      </div>
      <h2>How the two work together</h2>
      <p>Think of the socket like a plug shape. An AMD Ryzen 9000 chip only fits an AM5 board, and an Intel Core Ultra 200 chip only fits an LGA1851 board. Pick your CPU first, then shop only for motherboards with the matching socket. Section 4 shows you exactly how to check this.</p>
      <div class="callout callout-info"><span class="callout-title">Brand-neutral tip</span><p>Both AMD and Intel make excellent processors. Pick based on price and performance for your purpose, not the brand name.</p></div>`
  });

  M.pages.push({
    id: 'comp-2', section: 'components', title: 'Memory and Storage',
    html: `
      <p class="lead">Memory and storage are both "where data lives," but they do very different jobs. Beginners mix them up all the time, so here is the difference.</p>
      <div class="grid grid-2">
        <div class="card">${FIG.icon('ram')}<h3>Memory (RAM)</h3>
          <p><strong>What it is:</strong> ${T('ram', 'RAM')} is the computer's short-term working space. It holds whatever you are using right now: open tabs, the game you are playing, the video you are editing. It empties every time the PC shuts down.</p>
          <p><strong>Why it matters:</strong> too little RAM makes a PC stutter when you multitask. In 2026, 16 GB is enough for most games and schoolwork, and 32 GB is better for heavy multitasking and editing.</p>
          <p><strong>What to check:</strong> new boards use ${T('ddr5', 'DDR5')}. Older ones use ${T('ddr4', 'DDR4')}. The two are not interchangeable. Buy two matching sticks so they run in ${T('dualchannel', 'dual channel')}.</p></div>
        <div class="card">${FIG.icon('ssd')}<h3>Storage (SSD)</h3>
          <p><strong>What it is:</strong> an ${T('ssd', 'SSD')} is long-term storage. Windows, your games and your files stay on it even when the power is off.</p>
          <p><strong>Why it matters:</strong> a fast SSD makes the PC start in seconds and games load quickly. Modern games often take 100 GB or more each.</p>
          <p><strong>What to check:</strong> most builds use an ${T('nvme', 'NVMe')} SSD, a small stick that screws into the motherboard's ${T('m2', 'M.2')} slot with no cables. 1 TB is a comfortable starting size. Older ${T('sata', 'SATA')} drives are slower but still fine for extra space.</p></div>
      </div>
      <h2>An easy way to remember it</h2>
      <p>RAM is your desk: the bigger it is, the more you can spread out and work on at once, but it gets cleared off every night. The SSD is your filing cabinet: everything is stored there for the long term, and you pull things onto the desk when you need them.</p>
      <div class="callout callout-warn"><span class="callout-title">2026 price note</span><p>Memory and SSD prices roughly tripled during 2026 because AI data centers are buying most of the supply. In early December 2026, 16 GB of DDR5 cost about $240 to $260, and a 1 TB SSD about $150 (${src('Shattered.io, Dec 3, 2026', 'https://shattered.io/16gb-vs-32gb-ram-ddr5-6000-239-vs-439-ddr4-104-vs-189-dec-3/')}; ${src('Tom\'s Hardware, Nov 20, 2026', 'https://www.tomshardware.com/best-picks/best-pc-builds-gaming')}). That changes how you budget, which Section 3 covers.</p></div>`
  });

  M.pages.push({
    id: 'comp-3', section: 'components', title: 'The Graphics Card and the Power Supply',
    html: `
      <p class="lead">The graphics card is usually the most expensive part of a gaming PC. The power supply is the part people most often cheap out on, and shouldn't.</p>
      <div class="grid grid-2">
        <div class="card">${FIG.icon('gpu')}<h3>The graphics card (GPU)</h3>
          <p><strong>What it is:</strong> the ${T('gpu', 'GPU')} draws every image you see and sends it to your monitor. It has its own memory, called ${T('vram', 'VRAM')}.</p>
          <p><strong>Why it matters:</strong> for gaming, the GPU decides your frame rate and how high you can turn up the settings. For school or office work you may not need one at all if your CPU has ${T('igpu', 'integrated graphics')}.</p>
          <p><strong>What to check:</strong> it plugs into the long ${T('pcie', 'PCIe')} x16 slot. Check its length against your case, how much power it needs, and which power connector it uses. Cards with 12 to 16 GB of VRAM age better than 8 GB cards.</p></div>
        <div class="card">${FIG.icon('psu')}<h3>The power supply (PSU)</h3>
          <p><strong>What it is:</strong> the ${T('psu', 'PSU')} turns power from the wall outlet into the steady, low-voltage power every part needs.</p>
          <p><strong>Why it matters:</strong> a weak or poor-quality power supply can cause random crashes, and in the worst case damage other parts. A good one quietly lasts through several builds.</p>
          <p><strong>What to check:</strong> its ${T('wattage', 'wattage')} must comfortably cover your CPU and GPU, it needs the right cables for your graphics card, and an ${T('plus80', '80 Plus')} Bronze or Gold rating from a known brand is a safe choice.</p></div>
      </div>
      <h2>Why these two are linked</h2>
      <p>The graphics card is usually the hungriest part. A mid-range card such as an RTX 5060 Ti uses around 180 watts, while a high-end card such as a Radeon RX 9070 XT uses around 300 watts. So whenever you pick a bigger graphics card, re-check the power supply. You will learn a simple formula for this in Section 4.</p>
      <div class="callout callout-tip"><span class="callout-title">Good to know</span><p>The power supply's watt rating is the most it <em>can</em> deliver, not what it always uses. A 750 W supply in a PC that needs 400 W simply runs cooler and quieter.</p></div>`
  });

  M.pages.push({
    id: 'comp-4', section: 'components', title: 'The Case and Cooling',
    html: `
      <p class="lead">The last two parts protect everything else: the case holds the parts and moves air through them, and the cooler keeps the processor from overheating.</p>
      ${fig(FIG.caseLayout, 'Where each part goes in a mid-tower case, and how air flows in at the front and out at the back.')}
      <div class="grid grid-2">
        <div class="card">${FIG.icon('case')}<h3>The case</h3>
          <p><strong>What it is:</strong> the metal and glass box that holds and protects every part. It also has the power button, front USB ports and room for fans.</p>
          <p><strong>Why it matters:</strong> good airflow keeps parts cool and quiet. A cramped case makes building harder and can trap heat.</p>
          <p><strong>What to check:</strong> it must support your motherboard size, such as ${T('atx', 'ATX')} or Micro-ATX, and have room for your graphics card's length and your cooler's height. A mesh front panel with two or three fans included is a great first choice.</p></div>
        <div class="card">${FIG.icon('cooler')}<h3>The CPU cooler</h3>
          <p><strong>What it is:</strong> a ${T('cooler', 'CPU cooler')} pulls heat away from the processor. Most are a metal heatsink with a fan (air coolers). Some use liquid in a sealed loop (${T('aio', 'AIO')} coolers).</p>
          <p><strong>Why it matters:</strong> a CPU that runs too hot slows itself down to stay safe, which costs performance.</p>
          <p><strong>What to check:</strong> some CPUs include a basic cooler in the box, but many don't. A $25 to $40 tower air cooler is enough for most builds. The cooler must support your socket, and a thin layer of ${T('thermalpaste', 'thermal paste')} goes between it and the CPU.</p></div>
      </div>
      <h2>The eight parts, all together</h2>
      <p>You now know all eight: <strong>CPU, motherboard, RAM, storage, graphics card, power supply, case and cooler</strong>. Every desktop PC has these, whether it costs $700 or $7,000. The next two screens let you practice recognizing them.</p>`
  });

  M.match.label = {
    title: 'Label the parts on the picture',
    intro: 'Look at the diagram above. For each letter, choose the part it points to.',
    choices: ['CPU cooler', 'RAM', 'Motherboard', 'Graphics card', 'Power supply', 'NVMe SSD', 'Case fans'],
    items: [
      { job: 'Part A', answer: 'CPU cooler', why: 'The cooler sits right on top of the processor, which is hidden underneath it.', hint: 'It has metal fins and sits on top of the processor.' },
      { job: 'Part B', answer: 'RAM', why: 'Memory sticks stand upright in slots right beside the CPU.', hint: 'Tall, thin sticks next to the processor.' },
      { job: 'Part C', answer: 'Motherboard', why: 'The motherboard is the large board every other part plugs into.', hint: 'Everything else is mounted on this.' },
      { job: 'Part D', answer: 'Graphics card', why: 'The graphics card is the long card lying sideways in the PCIe slot.', hint: 'Long card with fans, plugged in sideways.' },
      { job: 'Part E', answer: 'Power supply', why: 'The power supply usually sits in a covered area at the bottom of the case.', hint: 'The box at the bottom that every power cable comes from.' },
      { job: 'Part F', answer: 'NVMe SSD', why: 'An NVMe SSD is a small flat stick screwed into the M.2 slot on the motherboard.', hint: 'A small flat stick lying on the board. It holds your files.' },
      { job: 'Part G', answer: 'Case fans', why: 'The case fans at the front pull cool air in.', hint: 'Round parts at the front that move air.' }
    ]
  };
  M.pages.push({
    id: 'comp-5', section: 'components', title: 'Practice: Label the Parts', activity: 'match:label',
    html: `
      <p class="lead">Here is the inside of a PC with seven parts marked by letters. Match each letter to the right part. You get feedback on every answer.</p>
      ${fig(labelFig, 'Seven parts of a PC, marked A to G. Choose a name for each letter below.')}
      <div data-activity="match:label"></div>`
  });

  M.match.components = {
    title: 'Match each job to the part that does it',
    intro: 'Choose the part that does each job.',
    choices: ['CPU', 'Motherboard', 'RAM', 'SSD', 'Graphics card', 'Power supply', 'Case', 'CPU cooler'],
    items: [
      { job: 'Runs your programs and does most of the general work, like a brain.', answer: 'CPU', why: 'The CPU runs your programs.', hint: 'It sits in the socket.' },
      { job: 'Connects every other part together.', answer: 'Motherboard', why: 'Everything plugs into the motherboard.', hint: 'The biggest circuit board.' },
      { job: 'Holds what you are working on right now, and clears when the PC turns off.', answer: 'RAM', why: 'RAM is short-term working memory.', hint: 'Think "desk", not "filing cabinet".' },
      { job: 'Keeps Windows, games and files saved even when the power is off.', answer: 'SSD', why: 'The SSD is long-term storage.', hint: 'Think "filing cabinet".' },
      { job: 'Draws the images and sends them to the monitor.', answer: 'Graphics card', why: 'The graphics card creates what you see.', hint: 'The most important part for gaming.' },
      { job: 'Turns wall power into power every part can use.', answer: 'Power supply', why: 'The power supply feeds every part.', hint: 'Its rating is in watts.' },
      { job: 'Holds and protects the parts, and moves air through them.', answer: 'Case', why: 'The case protects the parts and guides airflow.', hint: 'The outside box.' },
      { job: 'Keeps the processor from overheating.', answer: 'CPU cooler', why: 'The cooler pulls heat off the CPU.', hint: 'It sits on top of the CPU.' }
    ]
  };
  M.pages.push({
    id: 'comp-6', section: 'components', title: 'Check: What Does Each Part Do?', activity: 'match:components',
    html: `
      <p class="lead">Now match each part to its job. If you're unsure, the hint tells you where to look. You can open the <a href="#/glossary">Glossary</a> anytime.</p>
      <div data-activity="match:components"></div>`
  });

  /* ==========================================================
     SECTION 2: BUDGET AND PURPOSE
     ========================================================== */
  M.pages.push({
    id: 'budget-1', section: 'budget', title: 'Start With Your Purpose',
    html: `
      <p class="lead">Before you look at a single price, decide what the PC is for. Your purpose tells you which part deserves most of your money.</p>
      <div class="grid grid-3">
        <div class="card"><h3>Gaming</h3><p><strong>Spend most on:</strong> the graphics card, often 30 to 40 percent of the budget.</p><p><strong>Also matters:</strong> a solid 6- or 8-core CPU, 16 to 32 GB of RAM, a 1 TB SSD.</p><p><strong>Skip:</strong> expensive motherboards and fancy lighting.</p></div>
        <div class="card"><h3>School and everyday</h3><p><strong>Spend most on:</strong> nothing fancy. A CPU with ${T('igpu', 'built-in graphics')} can skip the graphics card entirely.</p><p><strong>Also matters:</strong> 16 GB of RAM, a fast SSD, a quiet case.</p><p><strong>Skip:</strong> a big power supply or high-end cooler.</p></div>
        <div class="card"><h3>Video and creative work</h3><p><strong>Spend most on:</strong> CPU cores and 32 GB of RAM, then a graphics card with plenty of ${T('vram', 'VRAM')}.</p><p><strong>Also matters:</strong> 2 TB or more of storage for big project files.</p><p><strong>Skip:</strong> overclocking features you won't use.</p></div>
      </div>
      <h2>Match your monitor</h2>
      <p>For gaming, your monitor decides how powerful the graphics card needs to be. A <strong>1080p</strong> monitor (1920 × 1080) is the easiest to drive, <strong>1440p</strong> needs a mid-range card, and <strong>4K</strong> needs a high-end card. Buying a card far more powerful than your monitor can show is wasted money, and so is pairing a top graphics card with a weak CPU, which creates a ${T('bottleneck', 'bottleneck')}.</p>
      <h2>Don't forget the extras</h2>
      <p>The parts list is only part of the cost. Set aside money for:</p>
      <ul>
        <li><strong>A Windows license</strong>, unless you choose a free Linux operating system.</li>
        <li><strong>A monitor, keyboard and mouse</strong>, if you don't already have them.</li>
        <li><strong>Wi-Fi</strong>: check that your motherboard has it, or budget for an adapter.</li>
        <li><strong>Sales tax and shipping</strong>, which can add 5 to 10 percent.</li>
      </ul>
      <div class="callout callout-tip"><span class="callout-title">Rule of thumb</span><p>Write down your purpose and your top budget before shopping. When a part tempts you to spend more, ask: "Does this help my purpose?" If not, put the money toward the part that does.</p></div>`
  });

  M.mcq['budget-pick'] = {
    title: 'Pick the best plan for each person',
    intro: 'Each person has a different purpose. Choose the plan that fits best.',
    questions: [
      { q: 'Jaylen plays competitive games on a 1080p monitor and has about $1,500 for the tower. Which plan fits best?', options: [
        { t: 'Spend about a third on a mid-range graphics card, and get 16 GB of RAM and a 1 TB SSD.', ok: true, fb: 'For gaming the graphics card is the priority. A mid-range card is a great match for 1080p, and 16 GB of RAM keeps the budget realistic at 2026 memory prices.' },
        { t: 'Skip the graphics card and buy the most expensive CPU.', ok: false, fb: 'Built-in graphics are too weak for most modern games. Gamers should put the most money into the graphics card.' },
        { t: 'Buy a high-end 4K graphics card and the cheapest power supply available.', ok: false, fb: 'A 4K card is wasted on a 1080p monitor, and a cheap, unnamed power supply is risky with a power-hungry card.' } ] },
      { q: 'Maria needs a PC for schoolwork, web browsing and streaming video. Which plan fits best?', options: [
        { t: 'A CPU with built-in graphics, 16 GB of RAM, a 1 TB SSD, and no separate graphics card.', ok: true, fb: 'Built-in graphics handle schoolwork and video easily, which saves hundreds of dollars.' },
        { t: 'A Radeon RX 9070 XT graphics card and 32 GB of RAM.', ok: false, fb: 'That is a high-end gaming setup. It costs well over $1,400 for those two parts alone and adds nothing for schoolwork.' },
        { t: 'An Intel "F" processor with no graphics card.', ok: false, fb: 'Intel processors ending in F have no built-in graphics. Without a graphics card, Maria\'s monitor would stay black.' } ] },
      { q: 'Dev edits 4K videos for a YouTube channel. Which upgrade should come first?', options: [
        { t: 'Moving from 16 GB to 32 GB of RAM.', ok: true, fb: 'Video editing uses a lot of memory. 32 GB is the biggest single improvement for editing, even though it costs more in 2026.' },
        { t: 'A case with more RGB lighting.', ok: false, fb: 'Lighting looks nice, but it does nothing for editing speed.' },
        { t: 'A smaller 512 GB SSD to save money.', ok: false, fb: '4K video files are huge. Creators usually need more storage, not less.' } ] }
    ]
  };

  M.pages.push({
    id: 'budget-2', section: 'budget', title: 'Example Budgets for December 2026', activity: 'mcq:budget-pick',
    html: `
      <p class="lead">Here are three real gaming parts lists at three budgets, based on Tom's Hardware's build guide (updated November 20, 2026), with the price of RAM added in.</p>
      <div class="table-wrap"><table>
        <caption>Three example gaming builds (US prices, late November to early December 2026)</caption>
        <thead><tr><th>Part</th><th>Budget 1080p (about $1,230)</th><th>Strong 1080p / 1440p (about $1,520)</th><th>High settings 1440p (about $2,200)</th></tr></thead>
        <tbody>
          <tr><td>CPU</td><td>Intel Core Ultra 5 250K Plus, $219</td><td>AMD Ryzen 5 7600X3D, $242</td><td>AMD Ryzen 7 7800X3D, $348</td></tr>
          <tr><td>Motherboard</td><td>B860, $139</td><td>B650E, $139</td><td>B850, $209</td></tr>
          <tr><td>Graphics card</td><td>Radeon RX 7600 8 GB, $389</td><td>RTX 5060 Ti 8 GB, $529</td><td>RTX 5060 Ti 16 GB, $799</td></tr>
          <tr><td>RAM</td><td>16 GB DDR5-6000, $262</td><td>16 GB DDR5-6000, $251</td><td>32 GB DDR5-6000, $475</td></tr>
          <tr><td>SSD</td><td>512 GB NVMe, $80</td><td>1 TB NVMe, $149</td><td>1 TB NVMe, $150</td></tr>
          <tr><td>Power supply</td><td>650 W, $60</td><td>750 W Gold, $60</td><td>750 W Gold, $70</td></tr>
          <tr><td>Case</td><td>Mid-tower, $60</td><td>Mid-tower, $69</td><td>Mid-tower, $69</td></tr>
          <tr><td>CPU cooler</td><td>Air cooler, $24</td><td>360 mm liquid, $80</td><td>360 mm liquid, $80</td></tr>
        </tbody>
        <tfoot><tr><td>Total</td><td>$1,233</td><td>$1,519</td><td>$2,200</td></tr></tfoot>
      </table></div>
      <p style="font-size:.92rem">Sources: ${src('Tom\'s Hardware, Best PC builds for gaming (Nov 20, 2026)', 'https://www.tomshardware.com/best-picks/best-pc-builds-gaming')}. Prices change weekly; Windows, monitor and accessories not included.</p>
      <h2>Where the money goes</h2>
      <p>This is how the $1,519 build splits its budget. Notice how much RAM and storage take: in earlier years, memory was closer to 5 percent of a build.</p>
      <div class="split" role="img" aria-label="Budget split of the $1,519 build: graphics card 35 percent, RAM 17 percent, CPU 16 percent, SSD 10 percent, motherboard 9 percent, cooler 5 percent, case 5 percent, power supply 4 percent.">
        ${[['Graphics card', 35], ['RAM', 17], ['CPU', 16], ['SSD', 10], ['Motherboard', 9], ['CPU cooler', 5], ['Case', 5], ['Power supply', 4]].map(([n, p]) => `<div class="split-row"><span>${n}</span><span class="split-track"><span class="split-fill" style="display:block;width:${p * 2.5}%"></span></span><span class="pct">${p}%</span></div>`).join('')}
      </div>
      <h2>What about $1,000 or less?</h2>
      <p>At late-2026 prices, it is very hard to build a new gaming PC with a graphics card for $1,000. The cheapest list above is already over $1,200. Under about $1,000, a ${T('prebuilt', 'prebuilt')} PC or a build that reuses parts you already own is usually the better deal. For school and everyday use, a build without a graphics card still fits, as you will see in Plan My PC.</p>
      <div data-activity="mcq:budget-pick"></div>`
  });

  M.pages.push({
    id: 'budget-3', section: 'budget', title: 'Plan My PC', activity: 'planner', wide: true,
    html: `
      <p class="lead">Time to plan a build. This tool works like a simplified version of PCPartPicker: it adds up your parts, estimates power use, and checks that everything fits together.</p>
      <div data-activity="planner"></div>
      <div class="callout callout-info"><span class="callout-title">Try this</span><ul>
        <li>Run the check with the starting parts. Can you find and fix the mismatch?</li>
        <li>Switch the budget to $1,000 and try to keep a graphics card. What does the tool tell you?</li>
        <li>Pick the Radeon RX 9070 XT with the 650 W power supply and check again.</li>
      </ul></div>`
  });

  M.pages.push({
    id: 'budget-4', section: 'budget', title: 'How to Find Deals',
    html: `
      <p class="lead">With prices this high, a few smart habits can save you hundreds of dollars. None of them require special knowledge, just a little patience.</p>
      <h2>1. Track prices instead of guessing</h2>
      <p>Put your parts list on <a href="https://pcpartpicker.com/" target="_blank" rel="noopener">PCPartPicker</a>. It shows the price at several stores, checks basic compatibility, and keeps a price history for each part so you can see whether today's "sale" is really a sale. You can set a price alert and get an email when a part drops. For Amazon listings, a price tracker such as Keepa or camelcamelcamel does the same thing.</p>
      <h2>2. Look for bundles</h2>
      <p>Because memory is so expensive, stores now bundle it with other parts. In August 2026, Micro Center sold an Intel Core Ultra 5 250K Plus, a B860 motherboard and 32 GB of DDR5 together for $549, about $270 less than buying them separately (${src('Wccftech, Aug 14, 2026', 'https://wccftech.com/micro-center-bundles-core-ultra-5-250k-plus-with-a-motherboard-and-32-gb-ram-so-you-can-save-270/')}). Bundles like this are often in-store only, so check whether there is a store near you. Prebuilt makers also run promotions, such as free RAM upgrades.</p>
      <h2>3. Time your purchase</h2>
      <p>The biggest sales happen around Black Friday and Cyber Monday, the holidays, back-to-school season and mid-year sales such as Prime Day. If you are not in a hurry, buy parts as they go on sale. The power supply, case and cooler hold their value well, so they are safe to buy early.</p>
      <h2>4. Reuse and buy carefully</h2>
      <ul>
        <li><strong>Reuse</strong> what you already own. A case, power supply (if it is a known brand and under about seven years old), SSD or monitor from an old PC can save hundreds.</li>
        <li><strong>Open-box and manufacturer-refurbished</strong> parts from real stores usually keep a warranty and a return window.</li>
        <li><strong>Used parts</strong> from marketplaces can be cheap, but meet in person, test before paying, and avoid used power supplies.</li>
        <li><strong>An older platform</strong>, such as ${T('am4', 'AM4')} with DDR4 memory, can cut costs. 32 GB of DDR4 cost about $189 in December 2026, compared with about $440 for DDR5.</li>
      </ul>
      <div class="callout callout-warn"><span class="callout-title">Avoid scams</span><p>Be suspicious of prices far below every other store, unknown third-party sellers with few reviews, and anyone asking for payment by gift card or wire transfer. If a deal looks too good to be true, it probably is. Check the seller's return policy before you buy.</p></div>`
  });

  M.pages.push({
    id: 'budget-5', section: 'budget', title: 'Build or Buy a Prebuilt?', activity: 'decide',
    html: `
      <p class="lead">For years the answer was simple: building was cheaper. In late 2026, that is no longer always true, and a smart buyer checks both.</p>
      <h2>Why the math changed</h2>
      <p>Companies that sell ${T('prebuilt', 'prebuilt')} PCs, such as CyberPowerPC, Skytech, Dell and HP, buy memory and SSDs in huge quantities on long-term contracts. When retail prices for RAM and storage roughly tripled in 2026, prebuilt makers were partly protected, but people building at home paid full price. Industry analysts at TrendForce expect memory prices to keep rising into 2027 and only start falling in 2028 (${src('Notebookcheck, Dec 6, 2026', 'https://www.notebookcheck.net/DDR5-RAM-stays-near-440-as-TrendForce-sees-2028-drop.1470130.0.html')}).</p>
      <div class="table-wrap"><table>
        <caption>Building vs. buying in December 2026</caption>
        <thead><tr><th>Budget for the tower</th><th>Usually cheaper</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Around $1,000</td><td>Prebuilt</td><td>RAM and the SSD are a big share of the cost, and prebuilt makers pay less for them. In December 2026, one prebuilt with a newer graphics card than our $1,233 example list sold for $939 on sale.</td></tr>
          <tr><td>Around $1,500</td><td>Prebuilt</td><td>The gap is widest here. A prebuilt with an RTX 5060 Ti 16 GB sold for $1,500, while our parts list with the same graphics card came to about $2,200 (with a faster CPU and 32 GB of RAM).</td></tr>
          <tr><td>$2,500 and up</td><td>Often building</td><td>The graphics card becomes most of the cost, and building wins again if you can find a fair price on RAM.</td></tr>
        </tbody>
      </table></div>
      <p style="font-size:.92rem">Sources: ${src('PC Build Helper (updated Nov 29, 2026)', 'https://www.pcbuildhelper.com/article/is-a-prebuilt-cheaper-than-building-2026')}; ${src('Shattered.io (Dec 7, 2026)', 'https://shattered.io/is-it-cheaper-to-build-a-pc-vs-prebuilt-rtx-5080-2093-dec-7/')}.</p>
      <h2>Building still wins when…</h2>
      <ul>
        <li>you can <strong>reuse</strong> a case, power supply, SSD or RAM;</li>
        <li>you want a specific quality part (like a good power supply) or an easy upgrade path;</li>
        <li>you are spending at the high end, where the graphics card dominates the price.</li>
      </ul>
      <h2>If you buy a prebuilt, check these</h2>
      <p>Prebuilts sometimes hide cost-cutting. Use what you learned in Section 2 to read the spec sheet:</p>
      <ul>
        <li><strong>Two RAM sticks, not one.</strong> A single stick loses ${T('dualchannel', 'dual-channel')} speed.</li>
        <li><strong>A named power supply</strong> with a wattage and 80 Plus rating, not just "500 W PSU."</li>
        <li><strong>A named NVMe SSD</strong>, ideally 1 TB or more.</li>
        <li><strong>Standard parts</strong> (a regular ATX or Micro-ATX motherboard) so you can upgrade later, plus the warranty length and what it covers.</li>
      </ul>
      <p>Even if you buy a prebuilt, nothing in this module is wasted. Upgrading, cleaning and troubleshooting your PC all use the same skills.</p>
      <div data-activity="decide"></div>`
  });
})();
