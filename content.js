/*
  ALL SITE COPY LIVES HERE.
  Anything starting with "PLACEHOLDER" or wrapped in [BRACKETS] is a stand-in —
  replace it with the real thing. Leave a link's href as "" to show it as "coming soon".
*/
window.SITE = {
  // Home page cards: one per category, linking to projects.html?c=<slug>, which lists its projects.
  projectCategories: [
    { slug: "personal", title: "Personal projects", cta: "View personal projects" },
    { slug: "course",   title: "Course projects",   cta: "View course projects" }
  ],

  // category = slug of one of the categories above; it decides which list the project appears in.
  // desc     = short description; kept here but not shown on the site for now.
  // Each project gets its own page at project.html?p=<slug> (clicking the card opens it).
  // type = small label; bullets = highlights; links = [] until there's something to point to.
  // writeup  = paragraphs for the project page, e.g. ["First paragraph.", "Second paragraph."]
  // gallery  = photos, e.g. [{ src: "media/projects/<slug>/photo-1.jpg", alt: "What the photo shows", caption: "Optional caption" }]
  // Leave writeup and gallery empty to show "coming soon" placeholders.
  projects: [
    {
      id: "PRJ-01",
      slug: "raspberry-pi-car",
      category: "personal",
      title: "Raspberry Pi Controlled Car",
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
      stack: ["Raspberry Pi", "Python", "Flask", "Arduino"],
      links: [],
      writeup: [],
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
      stack: ["PCB design", "Power electronics", "MOSFET", "Op-amp"],
      links: [],
      writeup: [],
      gallery: []
    }
  ],

  experience: [
    {
      dates: "Jun 2026 — Aug 2026",
      role: "Laboratory Assistant",
      org: "Newpark Drilling Fluids",
      bullets: [
        "Designed a data visualization tool for 5 scientists by standardizing an Excel data-entry template with VBA, connecting it to an auto-refreshing Power BI dashboard through Power Query, and reducing manual data processing and analysis from 1 hour to under 20 minutes.",
        "Developed a self-service macro-enabled Excel template for specialized laboratory testing equipment that converts raw instrument output into report-ready charts and summary tables; adopted by all 5 technicians and reduced reporting time from 20 to 5 minutes.",
        "Led the redesign of laboratory chemical inventory for 1,000+ chemicals by standardizing identification and color-coded storage systems, eliminating mislabeling errors."
      ]
    }
  ],

  // Skill groups, shown as chips.
  skills: [
    { group: "Programming", items: ["Assembly", "Python", "R", "SQL", "SystemVerilog"] },
    { group: "Data analysis", items: ["Power BI", "Tableau", "Excel", "VBA"] },
    { group: "Engineering", items: ["CAD", "Soldering", "KiCAD", "SPICE"] },
    { group: "Build & fabrication", items: ["Raspberry Pi", "Arduino", "PCB assembly", "Manual lathe & bandsaw", "CNC machining"] }
  ],

  about: {
    bio: [
      "ECE student creating at the boundary between hardware design and software architecture. I build systems engineered for speed, efficiency, and real-world impact: PCBs, design validation, embedded, FPGAs and more.",
      "In my free time I enjoy playing sports especially basketball and pickleball, exploring the outdoors, trying new food, and watching bollywood movies."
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
