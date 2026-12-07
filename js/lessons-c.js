/* ==========================================================
   Lessons, part C: First Startup and OS Install,
   Troubleshooting and Final Checklist, Final Review,
   the final quiz, the About and References pages,
   and the Windows setup practice simulation.
   ========================================================== */
(function () {
  'use strict';
  const M = window.MODULE;

  /* ---------- New glossary terms used in this part ---------- */
  Object.assign(M.glossary, {
    mediatool: { term: 'Media Creation Tool', def: 'Microsoft\'s free program that downloads Windows 11 and turns a USB flash drive into a Windows installer. You run it on another working PC.' },
    bootmenu: { term: 'Boot menu', def: 'A one-time menu that lets you choose which drive the PC starts from, such as the USB installer. The key is often F8, F11 or F12; your motherboard manual lists it.' },
    driver: { term: 'Driver', def: 'Software that tells Windows how to use a piece of hardware, such as the graphics card or the motherboard\'s network chip.' },
    flashback: { term: 'BIOS Flashback', def: 'A button on many motherboards that updates the BIOS from a USB drive, even with no CPU or RAM installed. Useful when a new CPU needs a newer BIOS.' },
    activation: { term: 'Activation', def: 'Linking your copy of Windows to a valid license. Unactivated Windows still runs, but shows a watermark and locks some personalization settings.' }
  });

  /* ==========================================================
     Section 6: First Startup and OS Install
     ========================================================== */

  M.pages.push({
    id: 'start-1', section: 'startup', title: 'First Power-On and the BIOS',
    html: `
      <p class="lead">The first time you press the power button is exciting, and a little nerve-racking. A short check beforehand and a quick look in the BIOS make it go smoothly.</p>

      <h2>Before you press power</h2>
      <p>Leave the side panel off so you can see the fans and lights. Then run through the <a href="#/checklist">final build checklist</a> one more time. The items people miss most often are the 8-pin CPU power cable in the top-left corner of the ${T('motherboard', 'motherboard')} and RAM that isn't fully clicked in.</p>
      <ol>
        <li>Plug the monitor into the <strong>graphics card</strong>, not the motherboard (unless you have no graphics card).</li>
        <li>Plug in the keyboard, the power cord, and flip the ${T('psu', 'power supply')} switch on the back to <strong>I</strong> (on).</li>
        <li>Press the case's power button once.</li>
      </ol>

      <h2>What a normal first boot looks like</h2>
      <p>The fans spin and the motherboard runs its ${T('post', 'POST')} checks. On a ${T('ddr5', 'DDR5')} system, the screen can stay <strong>black for one to several minutes</strong> while the board does ${T('memtrain', 'memory training')}. The PC may even restart once on its own. This is normal on a first boot, so wait at least five minutes before you assume something is wrong.</p>
      <div class="callout callout-warn"><span class="callout-title">Don't panic and pull the plug</span><p>Turning the PC off during memory training just makes it start over. If nothing appears after five minutes, go to <a href="#/trouble-1">Troubleshooting</a>.</p></div>

      <h2>Check your parts in the BIOS</h2>
      <p>When a logo appears, tap <strong>Delete</strong> (or <strong>F2</strong> on some boards) to open the ${T('bios', 'BIOS')}. You don't need to change much. Just confirm the board sees everything:</p>
      <div class="grid grid-2">
        <div class="card"><h3>What it shows</h3><ul><li>Your exact CPU name</li><li>The full amount of RAM (for example, 32 GB)</li><li>Your SSD in the storage list</li><li>CPU temperature, ideally under 50 °C while sitting idle</li></ul></div>
        <div class="card"><h3>One setting worth turning on</h3><p>Find ${T('xmp', 'XMP or EXPO')} and turn it on, then save and exit. Without it, your RAM runs slower than the speed printed on the box. If the PC becomes unstable later, turn it back off.</p></div>
      </div>
      <p>If RAM shows less than you installed, or the SSD is missing, power off, unplug, and reseat that part before you continue. If the board offers a BIOS update, it is fine to do later from the maker's support page; only do it right away if your CPU isn't recognized.</p>`
  });

  M.pages.push({
    id: 'start-2', section: 'startup', title: 'Install Windows from a USB Drive',
    html: `
      <p class="lead">A new PC has no operating system. You install Windows from a USB flash drive that you prepare on another computer.</p>

      <h2>What you need</h2>
      <ul>
        <li>A USB flash drive of <strong>8 GB or larger</strong>. Everything on it will be erased.</li>
        <li>Another working Windows PC (a family member's or a school computer works).</li>
        <li>Microsoft's free ${T('mediatool', 'Media Creation Tool')} from the <a href="https://www.microsoft.com/en-us/software-download/windows11" target="_blank" rel="noopener">Windows 11 download page (opens in a new tab)</a>.</li>
      </ul>

      <h2>Step 1: Make the installer</h2>
      <ol>
        <li>On the other PC, run the Media Creation Tool and accept the terms.</li>
        <li>Choose your language and edition, then pick <strong>USB flash drive</strong>.</li>
        <li>Select your USB drive and wait while it downloads Windows and copies it over. This takes 15 to 45 minutes depending on your internet.</li>
      </ol>
      <p>The result is a ${T('usb', 'bootable USB')} drive.</p>

      <h2>Step 2: Start the new PC from the USB drive</h2>
      <p>Plug the USB drive into the new PC and turn it on. Press the ${T('bootmenu', 'boot menu')} key (often F8, F11 or F12) and choose the entry that starts with <strong>UEFI</strong> and names your USB drive. Since the SSD is empty, many PCs start from the USB drive on their own.</p>

      <h2>Step 3: Follow the installer</h2>
      <p>Pick your language, choose <strong>Install Windows 11</strong>, enter a product key or select <em>I don't have a product key</em>, accept the license, and choose your SSD's unallocated space. Setup copies files and restarts a few times. Windows 11 needs ${T('tpm', 'TPM 2.0')} and Secure Boot; modern motherboards have both and usually turn them on by default. The next page lets you practice every screen.</p>

      <div class="callout callout-info"><span class="callout-title">About the license</span><p>Windows needs a license for ${T('activation', 'activation')}, and a retail license costs over $100. Count it in your budget. Prefer free? Linux versions such as Ubuntu or Linux Mint install the same way from a USB drive, though some games and apps only run on Windows.</p></div>

      <h2>Step 4: After Windows is installed</h2>
      <ol>
        <li>Install the newest graphics ${T('driver', 'driver')} from NVIDIA, AMD or Intel's website.</li>
        <li>Install the chipset drivers from your motherboard maker's support page.</li>
        <li>Run Windows Update until it says you're up to date.</li>
      </ol>`
  });

  M.pages.push({
    id: 'start-3', section: 'startup', title: 'Practice: Windows Setup Walkthrough',
    activity: 'setup:windows',
    html: `
      <p class="lead">Practice the Windows 11 install before you do it for real. This walkthrough copies the screens you will see, from the boot menu all the way to the desktop.</p>
      <p>The real installer only takes a few minutes of clicking, but a couple of choices matter a lot: starting from the right device, and installing onto the right drive. Choosing the wrong drive can erase your installer, and turning the PC off mid-install means starting over.</p>
      <p>On each screen, choose what you would click on a real PC. If you pick something that would cause a problem, such as installing onto the USB drive or turning the PC off mid-install, you'll see why and can try again. Nothing here changes your computer.</p>
      <div class="callout callout-tip"><span class="callout-title">Tips for the real install</span>
        <ul>
          <li>A 1 TB SSD shows up as about 931 GB in Windows. That's normal: drive makers and Windows count gigabytes differently.</li>
          <li>If the installer lists no drives at all, the SSD usually isn't fully seated in its ${T('m2', 'M.2')} slot.</li>
          <li>If the PC boots back into the installer after the first restart, remove the USB drive.</li>
        </ul>
      </div>
      <div data-activity="setup:windows"></div>`
  });

  M.mcq['start-check'] = {
    title: 'What comes next?',
    intro: 'Four quick questions about the first startup and the Windows install. Each answer explains why.',
    questions: [
      { q: 'Your new DDR5 PC turns on. The fans spin, but the screen has been black for about 90 seconds. What should you do?', options: [
        { t: 'Hold the power button and take the RAM out.', ok: false, fb: ' Interrupting the first boot only restarts memory training. Give it time first.' },
        { t: 'Wait. A first boot can take several minutes while the board trains the memory.', ok: true, fb: ' DDR5 boards test the RAM on their first boot. Wait at least five minutes before troubleshooting.' },
        { t: 'Return the graphics card. It must be broken.', ok: false, fb: ' A black screen this early is usually just memory training, not a broken part.' }
      ] },
      { q: 'You have a graphics card. Where should the monitor cable go?', options: [
        { t: 'Into the motherboard\'s video ports on the rear panel.', ok: false, fb: ' With a graphics card installed, the motherboard\'s video ports usually do nothing, so the monitor shows "No signal."' },
        { t: 'Into the ports on the graphics card, lower down on the back of the case.', ok: true, fb: ' The graphics card makes the picture, so the monitor plugs into its ports.' }
      ] },
      { q: 'How do you make a Windows 11 USB installer?', options: [
        { t: 'Copy the Windows folder from a friend\'s PC onto a USB drive.', ok: false, fb: ' Copied files can\'t start a PC. The installer must be created as a bootable drive.' },
        { t: 'Download a Windows file from any website that offers one.', ok: false, fb: ' Unofficial downloads can contain malware. Always get Windows from Microsoft.' },
        { t: 'Run Microsoft\'s Media Creation Tool on another PC with an 8 GB or larger USB drive.', ok: true, fb: ' Microsoft\'s free tool downloads Windows and makes the drive bootable.' }
      ] },
      { q: 'Windows just finished installing and you reached the desktop. What should you do first?', options: [
        { t: 'Install the latest graphics driver from NVIDIA, AMD or Intel.', ok: true, fb: ' The graphics driver unlocks full performance and resolution. Then install chipset drivers and run Windows Update.' },
        { t: 'Turn off Windows Update so it doesn\'t slow you down.', ok: false, fb: ' Updates fix security problems and often install drivers. Keep them on.' },
        { t: 'Reinstall Windows to make sure it worked.', ok: false, fb: ' If you reached the desktop, the install worked. Move on to drivers.' }
      ] }
    ]
  };

  M.pages.push({
    id: 'start-4', section: 'startup', title: 'Check: What Comes Next?',
    activity: 'mcq:start-check',
    html: `
      <p class="lead">Check that you know the order of a first startup: power on, wait, check the BIOS, install Windows, then drivers.</p>
      <p>Getting the order right matters more than memorizing every screen. If you remember to wait through memory training, plug the monitor into the right port, make the installer with Microsoft's tool, and install drivers before anything else, your first startup will go smoothly. Answer each question, then select <em>Check answer</em> to see why it's right or wrong.</p>
      <div data-activity="mcq:start-check"></div>`
  });

  /* ==========================================================
     Section 7: Troubleshooting and Final Checklist
     ========================================================== */

  M.pages.push({
    id: 'trouble-1', section: 'trouble', title: 'Problems 1 and 2: No Power, No Display',
    html: `
      <p class="lead">Most first-boot problems come from a cable or part that isn't fully connected, not a broken part. Work through the checks in order, starting with the easiest.</p>
      <div class="callout callout-warn"><span class="callout-title">Safety first</span><p>Before you touch anything inside the case, turn off the power supply switch and unplug the power cord.</p></div>

      <h2>Problem 1: No power at all</h2>
      <p><strong>What you see:</strong> you press the power button and nothing happens. No fans, no lights.</p>
      <ol>
        <li><strong>Power supply switch:</strong> the switch on the back of the ${T('psu', 'power supply')} is set to <strong>I</strong> (on), not O.</li>
        <li><strong>Outlet and cord:</strong> the cord is pushed all the way into the power supply, and the outlet works (test it with a lamp). Skip power strips with their own off switch.</li>
        <li><strong>Power button wires:</strong> the case's power switch cable is on the right two pins of the ${T('frontpanel', 'front-panel header')}. Check the manual's diagram; being one row off is very common.</li>
        <li><strong>Main power cables:</strong> the 24-pin cable and the 8-pin CPU cable are both clicked in firmly. Push until the latch catches.</li>
      </ol>

      <h2>Problem 2: Power, but no display</h2>
      <p><strong>What you see:</strong> fans spin and lights turn on, but the monitor says "No signal" or stays dark.</p>
      <ol>
        <li><strong>Wait first:</strong> a first boot can take several minutes of ${T('memtrain', 'memory training')}. Give it five.</li>
        <li><strong>Right port:</strong> if you have a graphics card, the monitor cable goes into the <strong>card</strong>, not the motherboard's ports. This is the most common cause.</li>
        <li><strong>Monitor input:</strong> use the monitor's buttons to choose the input you're using (HDMI or DisplayPort).</li>
        <li><strong>Graphics card power:</strong> every power connector on the card is plugged in fully.</li>
        <li><strong>Reseat the card:</strong> power off, unplug, then remove and firmly reinsert the card until the ${T('pcie', 'PCIe')} latch clicks.</li>
      </ol>

      <div class="callout callout-tip"><span class="callout-title">Change one thing at a time</span><p>After each fix, try to start the PC again. If you change three things at once, you won't know which one solved it, and you might undo a good connection.</p></div>`
  });

  M.pages.push({
    id: 'trouble-2', section: 'trouble', title: 'Problems 3 and 4: RAM Not Seated, Fans Spin but No Boot',
    html: `
      <p class="lead">These two problems look alike at first: the PC turns on but never reaches the BIOS. The motherboard's ${T('debugled', 'debug LEDs')} are your best clue.</p>

      <h2>Problem 3: RAM isn't fully seated</h2>
      <p>RAM needs more pressure to install than most people expect. It is the most common cause of a failed first boot.</p>
      <p><strong>What you see:</strong> the DRAM light stays on, the screen stays black, the board may beep, or the BIOS shows less memory than you installed.</p>
      <ol>
        <li>Power off and unplug the PC.</li>
        <li>Open both clips, pull the stick straight out, and line up the notch with the slot.</li>
        <li>Press down firmly with both thumbs until <strong>both clips snap shut</strong> on their own.</li>
        <li>Still stuck? Try a single stick in slot A2 (second from the CPU). If that works, add the second stick in B2.</li>
      </ol>

      <h2>Problem 4: Fans spin, but it won't boot</h2>
      <p><strong>What you see:</strong> everything spins and lights up, but the PC never shows anything and may restart over and over.</p>
      <ol>
        <li><strong>Read the debug LEDs:</strong> the light that stays on points to the problem (see the table below).</li>
        <li><strong>CPU power:</strong> the 8-pin CPU cable in the top-left corner is connected.</li>
        <li><strong>BIOS too old:</strong> a board made before your CPU came out may need a BIOS update. Many boards can update with ${T('flashback', 'BIOS Flashback')} using just a USB drive.</li>
        <li><strong>Reset settings:</strong> ${T('cmos', 'clear CMOS')} to undo a bad setting, such as an unstable ${T('xmp', 'XMP/EXPO')} profile.</li>
        <li><strong>Cooler:</strong> make sure its screws are tightened evenly, a little at a time in a cross pattern, and not cranked down hard.</li>
      </ol>

      <div class="table-wrap"><table>
        <caption>Debug LED guide</caption>
        <thead><tr><th scope="col">Light that stays on</th><th scope="col">What to check</th></tr></thead>
        <tbody>
          <tr><td><strong>CPU</strong></td><td>8-pin CPU power cable, CPU seated correctly, BIOS supports your CPU</td></tr>
          <tr><td><strong>DRAM</strong></td><td>Reseat RAM until both clips lock, try one stick in A2, turn off XMP/EXPO</td></tr>
          <tr><td><strong>VGA</strong></td><td>Graphics card fully seated and powered, monitor plugged into the card</td></tr>
          <tr><td><strong>BOOT</strong></td><td>SSD seated in its slot; Windows not installed yet, or wrong boot order</td></tr>
        </tbody>
      </table></div>`
  });

  M.mcq['trouble-sim'] = {
    tag: 'Practice',
    title: 'Diagnose the build',
    intro: 'Each scenario describes a real first-boot problem. Pick the best first thing to check.',
    questions: [
      { q: 'You press the power button. Nothing happens: no fans, no lights. What do you check first?', options: [
        { t: 'Clear CMOS to reset the BIOS.', ok: false, fb: ' With no lights at all, the board isn\'t getting power. Start with the simplest power checks.' },
        { t: 'The power supply switch on the back and the power cord.', ok: true, fb: ' Start with the easiest checks: switch set to I, cord fully plugged in, outlet working.' },
        { t: 'Reinstall Windows.', ok: false, fb: ' Windows can\'t be the problem when the PC doesn\'t even turn on.' }
      ] },
      { q: 'The fans spin and the lights are on, but the monitor says "No signal." Your HDMI cable is plugged into the motherboard\'s rear ports, and you have a graphics card. What is the fix?', options: [
        { t: 'Move the HDMI cable to a port on the graphics card.', ok: true, fb: ' With a graphics card installed, the picture comes out of the card\'s ports.' },
        { t: 'Buy a new monitor.', ok: false, fb: ' The monitor is fine. It just isn\'t getting a picture from the port you used.' },
        { t: 'Turn on XMP in the BIOS.', ok: false, fb: ' XMP changes memory speed. It has nothing to do with which port the monitor uses.' }
      ] },
      { q: 'The DRAM debug light stays on and the screen stays black, even after waiting five minutes. What should you try?', options: [
        { t: 'Reseat the RAM, pressing until both clips lock, then try one stick in slot A2.', ok: true, fb: ' A stick that isn\'t fully seated is the most common cause of a DRAM light.' },
        { t: 'Replace the power supply.', ok: false, fb: ' The DRAM light points at memory, not the power supply.' },
        { t: 'Unplug the CPU cooler fan.', ok: false, fb: ' The cooler fan isn\'t related to a DRAM light, and the CPU needs its fan.' }
      ] },
      { q: 'You bought a motherboard on sale and a brand-new CPU. Everything is connected, the fans spin, but the CPU debug light stays on. What is the most likely cause?', options: [
        { t: 'The SSD is not formatted.', ok: false, fb: ' The SSD doesn\'t matter until the PC gets past the CPU check.' },
        { t: 'The monitor is set to the wrong input.', ok: false, fb: ' The input only matters once the PC can boot. The CPU light means it hasn\'t.' },
        { t: 'Too much thermal paste.', ok: false, fb: ' Extra paste is messy, but it doesn\'t stop the CPU from being detected.' },
        { t: 'The board\'s BIOS is older than the CPU and needs an update, for example with BIOS Flashback.', ok: true, fb: ' Older stock may not support newer CPUs until the BIOS is updated. Many boards can update with just a USB drive.' }
      ] }
    ]
  };

  M.pages.push({
    id: 'trouble-3', section: 'trouble', title: 'Practice: Diagnose the Build',
    activity: 'mcq:trouble-sim',
    html: `
      <p class="lead">Put the four common problems to work. For each scenario, choose the first thing a careful builder would check.</p>
      <p>Good troubleshooting starts with the symptom. Ask yourself three questions: Are there any lights or fans at all? Is a debug LED stuck on? Does the monitor say "No signal"? The answers point you to the right list on the last two screens. Always start with the easiest, most likely fix before you suspect a broken part.</p>
      <div data-activity="mcq:trouble-sim"></div>`
  });

  M.pages.push({
    id: 'trouble-4', section: 'trouble', title: 'Final Build Checklist',
    activity: 'checklist:build',
    html: `
      <p class="lead">Experienced builders still use a checklist. It turns a stressful first boot into a two-minute routine.</p>
      <p>Go through each item with the side panel off and the power cord unplugged. Tick each one as you confirm it; your ticks are saved in this browser, so you can come back to the list while you build. Most of the problems in this section trace back to an item on this list, especially the CPU power cable, the RAM clips, and where the monitor is plugged in.</p>
      <div data-activity="checklist:build"></div>
      <div class="btn-row">
        <a class="btn" href="#/checklist">Open the printable version</a>
        <a class="btn btn-secondary" href="https://pcpartpicker.com/list/" target="_blank" rel="noopener">Check your parts on PCPartPicker (new tab)</a>
      </div>
      <div class="callout callout-tip"><span class="callout-title">When everything is ticked</span><p>Plug the power cord back in, flip the power supply switch on, and press the power button. Then follow <a href="#/start-1">First Power-On and the BIOS</a>.</p></div>`
  });

  /* ==========================================================
     Section 8: Final Review
     ========================================================== */

  M.pages.push({
    id: 'review-1', section: 'review', title: 'Final Review Quiz',
    activity: 'quiz',
    html: `
      <p class="lead">Ten questions cover every learning objective, from naming the parts to fixing a PC that won't start.</p>
      <p>After you submit, each question explains the right answer and links back to the screen that teaches it. Score 8 or more to finish the module. Your best score is saved on <a href="#/progress">My Progress</a>.</p>
      <p>Take your time. There is no time limit, and you can retake the quiz as often as you like. If you miss a question, follow its <em>Review this topic</em> link, reread that screen, and come back. The goal is not a perfect score on the first try, but being ready to build with confidence.</p>
      <div data-activity="quiz"></div>`
  });

  M.pages.push({
    id: 'review-2', section: 'review', title: 'You\'re Ready to Build',
    html: `
      <p class="lead">You now know how to plan, buy, build and start a desktop PC, and what to do when something goes wrong.</p>
      <p>Building a PC is a series of small, checkable steps. When you feel unsure during your own build, come back to the section you need. Every page is available from <a href="#/sections">Sections</a>, and every term is in the <a href="#/glossary">Glossary</a>.</p>

      <h2>What you can do now</h2>
      <ul class="checklist">
        <li><span aria-hidden="true">✓</span><span><strong>Identify the parts:</strong> name the eight main components and explain the job each one does.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Plan a budget:</strong> match your spending to your purpose, find deals, and decide whether building or buying a ${T('prebuilt', 'prebuilt')} is the better value.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Check compatibility:</strong> confirm the socket, memory type, size, clearance and power before you buy.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Work safely:</strong> set up a clear workspace and handle parts without static or physical damage.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Assemble the PC:</strong> put the parts together in a working order.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Start it up:</strong> check the BIOS, install Windows from a USB drive, and install drivers.</span></li>
        <li><span aria-hidden="true">✓</span><span><strong>Troubleshoot:</strong> fix no power, no display, unseated RAM and a PC that won't boot.</span></li>
      </ul>

      <h2>Next steps</h2>
      <ol>
        <li><strong>Keep your checklists.</strong> <a href="#/checklist">Print them</a> and keep them next to you while you build.</li>
        <li><strong>Keep drivers up to date.</strong> Update your graphics driver every few months and let Windows Update run.</li>
        <li><strong>Plan your first upgrade.</strong> A second SSD or more RAM are the easiest upgrades, and the skills from the assembly section carry straight over.</li>
        <li><strong>Share what you learned.</strong> Helping a friend plan their first build is the best way to remember the steps.</li>
        <li><strong>Watch prices.</strong> Memory and storage prices are expected to stay high into 2027. Set price alerts and revisit <a href="#/budget-4">Finding Deals</a> before you buy.</li>
      </ol>

      <div class="callout callout-info"><span class="callout-title">Thank you for learning with us</span><p>Created by ENGH 388 Group 3: Ahmed Al Ojaimi, Mohanned Ibrahim, Baraa Al Mashhadani and Randy Siles. See <a href="#/about">About and Accessibility</a> and the <a href="#/references">References</a> for our sources.</p></div>`
  });

  /* ==========================================================
     Final quiz: 10 questions, at least one per objective
     ========================================================== */
  M.quiz = [
    { q: 'Which part holds the CPU and connects every other part of the PC?',
      options: ['The power supply', 'The motherboard', 'The graphics card', 'The SSD'], answer: 1,
      why: 'Every other part plugs into the motherboard or connects to it with a cable.', review: 'comp-1' },
    { q: 'What is the difference between RAM and an SSD?',
      options: ['RAM stores files permanently; an SSD clears when the PC turns off.', 'They do the same job; an SSD is just faster.', 'RAM is only used for games.', 'RAM is short-term working memory that clears when the PC turns off; an SSD stores files long-term.'], answer: 3,
      why: 'RAM holds what you\'re using right now. The SSD keeps Windows, games and files even when the power is off.', review: 'comp-2' },
    { q: 'For a gaming PC, which part should usually get the largest share of the budget?',
      options: ['The case', 'The power supply', 'The graphics card', 'The CPU cooler'], answer: 2,
      why: 'The graphics card does most of the work in games, so it gets the biggest share.', review: 'budget-2' },
    { q: 'You have about $1,000 and need every part. Based on late-2026 prices, what is usually the better value?',
      options: ['A prebuilt PC, because system builders buy memory and SSDs on contract at lower prices', 'Building it yourself, which is always cheaper', 'Buying only a graphics card and waiting', 'Paying extra for 64 GB of RAM'], answer: 0,
      why: 'With memory and SSD prices high, prebuilts are often cheaper below about $1,600. Building tends to win at higher budgets or when you can reuse parts.', review: 'budget-5' },
    { q: 'You have an AMD Ryzen 7 7800X3D (AM5 socket). Which motherboard fits it?',
      options: ['A B860 board (LGA1851)', 'A B550 board (AM4)', 'A Z790 board (LGA1700)', 'A B650 board (AM5)'], answer: 3,
      why: 'A CPU only fits a motherboard with the same socket. AM5 CPUs need an AM5 board, such as B650, B850 or X870.', review: 'compat-1' },
    { q: 'Your motherboard takes DDR5 memory. Which RAM should you buy?',
      options: ['A DDR4 kit, since it\'s cheaper right now', 'Two matching DDR5 sticks', 'One DDR4 and one DDR5 stick', 'Any RAM, because all memory fits all boards'], answer: 1,
      why: 'DDR4 and DDR5 have the notch in different places and can\'t be swapped. Two matching sticks run in dual channel.', review: 'compat-2' },
    { q: 'What is the best way to avoid damaging parts with static electricity?',
      options: ['Work on a hard table, and touch unpainted metal on the case (or wear an anti-static strap) before handling parts', 'Build on a carpet so parts don\'t get scratched', 'Wear wool socks to stay grounded', 'Keep the PC plugged in and switched on while you work'], answer: 0,
      why: 'Carpet and wool build up static. Touching grounded metal or wearing a strap safely releases it.', review: 'safety-2' },
    { q: 'Which step must happen before you install the graphics card?',
      options: ['Installing Windows', 'Closing the side panel', 'Mounting the motherboard in the case', 'Plugging the monitor into the card'], answer: 2,
      why: 'The graphics card plugs into the motherboard\'s PCIe slot, so the board has to be in the case first.', review: 'asm-4' },
    { q: 'What do you need to install Windows on a brand-new PC?',
      options: ['Nothing; new SSDs come with Windows', 'A USB drive of 8 GB or more, made into an installer with Microsoft\'s Media Creation Tool', 'A copy of a friend\'s Windows folder', 'A DVD drive'], answer: 1,
      why: 'You make a bootable USB installer on another PC with Microsoft\'s free tool, then start the new PC from it.', review: 'start-2' },
    { q: 'The fans spin but the monitor says "No signal." The cable is in the motherboard\'s ports and you have a graphics card. What should you do?',
      options: ['Replace the power supply', 'Clear CMOS', 'Reinstall the CPU', 'Move the monitor cable to the graphics card\'s ports'], answer: 3,
      why: 'With a graphics card installed, the picture comes from the card\'s ports. This is the most common "no display" cause.', review: 'trouble-1' }
  ];

  /* ==========================================================
     Custom activity: Windows 11 setup simulation
     Each screen has real <button> choices. Wrong choices explain why.
     ========================================================== */
  const SETUP = [
    { bar: 'Boot menu', title: 'Boot from the USB drive',
      body: '<p>You pressed the boot menu key as the PC started. Which device should it start from?</p>',
      choices: [
        { label: 'UEFI: USB Flash Drive (29 GB)', ok: true, fb: 'The installer is on the USB drive, so the PC needs to start from it. "UEFI" is the modern mode Windows 11 needs.' },
        { label: 'NVMe SSD: 1 TB (empty)', ok: false, fb: 'The new SSD is empty, so there is nothing on it to start yet.' },
        { label: 'Enter BIOS Setup', ok: false, fb: 'That opens the BIOS settings. You only need it if the USB drive is missing from this list.' } ] },
    { bar: 'Windows 11 Setup', title: 'Language, time and keyboard',
      body: '<dl class="ws-fields"><dt>Language to install</dt><dd>English (United States)</dd><dt>Time and currency format</dt><dd>English (United States)</dd><dt>Keyboard</dt><dd>US</dd></dl>',
      choices: [
        { label: 'Next', primary: true, ok: true, fb: 'The defaults fit most US users. Change them only if you need a different language or keyboard.' },
        { label: 'Cancel', ok: false, fb: 'Cancel closes the installer and restarts the PC.' } ] },
    { bar: 'Windows 11 Setup', title: 'Select setup option',
      body: '<p>Choose what you want to do. The installer warns that installing deletes everything on the drive you choose.</p>',
      choices: [
        { label: 'Install Windows 11', primary: true, ok: true, fb: 'This PC is new and empty, so a fresh install is right. The delete warning only matters for drives that already have data.' },
        { label: 'Repair my PC', ok: false, fb: 'Repair tools fix a Windows install that already exists. This PC doesn\'t have Windows yet.' } ] },
    { bar: 'Windows 11 Setup', title: 'Product key',
      body: '<p>Enter a 25-character product key if you have one.</p><div class="ws-input" aria-hidden="true">XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</div>',
      choices: [
        { label: 'I don\'t have a product key', ok: true, fb: 'You can install now and activate later in Settings. Unactivated Windows still works, with a watermark and some settings locked.' },
        { label: 'Enter my key, then Next', primary: true, ok: true, fb: 'If you bought a license, entering it now activates Windows once you\'re online.' },
        { label: 'Next (with the box empty)', ok: false, fb: 'Setup needs a key or the "I don\'t have a product key" option before it can continue.' } ] },
    { bar: 'Windows 11 Setup', title: 'Select the edition',
      body: '<p>Pick the edition that matches the license you have or plan to buy.</p>',
      choices: [
        { label: 'Windows 11 Home', ok: true, fb: 'Home is what most home builders use. It covers gaming, school and everyday use.' },
        { label: 'Windows 11 Pro', ok: true, fb: 'Pro adds business features such as Remote Desktop hosting and Hyper-V. Choose it only if your key is for Pro.' },
        { label: 'Windows 11 Education', ok: false, fb: 'Education editions come through schools with their own licenses. Pick the edition that matches your key.' } ] },
    { bar: 'Windows 11 Setup', title: 'Applicable notices and license terms',
      body: '<p>Read the Microsoft Software License Terms. Setup can only continue if you accept them.</p>',
      choices: [
        { label: 'Accept', primary: true, ok: true, fb: 'Accepting the license terms is required to install Windows.' },
        { label: 'Decline', ok: false, fb: 'Declining stops setup, and you would have to start over.' } ] },
    { bar: 'Windows 11 Setup', title: 'Select location to install Windows 11',
      body: '<p>These drives were found. Choose where Windows should go.</p>',
      choices: [
        { label: 'Disk 0, unallocated space: 931.5 GB (your NVMe SSD)', ok: true, fb: 'A 1 TB drive shows as about 931 GB. Choosing its unallocated space lets setup create the partitions it needs.' },
        { label: 'Disk 1, Partition 1: 28.6 GB (USB flash drive)', ok: false, fb: 'That\'s the USB drive the installer is running from. Installing there would erase the installer.' },
        { label: 'Load driver', ok: false, fb: 'You only need this when no drives are listed, which usually means the SSD isn\'t fully seated.' } ] },
    { bar: 'Windows 11 Setup', title: 'Installing Windows',
      body: '<p>Copying and installing files… 38%</p><div class="ws-progress" aria-hidden="true"><span style="width:38%"></span></div><p>Your PC will restart several times.</p>',
      choices: [
        { label: 'Wait. Let it finish and restart on its own.', primary: true, ok: true, fb: 'Setup restarts the PC a few times and usually takes 10 to 30 minutes.' },
        { label: 'Hold the power button to speed it up', ok: false, fb: 'Turning the PC off mid-install can break the install, and you would have to start over.' } ] },
    { bar: 'Windows 11 Setup', title: 'The PC restarted, and the installer appeared again',
      body: '<p>After the first restart, the PC loaded the USB installer again instead of continuing from the SSD.</p>',
      choices: [
        { label: 'Remove the USB drive and restart', primary: true, ok: true, fb: 'The PC started from the USB drive again. Removing it lets setup continue from the SSD.' },
        { label: 'Click Install Windows 11 again', ok: false, fb: 'That starts over and erases the progress you made.' } ] },
    { bar: 'Windows 11 setup', title: 'Set up your PC',
      body: '<p>Windows asks for your country, keyboard, network and account.</p>',
      choices: [
        { label: 'Pick my country and keyboard, connect to Wi-Fi or Ethernet, then sign in', primary: true, ok: true, fb: 'Setup expects an internet connection and a Microsoft account. If Wi-Fi isn\'t listed, plug in an Ethernet cable; the Wi-Fi driver may not be installed yet.' },
        { label: 'Skip the network so updates never install', ok: false, fb: 'Updates fix security problems and install drivers. Your new PC needs them.' } ] },
    { bar: 'Desktop', title: 'You reached the desktop. What should you do first?',
      body: '<p>Windows is installed and you can see the desktop.</p>',
      choices: [
        { label: 'Install the latest graphics driver from NVIDIA, AMD or Intel', primary: true, ok: true, fb: 'The graphics driver unlocks full performance. Next, install chipset drivers and run Windows Update.' },
        { label: 'Move the monitor cable to the motherboard', ok: false, fb: 'With a graphics card, the monitor belongs in the card\'s ports.' },
        { label: 'Turn off Windows Update', ok: false, fb: 'Windows Update installs security fixes and drivers. Keep it on.' } ] }
  ];

  const SETUP_CSS = `
    .ws-window { border: 1px solid #c7c7cc; border-radius: 14px; overflow: hidden; background: #fff; margin: 8px 0 12px; box-shadow: 0 6px 24px rgba(0,0,0,.08); }
    .ws-titlebar { background: #1e3a5f; color: #fff; font-size: .88rem; font-weight: 600; padding: 8px 14px; display: flex; align-items: center; gap: 8px; }
    .ws-dot { width: 10px; height: 10px; border-radius: 50%; background: #8fb3e0; display: inline-block; }
    .ws-body { padding: 18px 20px 20px; background: linear-gradient(180deg, #f7f9fd, #fff); }
    .ws-body h3 { margin: 0 0 8px; font-size: 1.15rem; }
    .ws-body h3:focus { outline: none; }
    .ws-body h3:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }
    .ws-step { display: block; font-size: .8rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #0062cc; margin-bottom: 2px; }
    .ws-actions { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
    .ws-btn { font: inherit; text-align: left; min-height: 44px; padding: 10px 16px; border-radius: 10px; border: 1px solid #9aa7b8; background: #fff; color: #1d1d1f; cursor: pointer; }
    .ws-btn:hover { background: #eaf2fd; border-color: #0062cc; }
    .ws-btn.ws-primary { border-color: #0062cc; }
    .ws-fields { display: grid; grid-template-columns: max-content 1fr; gap: 6px 14px; margin: 0; }
    .ws-fields dt { font-weight: 600; }
    .ws-fields dd { margin: 0; padding: 2px 10px; border: 1px solid #c7c7cc; border-radius: 6px; background: #fff; }
    .ws-input { font-family: ui-monospace, Consolas, monospace; color: #6e6e73; border: 1px solid #c7c7cc; border-radius: 8px; padding: 8px 12px; background: #fff; }
    .ws-progress { height: 10px; background: #e2e8f0; border-radius: 99px; overflow: hidden; margin: 8px 0; }
    .ws-progress span { display: block; height: 100%; background: #0062cc; }
    @media (max-width: 600px) { .ws-fields { grid-template-columns: 1fr; } }`;

  M.customActivities = M.customActivities || {};
  M.customActivities.setup = function (el, id) {
    const A = M.api;
    const key = 'setup:' + id;
    if (!document.getElementById('ws-style')) {
      const st = document.createElement('style');
      st.id = 'ws-style';
      st.textContent = SETUP_CSS;
      document.head.appendChild(st);
    }
    el.innerHTML = A.activityShell(key, 'Simulation', 'Practice: install Windows 11',
      'Choose what you would click on a real PC. A wrong choice explains why, and you can try again. Use Back to review a screen.');
    const body = el.querySelector('.activity-body');
    let step = 0;          // which screen is showing
    let goodMsg = '';      // feedback from the last correct choice

    function draw(moveFocus) {
      const n = SETUP.length;
      const hid = `${id}-ws-h`;
      if (step >= n) {
        body.innerHTML = `
          <div class="ws-window" role="group" aria-labelledby="${hid}">
            <div class="ws-titlebar" aria-hidden="true"><span class="ws-dot"></span>Desktop</div>
            <div class="ws-body">
              <h3 id="${hid}" tabindex="-1"><span class="ws-step">Finished</span>Setup complete</h3>
              <p>You went from the boot menu to the desktop and know what to do first. On a real PC, follow up with chipset drivers and Windows Update.</p>
            </div>
          </div>
          <div class="feedback show good" role="status"><strong>✓ Well done.</strong>${goodMsg}</div>
          <div class="btn-row"><button type="button" class="btn btn-secondary btn-small" data-ws="restart">Practice again</button></div>`;
        A.setDoneBadge(el, key);
      } else {
        const s = SETUP[step];
        body.innerHTML = `
          <div class="ws-window" role="group" aria-labelledby="${hid}">
            <div class="ws-titlebar" aria-hidden="true"><span class="ws-dot"></span>${s.bar}</div>
            <div class="ws-body">
              <h3 id="${hid}" tabindex="-1"><span class="ws-step">Screen ${step + 1} of ${n}</span>${s.title}</h3>
              ${s.body}
              <div class="ws-actions">${s.choices.map((c, ci) => `<button type="button" class="ws-btn ${c.primary ? 'ws-primary' : ''}" data-c="${ci}">${c.label}</button>`).join('')}</div>
            </div>
          </div>
          <div class="feedback ${goodMsg ? 'show good' : ''}" role="status" aria-live="polite" id="${id}-ws-fb">${goodMsg ? '<strong>✓ Good choice.</strong>' + goodMsg : ''}</div>
          <div class="btn-row">
            <button type="button" class="btn btn-secondary btn-small" data-ws="back" ${step === 0 ? 'disabled' : ''}>← Back one screen</button>
            <button type="button" class="btn btn-secondary btn-small" data-ws="restart">Start over</button>
          </div>`;
        body.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => {
          const c = s.choices[+b.dataset.c];
          if (c.ok) {
            goodMsg = c.fb;
            step++;
            draw(true);
            A.announce('Good choice. ' + c.fb);
          } else {
            const fb = document.getElementById(`${id}-ws-fb`);
            fb.className = 'feedback show bad';
            fb.innerHTML = '<strong>✗ Not this one.</strong>' + c.fb + ' Try another option.';
          }
        }));
        const back = body.querySelector('[data-ws="back"]');
        if (back) back.addEventListener('click', () => { if (step > 0) { step--; goodMsg = ''; draw(true); } });
      }
      body.querySelector('[data-ws="restart"]').addEventListener('click', () => { step = 0; goodMsg = ''; draw(true); });
      if (moveFocus) { const h = document.getElementById(hid); if (h) h.focus(); }
    }
    draw(false);
  };

  /* ==========================================================
     Static pages: About and Accessibility, References
     ========================================================== */
  M.staticPages = {
    about: `
      <p class="eyebrow">About this module</p>
      <h1>About and Accessibility</h1>
      <p class="lead">Building Your First PC is a free, self-paced learning module for people building a desktop computer for the first time.</p>

      <h2>Purpose and audience</h2>
      <p>The module is for first-time builders, mostly high school and college students and young adults who want a PC for gaming, schoolwork or creative work. It assumes you can use a computer but know little about hardware. Each section teaches one task, gives you practice with feedback, and ends with a checklist or knowledge check.</p>

      <h2>Who made it</h2>
      <p>ENGH 388 (Professional and Technical Writing) Group 3 at George Mason University: Ahmed Al Ojaimi, Mohanned Ibrahim, Baraa Al Mashhadani and Randy Siles. Instructor: Dr. Amanda Girard.</p>

      <h2>How it was built</h2>
      <p>The module is a lightweight HTML, CSS and JavaScript website hosted free on GitHub Pages. It works in any modern web browser, with no software to download and no account to create. Your progress, quiz score and checklist ticks are saved only in your own browser and are never sent anywhere. Part prices in the Budget and Purpose section are example US prices from early December 2026 and change often.</p>

      <h2>Accessibility</h2>
      <ul>
        <li><strong>Keyboard:</strong> every link, button, quiz and activity works with the keyboard alone (Tab, Shift+Tab, Enter, Space and the arrow keys).</li>
        <li><strong>Skip link and focus:</strong> a "Skip to main content" link appears on the first Tab, and focus moves to the new heading on every page change. Focused items show a bright outline.</li>
        <li><strong>Text descriptions:</strong> every diagram has a full text description for screen readers.</li>
        <li><strong>Color and text:</strong> colors meet WCAG 2.2 AA contrast, body text is 17 pixels or larger, and color is never the only way information is shown.</li>
        <li><strong>Screen readers:</strong> feedback from activities is announced, and pages use headings, lists and labeled form controls.</li>
        <li><strong>Media:</strong> the module has no audio or video, so no captions are needed.</li>
        <li><strong>Motion:</strong> animations are turned off if your device is set to reduce motion.</li>
      </ul>

      <h2>Usability principles we applied</h2>
      <p>We designed the module around Nielsen's (1994) usability heuristics and our own Maze usability test results:</p>
      <ul>
        <li><strong>Visibility of system status:</strong> a progress bar shows your step within each section, and My Progress shows what you've finished.</li>
        <li><strong>Match with the real world and help:</strong> technical terms can be tapped for a plain-English definition, and every term is in the Glossary.</li>
        <li><strong>Consistency:</strong> the same header, navigation and page layout appear on every screen.</li>
        <li><strong>Error prevention and recovery:</strong> Plan My PC catches incompatible parts and offers a one-click fix, and every activity explains wrong answers.</li>
        <li><strong>User control:</strong> you can jump to any section, go back a step, retake activities, close pop-ups by clicking outside them, and reset your progress.</li>
      </ul>

      <h2>Report a problem</h2>
      <p>If something doesn't work or is hard to use, including with assistive technology, contact Group 3 through the ENGH 388 course page and tell us the page name and what happened.</p>`,

    references: `
      <p class="eyebrow">Sources</p>
      <h1>References</h1>
      <p class="lead">Sources for the instructional content, usability and accessibility guidance, and the December 2026 example prices.</p>

      <h2>Instructional and technical sources</h2>
      <ul class="ref-list">
        <li>Clark, R. C., &amp; Mayer, R. E. (2016). <em>E-learning and the science of instruction: Proven guidelines for consumers and designers of multimedia learning</em> (4th ed.). Wiley.</li>
        <li>Intel. (n.d.). <em>How to build a gaming PC</em>. <a href="https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html" target="_blank" rel="noopener">https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html</a></li>
        <li>Microsoft. (n.d.). <em>Download Windows 11</em>. <a href="https://www.microsoft.com/en-us/software-download/windows11" target="_blank" rel="noopener">https://www.microsoft.com/en-us/software-download/windows11</a></li>
        <li>MSI. (2025). <em>How to build a PC: A complete how-to PC building guide for beginners</em> [Ebook]. <a href="https://download-2.msi.com/archive/mnu_exe/pdf/2025/2025_YesWeBuild_Ebook.pdf" target="_blank" rel="noopener">https://download-2.msi.com/archive/mnu_exe/pdf/2025/2025_YesWeBuild_Ebook.pdf</a></li>
        <li>Nielsen, J. (1994, April 24). <em>10 usability heuristics for user interface design</em>. Nielsen Norman Group. <a href="https://www.nngroup.com/articles/ten-usability-heuristics/" target="_blank" rel="noopener">https://www.nngroup.com/articles/ten-usability-heuristics/</a></li>
        <li>PCPartPicker. (n.d.). <em>PCPartPicker</em>. <a href="https://pcpartpicker.com/" target="_blank" rel="noopener">https://pcpartpicker.com/</a></li>
        <li>World Wide Web Consortium. (2023). <em>Web content accessibility guidelines (WCAG) 2.2</em>. <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">https://www.w3.org/TR/WCAG22/</a></li>
      </ul>

      <h2>December 2026 price and market sources</h2>
      <ul class="ref-list">
        <li>Jakobi, A. (2026, December 6). <em>DDR5 RAM stays near $440 as TrendForce sees 2028 drop</em>. Notebookcheck. <a href="https://www.notebookcheck.net/DDR5-RAM-stays-near-440-as-TrendForce-sees-2028-drop.1470130.0.html" target="_blank" rel="noopener">https://www.notebookcheck.net/DDR5-RAM-stays-near-440-as-TrendForce-sees-2028-drop.1470130.0.html</a></li>
        <li>PC Build Helper. (2026, November 29). <em>Is a prebuilt cheaper than building a PC? 2026 math</em>. <a href="https://www.pcbuildhelper.com/article/is-a-prebuilt-cheaper-than-building-2026" target="_blank" rel="noopener">https://www.pcbuildhelper.com/article/is-a-prebuilt-cheaper-than-building-2026</a></li>
        <li>PC Gamer. (2026, December 1). <em>Graphics card price watch: We're tracking the lowest prices and the best GPU deals for Nvidia, AMD, and Intel cards</em>. <a href="https://www.pcgamer.com/best-graphics-card-deals-today" target="_blank" rel="noopener">https://www.pcgamer.com/best-graphics-card-deals-today</a></li>
        <li>Roth, D. (2026, December 7). <em>Is it cheaper to build a PC? RTX 5080 now $2,093</em>. Shattered. <a href="https://shattered.io/is-it-cheaper-to-build-a-pc-vs-prebuilt-rtx-5080-2093-dec-7/" target="_blank" rel="noopener">https://shattered.io/is-it-cheaper-to-build-a-pc-vs-prebuilt-rtx-5080-2093-dec-7/</a></li>
        <li>Shattered. (2026, December 3). <em>16GB vs 32GB RAM: $239 vs $439 on DDR5-6000</em>. <a href="https://shattered.io/16gb-vs-32gb-ram-ddr5-6000-239-vs-439-ddr4-104-vs-189-dec-3/" target="_blank" rel="noopener">https://shattered.io/16gb-vs-32gb-ram-ddr5-6000-239-vs-439-ddr4-104-vs-189-dec-3/</a></li>
        <li>Tom's Hardware. (2026, July 29). <em>State of play: SSD pricing one year into the AI component crisis</em>. <a href="https://www.tomshardware.com/pc-components/ssds/state-of-play-ssd-pricing-one-year-into-the-ai-component-crisis-220-percent-price-increases-are-crippling-the-diy-market" target="_blank" rel="noopener">https://www.tomshardware.com/pc-components/ssds/state-of-play-ssd-pricing-one-year-into-the-ai-component-crisis-220-percent-price-increases-are-crippling-the-diy-market</a></li>
        <li>Tom's Hardware. (2026, November 20). <em>Best PC builds for gaming 2026</em>. <a href="https://www.tomshardware.com/best-picks/best-pc-builds-gaming" target="_blank" rel="noopener">https://www.tomshardware.com/best-picks/best-pc-builds-gaming</a></li>
        <li>Tom's Hardware. (2026, November 29). <em>The lowest priced CPUs in 2026</em>. <a href="https://www.tomshardware.com/gift-guides-seasonal-sales/lowest-cpu-prices-2026" target="_blank" rel="noopener">https://www.tomshardware.com/gift-guides-seasonal-sales/lowest-cpu-prices-2026</a></li>
        <li>Wccftech. (2026, August 14). <em>Micro Center bundles Core Ultra 5 250K Plus with a motherboard and 32 GB RAM so you can save $270</em>. <a href="https://wccftech.com/micro-center-bundles-core-ultra-5-250k-plus-with-a-motherboard-and-32-gb-ram-so-you-can-save-270/" target="_blank" rel="noopener">https://wccftech.com/micro-center-bundles-core-ultra-5-250k-plus-with-a-motherboard-and-32-gb-ram-so-you-can-save-270/</a></li>
      </ul>
      <p>Prices are snapshots from the dates shown and change quickly. Always check current prices before you buy.</p>`
  };
})();
