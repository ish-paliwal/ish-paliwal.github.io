/*
  ALL SITE COPY LIVES HERE.
  Anything starting with "PLACEHOLDER" or wrapped in [BRACKETS] is a stand-in —
  replace it with the real thing. Leave a link's href as "" to show it as "coming soon".
*/
window.SITE = {
  // Home page cards: one per category, linking to projects.html?c=<slug>, which lists its projects.
  projectCategories: [
    { slug: "personal", title: "Personal projects", cta: "View personal projects",
      blurb: "A collection of personal projects I've worked on over the years." },
    { slug: "course",   title: "Course projects",   cta: "View course projects",
      blurb: "Projects I've collaborated on during my time at UT Austin." },
    { slug: "career",   title: "Career projects",   cta: "View career projects",
      blurb: "Brief descriptions of projects I've engineered while working in the industry." }
  ],

  // category = slug of one of the categories above; it decides which list the project appears in.
  // desc     = short description; kept here but not shown on the site for now.
  // Each project gets its own page at project.html?p=<slug> (clicking the card opens it).
  // type = small label; bullets = highlights; links = [] until there's something to point to.
  // overview = paragraphs for the project page's Overview; leave it out to show the bullets there instead
  // writeup  = paragraphs for the project page, e.g. ["First paragraph.", "Second paragraph."]
  // gallery  = photos, e.g. [{ src: "media/projects/<slug>/photo-1.jpg", alt: "What the photo shows", caption: "Optional caption" }]
  // Leave writeup and gallery empty to show "coming soon" placeholders.
  projects: [
    {
      id: "PRJ-01",
      slug: "raspberry-pi-car",
      category: "personal",
      title: "Raspberry Pi-Controlled Car",
      type: "Personal project",
      year: "2024 – 2025",
      status: "Complete",
      desc: "A remote-controlled car driven by a Raspberry Pi, with a live camera feed over the web and an offline joystick controller.",
      bullets: [
        "Raspberry Pi + L298N motor controller driving two DC motors",
        "Python Flask web server streaming camera footage for remote control",
        "HC-SR04 ultrasonic sensor with a custom voltage divider for object detection",
        "nRF24L01 2.4 GHz link to an Arduino joystick: low-latency offline control, ~10 m range"
      ],
      overview: [
        "This is a remote-controlled car that runs on a Raspberry Pi, with an L298N motor controller driving its two DC motors. A Python Flask web server streams the camera footage so I can drive it remotely, and an HC-SR04 ultrasonic sensor, wired through a voltage divider I built, detects objects. I can also drive it offline with an Arduino joystick, which talks to the car over an nRF24L01 2.4 GHz radio with low latency and a range of about 10\u00a0m."
      ],
      stack: ["Raspberry Pi", "Python", "Flask", "Arduino"],
      links: [],
      writeup: [
        "The goal for this project was to design and build an entry-level Raspberry Pi-controlled car. I wanted to be able to drive it two ways: over a network with a live view from the car, and offline with a handheld controller.",
        "The Raspberry Pi runs everything on the car, but its pins can't supply enough current to power motors directly. I used an L298N motor controller to drive the two DC motors based on signals from the Pi.",
        "For remote driving, I wrote a web server in Python with Flask and hosted it on the Pi. It streams footage from the car's camera, so I can see where I'm going while I drive.",
        "To detect objects, I added an HC-SR04 ultrasonic sensor, which measures distance by timing the echo of a sound pulse. The sensor sends its signal back at 5\u00a0V, but the Pi's pins are only rated for 3.3\u00a0V, so I built a voltage divider to bring it down to a safe level.",
        "The web server needs a network connection, so I also built an Arduino joystick controller for driving offline. It talks to the car through nRF24L01 2.4 GHz transceivers, responds quickly, and works from about 10\u00a0m away.",
        "This was my first engineering project, and the hardest part was debugging it. The biggest thing I learned was how much good wiring and good planning matter."
      ],
      gallery: []
    },
    {
      id: "PRJ-02",
      slug: "buck-converter-pcb",
      category: "course",
      title: "Buck Converter PCB",
      type: "ECE 402 course project",
      year: "2026",
      status: "Complete",
      desc: "Designed the schematic for and assembled a buck converter PCB, then characterized it on the bench.",
      bullets: [
        "MOSFET power stage, gate driver, LC filter, and op-amp circuit",
        "Recorded switching and output waveforms at 50–100 kHz across PWM duty cycles",
        "Tested op-amp operation at 5 V and 16 V inputs; calculated load currents from amplifier measurements"
      ],
      overview: [
        "This is a buck converter, a circuit that steps a higher DC voltage down to a lower one. I designed the schematic and the PCB, which has a MOSFET power stage, a gate driver, an LC filter, and an op-amp circuit. After assembling the board, I recorded its switching and output waveforms at 50–100\u00a0kHz with different PWM duty cycles. I also tested the op-amp circuit with 5\u00a0V and 16\u00a0V inputs and used its output to calculate the load current."
      ],
      stack: ["KiCad", "MOSFET", "Op-Amps", "Routing"],
      links: [],
      writeup: [
        "This was my final project for ECE 402. The goal was to design, build, and test a buck converter, which takes in one voltage and puts out a lower one. You can do that with a resistor divider too, but it wastes a lot of power as heat. A buck converter switches the input on and off instead, and in practice that can be over 90% efficient.",
        "The power stage has two CSD18534KCS N-channel MOSFETs and a TPS2832 gate driver that takes in a PWM signal. The MOSFETs take turns connecting the switching node to the input and to ground, which makes a square wave. A 100\u00a0µH inductor and a 1\u00a0µF capacitor then smooth it into a steady output. The duty cycle of the PWM signal sets the output voltage, so a 50% duty cycle should ideally give half the input.",
        "To measure the load current, I used a 0.5\u00a0Ω sense resistor and a TLV2372 op-amp. The voltage across the resistor is tiny, so the op-amp makes it 5 times bigger. I could then divide the op-amp's output by 5, and by the resistor value, to get the current.",
        "I designed the PCB myself in KiCad. It has two layers and 16 test points, which made it easy to probe the signals I cared about. I didn't really follow any routing principles when I laid it out. I just tried to make sure all of the nets were connected.",
        "A lab partner helped me solder and test the board. We did it in three stages so we could check each part before adding the next. First, we looked at the gate driver and switching waveforms on an oscilloscope. Then we added the output filter and compared the output at 50 and 100\u00a0kHz with 20% and 50% duty cycles. Last, we added the op-amp, connected a 10\u00a0Ω load, and calculated the load current with 5\u00a0V and 16\u00a0V inputs.",
        "With a 5\u00a0V input, the results were close to what we expected. The output averaged about 2.4\u00a0V at a 50% duty cycle and about 1\u00a0V at 20%, where the ideal values are 2.5\u00a0V and 1\u00a0V. Going from 50 to 100\u00a0kHz cut the output ripple by at least half. With the 10\u00a0Ω load, we calculated a current of 256\u00a0mA, and the theoretical value was 250\u00a0mA.",
        "The hardest part was figuring out how to route the board. Once I had the actual PCB in front of me, I realized I hadn't made the best choices. Next time, I'd plan the layout around good routing principles from the start. We also messed up some of the soldering, but I was able to fix it pretty easily.",
        "My biggest takeaway was that if you stick to the fundamentals and follow the right procedures, your design should work. I also learned to take current limits seriously in power electronics, because going over them can fry ICs and other components."
      ],
      gallery: [
        { src: "media/projects/buck-converter-pcb/board.jpg", alt: "Assembled green buck converter PCB with labeled test points, inductor, MOSFETs, screw terminals, a BNC connector for PWM input, and a yellow jumper wire", caption: "The assembled board" },
        { src: "media/projects/buck-converter-pcb/switching-waveforms.jpg", alt: "Oscilloscope screen showing two square waves at 50 kHz, one high while the other is low", caption: "Low (Yellow) and High (Blue) Gate Driver waveforms connecting MOSFETs" },
        { src: "media/projects/buck-converter-pcb/triangle-waveform.jpg", alt: "Oscilloscope screen showing a triangular waveform at 50 kHz with two time cursors", caption: "Output voltage ripple at 50 kHz with a 5 V input" }
      ]
    }
  ],

  experience: [
    {
      dates: "Jun 2026 – Aug 2026",
      role: "Laboratory Assistant",
      org: "Newpark Drilling Fluids",
      bullets: [
        "Designed a data visualization tool for 5 scientists by standardizing an Excel data-entry template with VBA and connecting it to an auto-refreshing Power BI dashboard through Power Query, reducing manual data processing and analysis from 1 hour to under 20 minutes.",
        "Developed a self-service, macro-enabled Excel template for specialized laboratory testing equipment that converts raw instrument output into report-ready charts and summary tables; it was adopted by all 5 technicians and reduced reporting time from 20 to 5 minutes.",
        "Led the redesign of the laboratory chemical inventory for 1,000+ chemicals by standardizing identification and color-coded storage systems, eliminating mislabeling errors."
      ]
    }
  ],

  // Skill groups, shown as chips.
  skills: [
    { group: "Programming", items: ["Assembly", "Python", "R", "SQL", "Verilog"] },
    { group: "Data analysis", items: ["Power BI", "Tableau", "Excel", "VBA"] },
    { group: "Engineering", items: ["CAD", "Soldering", "KiCad", "SPICE"] },
    { group: "Build & fabrication", items: ["Raspberry Pi", "Arduino", "PCB assembly", "Manual lathe & bandsaw", "CNC machining"] }
  ],

  about: {
    bio: [
      "ECE student creating at the boundary between hardware design and software architecture. My focus is building systems engineered for speed, efficiency, and real-world impact.",
      "In my free time, I enjoy playing sports (especially basketball and pickleball), exploring the outdoors, trying new food, and watching Bollywood movies."
    ],
    spec: [
      ["Name", "Ishan Paliwal"],
      ["School", "The University of Texas at Austin"],
      ["Major", "Electrical & Computer Engineering"],
      ["Graduation", "2029"],
      ["Based in", "Austin, TX"]
    ]
  },

  contact: [
    { label: "Email",    text: "ish.paliwal@gmail.com", href: "mailto:ish.paliwal@gmail.com?subject=Hello%20from%20your%20website" },
    { label: "UT email", text: "ish.paliwal@utexas.edu", href: "mailto:ish.paliwal@utexas.edu?subject=Hello%20from%20your%20website" },
    { label: "GitHub",   text: "github.com/ish-paliwal", href: "https://github.com/ish-paliwal" },
    { label: "LinkedIn", text: "linkedin.com/in/ishan-paliwal", href: "https://linkedin.com/in/ishan-paliwal/" },
    { label: "Resume",   text: "Resume (PDF)", href: "media/Ishan_Paliwal_Resume.pdf" }
  ]
};
