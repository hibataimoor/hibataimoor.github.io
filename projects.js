// EDIT ME. Anything in [BRACKETS] is a placeholder. Only add numbers you can prove.
const COPY = {
  serious: {
    pill: "In progress: Slabsitter & unnamed autonomous robot",
    lead: "I build robots to explore problems, test ideas in hardware, and learn through the process of building.",
    sub: "Class of 2028, Irving, Texas. Mechanical, computer engineering, and robotics.",
    tlH: "Builds and experiments",
    tlSub: "Following questions in hardware, software, and design.",
    projectsH: "Projects",
    usersH: "Field & real-world testing",
    brokeH: "Things that broke",
    wordsH: "Words and languages",
    peopleH: "People I build with",
    about: "I build robots to figure out how systems behave in the real world—wiring sensors, testing control logic, seeing where designs fail, and iterating. Outside of engineering, I write, work across languages, and participate in clubs and community activities.",
  },
  casual: {
    pill: "Tinkering on: Slabsitter & an unnamed autonomous robot",
    lead: "I build robots mostly because I enjoy the process—asking weird questions, wiring things up, and seeing what actually works in the real world.",
    sub: "Irving, TX · Class of 2028 · Process over trophies.",
    tlH: "Five years of building things",
    tlSub: "Less about winning, more about figuring things out.",
    projectsH: "Stuff I've built",
    usersH: "Real-world tests",
    brokeH: "Things that broke",
    wordsH: "Off the workbench",
    peopleH: "People I build with",
    about: "I don't really build to win—I build because I get curious about a problem and want to experience the whole messy process of solving it. Most of my projects start with a sketch, hit a few setbacks, and turn into something I didn't expect. Outside of hardware, I write (published a novel in 2024), speak/study four languages plus understand Punjabi, and spend time with Toastmasters and school announcements—always trying to get the job done.",
  }
};

const PROJECTS = [
  {
    year: "7th grade", id: "copbot", title: "CopBot", tag: "School security robot",
    blurb: "A Raspberry Pi robot using AI facial recognition and DNN weapon detection to spot intruders and stream live video.",
    blurbCasual: "My first real build: a Raspberry Pi robot trying to spot threats and stream video without crashing mid-demo.",
    block: { Stack: "Raspberry Pi, Python, OpenCV, ImageMagick", Accuracy: "99.38% face · 90% weapon DNN" },
    problem: "Schools need faster warning of security threats and immediate situational awareness for responders.",
    built: "Raspberry Pi board running Python, OpenCV, and ImageMagick. Integrated AI facial recognition (99.38% accuracy) for intruder detection and a Deep Neural Network (DNN) weapon detector (90% accuracy for guns, rifles, and knives), paired with live video streaming and 2-way communication.",
    broke: "[ADD: one thing that failed and how you fixed it]",
    result: "State science fair 3rd place (TXSEF) and regional 2nd place (DRSEF)."
  },
  {
    year: "8th grade", id: "assistbot", title: "AssistBot", tag: "Companion robot for older adults",
    blurb: "A ROS robot with LiDAR and depth vision that checks on seniors living alone and places emergency calls.",
    blurbCasual: "A ROS companion robot built to check in on seniors living alone—and actually call for help as soon as it's needed.",
    block: { Stack: "ROS, LiDAR, Depth Cam, Raspberry Pi", Comms: "Twilio API + Alexa API" },
    problem: "Seniors and stroke or aphasia patients living alone can go hours without anyone knowing they need help.",
    built: "ROS-based companion robot with LiDAR mapping, depth camera vision, and a Raspberry Pi. Runs autonomous wellness checks with facial recognition and text-to-speech inquiries, includes physical non-verbal distress buttons, places emergency calls via the Python Twilio API, and uses Alexa APIs for medication reminders, appointments, stories, and jokes.",
    broke: "[ADD: one thing that failed and how you fixed it]",
    result: "TXSEF 1st place ($500 ExxonMobil award), DRSEF 1st place, TI Best Engineering Project, and a Raspberry Pi Foundation feature.",
    links: [{ label: "Raspberry Pi Feature", url: "https://www.raspberrypi.com/news/do-you-know-a-young-person-who-could-enter-this-years-coolest-projects/" }]
  },
  {
    year: "9th grade", id: "chimera", title: "CHIMERA", tag: "Multi-role home robot",
    blurb: "One Ubuntu/ROS2 robot covering daytime caretaking, night security, tutoring, and companionship.",
    blurbCasual: "One robot trying to handle four different jobs at once. Definitely an ambitious detour.",
    block: { Stack: "Ubuntu 22.04, ROS2, Pi 4B, Arduino", Sensors: "LiDAR, IMU, Depth Cam, Gemini AI" },
    problem: "Families shouldn't need separate machines for elderly care, home security, tutoring, and companionship.",
    built: "Ubuntu 22.04 with Python and ROS2 on a Raspberry Pi 4B, Arduino motor control, LiDAR and IMU mapping, and wireless teleoperation. Combines daytime wellness/medication reminders, night intruder detection and alerts, tutoring, and Gemini AI voice assistance with facial recognition and depth vision.",
    broke: "[ADD: one thing that failed and how you fixed it]",
    result: "DRSEF honorable mention and Terracon Engineering Excellence Award."
  },
  {
    year: "10th grade", id: "chitosan-coating", title: "Chitosan Implant Coating", tag: "Biomedical research (group project)",
    blurb: "A natural, non-antibiotic coating using chitosan and essential oils to prevent orthopedic implant infections.",
    blurbCasual: "A detour into biomedical engineering—testing natural plant oils to keep bacteria off metal implants.",
    block: { Method: "Dip-coating on steel & titanium", Validation: "0.5 McFarland ZOI + SEM" },
    problem: "Biofilm-forming bacteria (S. epidermidis and E. coli) cause dangerous infections on orthopedic implants.",
    built: "Formulated a chitosan + essential oil coating (clove, oregano, cinnamon) applied via dip-coating onto stainless steel and titanium. Tested antibacterial efficacy using zone of inhibition (ZOI) assays standardized to 0.5 McFarland turbidity (up to 20 mm ZOI with 2% clove oil) and verified coating integrity with Scanning Electron Microscopy (SEM).",
    broke: "[ADD: what you'd change or what failed during testing]",
    result: "DRSEF 4th place, Microbiology."
  },
  {
    year: "10th grade", id: "fidget-ring", title: "Sensory Fidget Ring", tag: "MYP Personal Project",
    blurb: "A discreet, quiet print-in-place mechanical fidget ring designed in Fusion 360 for autism and neurodivergence awareness.",
    blurbCasual: "A quiet print-in-place ring I taught myself Fusion 360 to make, because most fidget toys are way too loud.",
    block: { CAD: "Fusion 360 (self-taught)", Clearance: "0.2 mm print-in-place, 20 ridges" },
    problem: "Most fidget toys are loud or distracting. My younger sibling and many adults need something quiet and discreet.",
    built: "Modeled a print-in-place ring in Fusion 360 with a 0.2 mm clearance gap between bands so it spins as a single printed piece, featuring 20 rounded ridges.",
    broke: "My two-material design with a flexible outer ring printed badly and was too bulky, so I rebuilt it in one material—cutting prototype bulk by 42%.",
    result: "Working prototype presented at the Uplift Personal Project Exhibition."
  },
  {
    year: "Active", id: "slabsitter", title: "Slabsitter", tag: "Closed-loop IoT foundation protection",
    blurb: "An autonomous soil-moisture system (<$150 BOM) stabilizing North Texas clay around house slabs.",
    blurbCasual: "Ongoing work keeping North Texas clay soil steady around house slabs, using sensors, valves, and weather data.",
    block: { BOM: "< $150 (PETG enclosure)", Stack: "915 MHz WH51, GW1100, Make.com, Vercel" },
    problem: "North Texas shrink-swell clay soils shift with moisture changes, putting residential slabs at risk of cracking.",
    built: "Closed-loop IoT system using a 915 MHz dielectric soil moisture probe (WH51), Wi-Fi gateway (GW1100), dry-contact relay, 12V solenoid valve, and 25 PSI drip array in a custom 3D-printed PETG enclosure. Holds soil in the 20%–35% equilibrium zone via a Make.com, Google Sheets, and Vercel homeowner portal with >40% rain-forecast holds and corner-to-corner tilt tracking.",
    broke: "[ADD: a recent bug, sensor quirk, or hardware snag and what it taught you]",
    result: "5 controlled trials on local Rader sandy loam: 100% trigger reliability (+40.6% avg moisture gain vs. 0.0% control). 1st place at school; advancing to Uplift Charter Science Fair, DRSEF, and preparing provisional patent."
  },
  {
    year: "Active", id: "unnamed-autonomous-robot", title: "Unnamed Autonomous Robot", tag: "Work in progress",
    blurb: "An adaptable autonomous robot built from scratch for real-world tasks like security, delivery, and shelving.",
    blurbCasual: "No name yet because I'm still figuring out what it's becoming—currently 49% planned, 51% trial and error.",
    block: { Status: "In progress (GitHub + Docs)", Applications: "Security, food service, shelving" },
    problem: "Small businesses can't afford separate single-purpose robots for every repetitive task.",
    built: "Designing a general-purpose autonomous robot from scratch that can be reprogrammed across tasks, documented on GitHub and Docs. [ADD: current hardware/sensor stack].",
    broke: "[ADD: something that went sideways during testing]",
    result: "Local businesses have expressed interest in exploring real-world pilot testing."
  },
  {
    year: "2026", id: "itchy-casts", title: "Itchy Casts", tag: "Patent pending, co-inventor",
    blurb: "A medical cast using internal water cooling, vibration, and motorized air dampers to relieve itching safely.",
    blurbCasual: "A patent-pending cast built with a team to give people real relief from itching inside a cast.",
    block: { Role: "Co-inventor (DiscoverSTEM)", Tech: "Water cooling, coin motors, air dampers" },
    problem: "Cast patients frequently experience severe itching that leads them to scratch with unsafe objects.",
    built: "Team project at DiscoverSTEM with 5 other students and 2 mentors integrating internal water cooling, coin vibration motors, and motorized air dampers.",
    broke: "[ADD: what your team changed during prototyping]",
    result: "Patent pending."
  }
];

const BROKE = [
  "My fidget ring's two-material design printed badly and felt too bulky—rebuilding it in one material cut bulk by 42%.",
  "My chitosan implant-coating paper was rejected by a journal. [ADD what you changed and where it goes next.]",
  "[ADD a Slabsitter or autonomous robot failure and what you learned.]"
];

const USERS = [
  { h: "Slabsitter", t: "5 controlled trials on Rader sandy loam: 100% trigger reliability (+40.6% avg moisture gain vs. 0.0% control). Next: pitching Texas foundation repair companies & homeowner groups." },
  { h: "Robot pilots", t: "Local businesses have expressed interest in real-world testing for security, food service, and shelving tasks." },
  { h: "Students taught", t: "Led weekly engineering & coding workshops (10 hrs/wk) for ages 5–10 at Young Engineers E², plus mentoring teens at DiscoverSTEM and Robotics Club." }
];

const WORDS = [
  { h: "Whispers of the Erased", t: "A mystery/fiction novel I wrote during NaNoWriMo and self-published on Amazon in 2024—about memory, identity, loss, and secret truths. [ADD link]" },
  { h: "Languages & writing", t: "English, Urdu, Arabic (Modern Standard), Spanish, and I understand Punjabi. Also applied to Scholastic Art & Writing Awards (Poetry)." }
];

const PEOPLE = [
  { h: "Robotics Club (President)", t: "Competing in the American Rocketry Competition, running youth workshops, and building small-team projects (RC cars, student ID readers, singing -grams delivery)." },
  { h: "DiscoverSTEM (Assistant Mentor)", t: "Teaching leadership and entrepreneurship to teens—public speaking, negotiation, and nonverbal communication." },
  { h: "Toastmasters & Announcements", t: "Treasurer & Co-President at Futurestars Toastmasters (2nd place Humorous Speech); Lead Writer overseeing school broadcast scripts and crew." }
];

const AWARDS = [
  { y: "2026", n: "1st Place, 11th & 12th Grade Science Fair", o: "Uplift North Hills", w: "Slabsitter" },
  { y: "2026", n: "DRSEF Beal Bank 4th Prize, Microbiology", o: "Dallas Regional Science and Engineering Fair", w: "Chitosan–essential oil implant coating" },
  { y: "2026", n: "Patent Pending", o: "DiscoverSTEM", w: "Itchy Casts (co-inventor)" },
  { y: "2026", n: "AP Scholar Award", o: "College Board", w: "Scores of 3+ on 3+ AP exams" },
  { y: "2025", n: "DRSEF Honorable Mention & Terracon Award", o: "DRSEF", w: "CHIMERA (Engineering Excellence)" },
  { y: "2025", n: "ISNA Science Jummah Science Fair, 2nd Place", o: "ISNA", w: "Engineering / Research" },
  { y: "2025", n: "Bloomberg Finance Fundamentals", o: "Bloomberg", w: "Finance & markets certification" },
  { y: "2024", n: "TXSEF 1st Place & $500 ExxonMobil Award", o: "Texas Science and Engineering Fair", w: "AssistBot (Robotics & Intelligent Machines)" },
  { y: "2024", n: "DRSEF 1st Place & TI Best Engineering Project", o: "DRSEF", w: "AssistBot" },
  { y: "2024", n: "Raspberry Pi Foundation Feature", o: "Raspberry Pi Foundation", w: "AssistBot (Coolest Projects)" },
  { y: "2024", n: "ISNA Science Jummah Science Fair, 1st Place", o: "ISNA", w: "Engineering / Research" },
  { y: "2023", n: "TXSEF 3rd Place & DRSEF 2nd Place", o: "TXSEF & DRSEF", w: "CopBot" }
];
