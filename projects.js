// EDIT ME. Anything in [BRACKETS] is a placeholder. Only add numbers you can prove.
const COPY = {
  serious: {
    pill: "Currently building: Slabsitter pilots",
    lead: "I build robots that look after people at home, and I'm taking them from science fair to real customers.",
    sub: "Class of 2028, Irving, Texas. Computer engineering and robotics.",
    tlH: "Five years of robots",
    tlSub: "The same question each time: who needs help at home?",
    projectsH: "Projects",
    usersH: "Real users",
    brokeH: "Things that broke",
    wordsH: "Words and languages",
    peopleH: "People I work with",
    about: "I started building robots for people who need help at home, and I keep going because each one teaches me what the next one should do better.",
  },
  casual: {
    pill: "Currently breaking & fixing: Slabsitter",
    lead: "I build robots that look after people at home—mostly because I kept wondering what happens if I wire enough stuff together and refuse to quit.",
    sub: "Irving, TX · Class of 2028 · Robots, North Texas clay soil, and way too much CAD.",
    tlH: "Five years of building things",
    tlSub: "Same obsession every year: who needs help at home?",
    projectsH: "Stuff I've built",
    usersH: "People actually using this",
    brokeH: "Stuff that broke (mostly on purpose)",
    wordsH: "Off the workbench",
    peopleH: "People I build with",
    about: "I started building robots in 7th grade and somehow never stopped. When I'm not fighting ROS or a 3D printer, I'm writing novels (published one in 2024), messing with languages, or running school announcements and Toastmasters.",
  }
};

const PROJECTS = [
  {
    year: "7th grade", title: "CopBot", tag: "School security robot",
    blurb: "A Raspberry Pi robot that spots intruders and weapons and streams video to responders.",
    blurbCasual: "My first real build: a Raspberry Pi on wheels trying to spot threats before anyone else could.",
    problem: "Schools need faster warning of security threats.",
    built: "Raspberry Pi, Python and OpenCV. Face recognition at 99.38% accuracy and a DNN weapon detector at 90% for guns, rifles and knives, with live video and two-way communication.",
    broke: "[ADD: one thing that failed and how you fixed it]",
    result: "State science fair 3rd place (TXSEF) and regional 2nd place (DRSEF)."
  },
  {
    year: "8th grade", title: "AssistBot", tag: "Companion robot for older adults",
    blurb: "A ROS robot that checks on seniors living alone and calls for help.",
    blurbCasual: "A ROS companion robot built to check in on seniors—and actually call for help if something goes wrong.",
    problem: "Seniors and stroke or aphasia patients who live alone can go hours without anyone knowing they need help.",
    built: "ROS, LiDAR mapping, a depth camera and a Raspberry Pi. It does wellness checks with face recognition, speaks questions, has non-verbal emergency buttons and places emergency calls with the Twilio API. Alexa handles medication reminders, stories and jokes.",
    broke: "[ADD]",
    result: "State science fair 1st place (TXSEF), regional 1st (DRSEF), and a Raspberry Pi Foundation feature."
  },
  {
    year: "9th grade", title: "CHIMERA", tag: "Multi-role home robot",
    blurb: "One robot, four jobs: day caretaker, night guard, tutor and playmate.",
    blurbCasual: "Tried cramming four different jobs into one robot. It was ambitious. I learned a lot.",
    problem: "One family robot should cover care, safety and company.",
    built: "Ubuntu 22.04, ROS2 on a Raspberry Pi 4B, Arduino motor control, LiDAR and IMU for mapping, a depth camera, face recognition and a Gemini voice assistant for emotional support.",
    broke: "[ADD]",
    result: "Regional honorable mention and the Terracon engineering award."
  },
  {
    year: "10th grade", title: "Sensory fidget ring", tag: "Assistive design",
    blurb: "A quiet print-in-place ring for autistic and neurodivergent users.",
    blurbCasual: "A silent fidget ring I taught myself Fusion 360 to make—because loud plastic toys are the worst.",
    problem: "Most fidget toys are loud or bright. My younger sibling and many adults need something discreet.",
    built: "Self-taught Fusion 360. A 0.2 mm gap between the bands lets it spin after printing as one piece, with 20 rounded ridges.",
    broke: "My two-material design with a flexible outer ring printed badly and was too bulky, so I rebuilt it in one material. That cut the prototype's bulk by 42%.",
    result: "A working ring tested during timed school assignments."
  },
  {
    year: "11th grade", title: "Slabsitter", tag: "Foundation protection system",
    blurb: "An automatic watering system that keeps soil moisture steady around a house slab.",
    blurbCasual: "Keeping North Texas clay soil from cracking house foundations, for under $150.",
    problem: "North Texas clay soil swells and shrinks, which can crack foundations.",
    built: "A soil moisture probe, Wi-Fi gateway, relay, solenoid valve and drip array in a 3D-printed enclosure, for under $150. A cloud pipeline holds watering when rain is forecast, and homeowners get a web portal.",
    broke: "[ADD: a bug or failed trial]",
    result: "Five controlled trials: 100% trigger reliability and +40.6% moisture gain versus 0.0% for the control. Next: [ADD pilots, customers]."
  },
  {
    year: "11th grade", title: "General-purpose robot", tag: "Robot for local businesses",
    blurb: "One programmable robot for security, delivery and other jobs.",
    blurbCasual: "One flexible robot so small businesses don't have to buy five different ones.",
    problem: "Small businesses can't afford a different robot for each task.",
    built: "[ADD: platform, sensors, software stack]. Documented on GitHub: [ADD link].",
    broke: "[ADD]",
    result: "[ADD: number of businesses and what the pilots showed]. Only write what is true."
  },
  {
    year: "2026", title: "Itchy Casts", tag: "Patent pending, co-inventor",
    blurb: "A medical cast that uses cooling water and gentle vibration to relieve itching.",
    blurbCasual: "A patent-pending cast that stops people from shoving coat hangers down their arm.",
    problem: "Many cast patients get itching that makes them scratch with unsafe objects.",
    built: "Team project at DiscoverSTEM with 5 other students and two mentors: internal water cooling, coin vibration motors and motorized air dampers.",
    broke: "[ADD: what your team changed]",
    result: "Patent pending."
  }
];

const BROKE = [
  "My fidget ring's two-material design failed, and the one-material redesign was better.",
  "My chitosan implant-coating paper was rejected by a journal. [ADD what you changed and where it goes next.]",
  "[ADD a Slabsitter or robot failure and what you learned.]"
];

const USERS = [
  { h: "Slabsitter", t: "[ADD: pilots, homeowners, companies. Number and a short quote.]" },
  { h: "Robot pilots", t: "[ADD: number of businesses and what they used it for.]" },
  { h: "Students taught", t: "[ADD: number of students taught at DiscoverSTEM and the Robotics Club.]" }
];

const WORDS = [
  { h: "Whispers of the Erased", t: "A novel I wrote during NaNoWriMo and published on Amazon in 2024. It's about memory, identity and secrets. [ADD link]" },
  { h: "Languages", t: "English, Urdu, Arabic (Modern Standard), Spanish, and I understand Punjabi. [ADD test scores when you have them.]" }
];

const PEOPLE = [
  { h: "Robotics Club", t: "President. We build for the American Rocketry Competition and teach younger students. [ADD result]" },
  { h: "DiscoverSTEM", t: "Assistant mentor, teaching leadership and entrepreneurship to teens." },
  { h: "Toastmasters and school", t: "Treasurer at Futurestars Toastmasters; lead writer on the school Announcements Crew." }
];

const AWARDS = [
  { y: "2026", n: "DRSEF 4th prize, Microbiology", o: "Dallas Regional Science and Engineering Fair", w: "Chitosan implant coating" },
  { y: "2026", n: "Patent pending", o: "DiscoverSTEM", w: "Itchy Casts, co-inventor" },
  { y: "2026", n: "AP Scholar Award", o: "College Board", w: "Scores of 3 or higher on 3+ exams" },
  { y: "2025", n: "DRSEF honorable mention and Terracon Engineering Excellence Award", o: "DRSEF", w: "CHIMERA" },
  { y: "2024", n: "TXSEF 1st place, Robotics and Intelligent Machines", o: "Texas Science and Engineering Fair", w: "AssistBot, with a $500 ExxonMobil award" },
  { y: "2024", n: "DRSEF 1st place and Texas Instruments Best Engineering Project", o: "DRSEF", w: "AssistBot" },
  { y: "2023", n: "TXSEF 3rd place and DRSEF 2nd place", o: "TXSEF and DRSEF", w: "CopBot" }
];
