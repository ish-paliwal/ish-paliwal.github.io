/*
  ALL SITE COPY LIVES HERE.
  Anything starting with "PLACEHOLDER" or wrapped in [BRACKETS] is a stand-in —
  replace it with the real thing. Leave a link's href as "" to show it as "coming soon".
*/
window.SITE = {
  // Hero tag box (shown uppercase, after a "// ")
  tagline: "Creating at the boundary between hardware and software",

  // type = small label on the card; status shows in the blueprint box; bullets are optional highlights.
  // Leave links as [] (or a link's href as "") until there's something to point to.
  projects: [
    {
      id: "PRJ-01",
      title: "Raspberry Pi Controlled Car",
      type: "PERSONAL PROJECT",
      year: "2024 – 2025",
      status: "COMPLETE",
      desc: "A remote-controlled car driven by a Raspberry Pi, with a live camera feed over the web and an offline joystick controller.",
      bullets: [
        "Raspberry Pi + L298N motor controller driving two DC motors",
        "Python Flask web server streaming camera footage for remote control",
        "HC-SR04 ultrasonic sensor with a custom voltage divider for object detection",
        "nRF24L01 2.4 GHz link to an Arduino joystick: low-latency offline control, ~10 m range"
      ],
      stack: ["Raspberry Pi", "Python", "Flask", "Arduino"],
      links: []
    },
    {
      id: "PRJ-02",
      title: "Buck Converter PCB",
      type: "ECE 402 COURSE PROJECT",
      year: "2026",
      status: "COMPLETE",
      desc: "Designed the schematic for and assembled a buck converter PCB, then characterized it on the bench.",
      bullets: [
        "MOSFET power stage, gate driver, LC filter, and op-amp circuit",
        "Recorded switching and output waveforms at 50–100 kHz across PWM duty cycles",
        "Tested op-amp operation at 5 V and 16 V inputs; calculated load currents from amplifier measurements"
      ],
      stack: ["PCB design", "Power electronics", "MOSFET", "Op-amp"],
      links: []
    }
  ],

  experience: [
    {
      dates: "JUN 2026 — AUG 2026",
      role: "Laboratory Assistant",
      org: "Newpark Drilling Fluids",
      bullets: [
        "Designed a data visualization tool for 5 scientists by standardizing an Excel data-entry template with VBA, connecting it to an auto-refreshing Power BI dashboard through Power Query, and reducing manual data processing and analysis from 1 hour to under 20 minutes.",
        "Developed a self-service macro-enabled Excel template for specialized laboratory testing equipment that converts raw instrument output into report-ready charts and summary tables; adopted by all 5 technicians and reduced reporting time from 20 to 5 minutes.",
        "Led the redesign of laboratory chemical inventory for 1,000+ chemicals by standardizing identification and color-coded storage systems, eliminating mislabeling errors."
      ]
    }
  ],

  // Shown as a bill of materials. prefix = reference designator letter.
  skills: [
    { group: "PROGRAMMING", prefix: "P", items: ["Assembly", "Python", "R", "SQL", "SystemVerilog"] },
    { group: "DATA ANALYSIS", prefix: "D", items: ["Power BI", "Tableau", "Excel", "VBA"] },
    { group: "ENGINEERING", prefix: "E", items: ["CAD", "Soldering", "KiCAD", "SPICE"] },
    { group: "BUILD & FAB", prefix: "B", items: ["Raspberry Pi", "Arduino", "PCB assembly", "Manual lathe & bandsaw", "CNC machining"] }
  ],

  about: {
    bio: [
      "Hi, I'm Ishan, an Electrical and Computer Engineering student at UT Austin. I create at the boundary between hardware design and software architecture. I build systems engineered for speed, efficiency, and real-world impact: PCBs, design validation, embedded, FPGAs and more.",
      "In my free time I enjoy playing sports especially basketball and pickleball, exploring the outdoors, trying new food, and watching bollywood movies."
    ],
    spec: [
      ["NAME", "Ishan Paliwal"],
      ["SCHOOL", "The University of Texas at Austin"],
      ["MAJOR", "Electrical & Computer Engineering"],
      ["GRAD", "2029"],
      ["BASE", "Austin, TX"]
    ]
  },

  contact: [
    { label: "EMAIL",    text: "ish.paliwal@gmail.com", href: "mailto:ish.paliwal@gmail.com?subject=Hello%20from%20your%20website" },
    { label: "UT EMAIL", text: "ish.paliwal@utexas.edu", href: "mailto:ish.paliwal@utexas.edu?subject=Hello%20from%20your%20website" },
    { label: "GITHUB",   text: "GITHUB.COM/ISH-PALIWAL", href: "https://github.com/ish-paliwal" },
    { label: "LINKEDIN", text: "LINKEDIN.COM/IN/ISHAN-PALIWAL", href: "https://linkedin.com/in/ishan-paliwal/" },
    { label: "RESUME",   text: "RESUME", href: "media/Ishan_Paliwal_Resume.pdf" }
  ]
};
