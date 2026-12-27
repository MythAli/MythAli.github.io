/*
All the text on the site that is about Ali lives in this file, so updating the site never requires
  touching a component. It includes:
  - profile: Name, introduction, and contact links
  - about: The story in the "About me" section, one paragraph per item
  - projects: The list of projects, in the order they show
  - experience and education: Jobs and degrees, newest first
  - skills: Grouped lists of tools

Anything written inside [square brackets] is a placeholder, and shows on the site with a dashed
  outline until it is replaced with real text.
*/

export const profile = {
  name: "Ali Dalloul",
  role: "Software engineer",
  intro:
    "I work across software engineering, from web apps and backend APIs to databases, cloud tools, and enterprise automation, and I pick up new fields quickly.",
  // Contact links. Leaving a url empty shows the label as a placeholder
  links: [
    { label: "Email", url: "mailto:adalloul-24@hotmail.com" },
    { label: "GitHub", url: "https://github.com/mythali" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ali-dalloul-457332216",
    },
    { label: "Résumé", url: "./Ali-Dalloul-Resume.pdf" }, // The file sits inside "public"
  ],
};

export const about = [
  "I have liked computers since I was a kid. The software made me curious about how it works under the hood, and the hardware had me opening computers up and replacing common parts.",
  "I got into programming while finishing my associate degree, and took a break from college to teach myself. An experienced cousin guided my first steps: what to focus on, and what not to waste time on. I started with HTML, CSS, and JavaScript, made small games with Phaser, then moved to React, Express, and PostgreSQL to build full-stack apps on my own.",
  "I got a job at Fannie Mae before I had a degree. It was full time, so I left to go back to college and finish.",
  "College brought more projects and more languages, including C, Java, and Python. The latest ideas I explored were functional programming in Racket and logic programming in Prolog, and in the last few months I have been learning to program with AI.",
  "I have now graduated, and I am looking for a software engineering job.",
];

/*
Each project can have these links, and a link that is left empty is hidden:
  - url: The live version, with urlNote as a short note under it. Its button says "Open the live
      site", unless urlLabel has a different text
  - codeUrl: The code on GitHub
  - page: The content of the project's own page on this site, which opens at "#/<id>". Its images sit
      inside "public/projects"
*/
export const projects = [
  {
    id: "gardensense",
    name: "GardenSense AI",
    summary:
      "Detects stress in garden plants from multispectral images, and reports it on a web dashboard.",
    context: "Senior design project, team of 6, Fall 2026",
    points: [
      "I built the software: the Python image analysis, the Node and Express backend, the PostgreSQL database, and the React dashboard.",
      "The analysis looks for disease in color photos, measures plant vigor in near-infrared, and checks how well the leaves cool themselves.",
      "At our final demo, it went from taking the photos to a verdict in under a minute.",
    ],
    tools: ["Python", "TFLite", "React", "Node", "Express", "PostgreSQL"],
    url: "",
    codeUrl: "https://github.com/MythAli/Gardensense",
    page: {
      image: {
        src: "./projects/gardensense-dashboard.webp",
        alt: "The GardenSense dashboard, with the overall health, the soil readings, and a grid of the last six captures from each camera",
        caption:
          "The dashboard during our final demo, watching a tomato plant.",
      },
      myPart:
        "GardenSense was built by a team of 6. I built the image analysis that looks for stress in the photos, the backend and database that receive and store everything, and the dashboard that shows how the plant is doing. My teammates built the device: its enclosure, filter wheel, lights, soil sensor, and the Raspberry Pi software that takes the photos.",
      sections: [
        {
          title: "Why look past color",
          text: "A leaf can look healthy in a normal photo while the plant is already struggling. Cameras that see this exist for farms, but the ones we compared cost thousands of dollars. We set out to build one for a garden with a budget of about $2,000.",
          images: [
            {
              src: "./projects/gardensense-setup.webp",
              alt: "The white camera enclosure on a tripod, pointing down at a small tomato plant and a white panel",
              caption: "The device above our tomato plant.",
            },
            {
              src: "./projects/gardensense-filter-wheel.webp",
              alt: "The open enclosure, showing a wheel that holds two round filters",
              caption: "The filter wheel inside it.",
            },
            {
              src: "./projects/gardensense-lights.webp",
              alt: "Bright LED boards lighting the tomato plant",
              caption: "Its lights, on during a test.",
            },
          ],
        },
        {
          title: "What it measures",
          items: [
            {
              name: "Disease, from the color photo",
              text: "SAM3 cuts out up to five leaves, and a TFLite model I trained checks each one. When the model isn't confident, the result says so.",
            },
            {
              name: "Vigor, from near-infrared and red edge",
              text: "Healthy leaves reflect these two kinds of light differently. The analysis finds the plant in the frame, corrects for the lighting with a white panel, and compares the result with the plant's own first seven readings.",
            },
            {
              name: "Cooling, from the thermal camera",
              text: "Leaves cool themselves by releasing water, so a leaf that isn't cooler than its surroundings can be short on water.",
            },
            {
              name: "Soil",
              text: "A wireless stake reports the moisture and temperature of the soil.",
            },
          ],
          images: [
            {
              src: "./projects/gardensense-cameras.webp",
              alt: "Four pictures of the same tomato plant: in color, in thermal colors, in near-infrared, and in red edge",
              caption: "One capture, as the analysis receives it.",
            },
            {
              src: "./projects/gardensense-mask.webp",
              alt: "Three near-infrared pictures of the plant: plain, with the plant marked in red, and with a cleaner mark in green",
              caption:
                "Finding the plant: the photo, the first mask, and the cleaned mask that gets measured.",
            },
          ],
        },
        {
          title: "From photo to verdict",
          isOrdered: true,
          items: [
            {
              name: "Capture",
              text: "The Raspberry Pi takes a color, a thermal, a near-infrared, and a red edge picture, and uploads them. This takes about 33 seconds.",
            },
            {
              name: "Check and save",
              text: "The API checks every file against its checksum, saves it, and answers the Pi right away.",
            },
            {
              name: "Analyze",
              text: "The analysis runs in the background, one capture at a time, in the order they arrived.",
            },
            {
              name: "Combine",
              text: "The results become one verdict, together with the reasons behind it. If the color photo looks fine but the vigor drops below its baseline, the verdict is Early Stress.",
            },
          ],
          images: [
            {
              src: "./projects/gardensense-trends.webp",
              alt: "Three line charts of soil moisture, soil temperature, and plant vigor, with the vigor falling",
              caption:
                "What a drop in vigor looks like on the dashboard, shown with demo data.",
            },
          ],
        },
        {
          title: "What we learned",
          items: [
            {
              name: "It worked from end to end",
              text: "The whole system ran live at our final demo, and the vigor readings stayed steady from one capture to the next.",
            },
            {
              name: "The disease model needs our own photos",
              text: "It learned from studio photos of single leaves, so on our tomato plant it was usually only 30 to 35% confident, and the dashboard showed Uncertain. Retraining it on photos from the device is the next step.",
            },
            {
              name: "Measuring was harder than coding",
              text: "Our vigor reading once came out negative because the lights hit the white panel more than the plant. Turning the lights toward the plant fixed it.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "constellation",
    name: "Constellation",
    summary:
      "A web app where UT Dallas students find clubs and events, and club admins manage their pages.",
    context: "University team project, Spring 2026",
    points: [
      "I built the entire application, and my teammates wrote the report.",
      "Students set the dates they are free, and the app finds the events from their favorite clubs that fit.",
      "Students and club admins have separate accounts and dashboards, and expired sessions renew in the background.",
    ],
    tools: ["React", "Node", "Express", "PostgreSQL", "JWT", "Jest", "Cypress"],
    url: "https://constellation-utd.onrender.com",
    urlNote:
      "The server sleeps when nobody is using it, so the first load can take about a minute.",
    codeUrl: "https://github.com/MythAli/constellation",
  },
  {
    id: "mali-bar",
    name: "Mali Bar",
    summary:
      "A website for a vape brand, where wholesalers apply and customers check that a product is real.",
    context: "Volunteer project for a friend's business, 2022",
    points: [
      "I built the whole site in Next.js and TypeScript, from the pages to the API routes behind the forms.",
      "Wholesale requests, contact messages, and counterfeit reports are saved to a database and sent by email.",
    ],
    tools: ["Next.js", "TypeScript", "Redux", "Styled Components", "AWS"],
    url: "",
    page: {
      image: {
        src: "./projects/mali-bar-home.webp",
        alt: "The Mali Bar home page, with a large photo of two products next to fruit",
        caption:
          "The home page. The site was live for a while in 2022, until the business moved to another one. These pictures come from running its code again.",
      },
      myPart:
        "I built the entire site: the pages, the forms, and the API routes that connect them to the database, the email service, and the product verification service.",
      sections: [
        {
          title: "What visitors can do",
          items: [
            {
              name: "Confirm their age",
              text: "The site asks every new visitor if they are over 21 before showing anything else, and remembers the answer for a day.",
            },
            {
              name: "Check a product",
              text: "Each product has a security code. Entering it on the site tells the customer whether the product is real.",
            },
            {
              name: "Apply as a wholesaler",
              text: "The form checks the phone number for the visitor's country, and fills in the list of states to match.",
            },
            {
              name: "Report a counterfeit",
              text: "Customers can send a description, and a link to where the product was being sold.",
            },
          ],
          images: [
            {
              src: "./projects/mali-bar-age.webp",
              alt: "A window asking the visitor to confirm that they are over 21",
              caption: "The age check.",
            },
            {
              src: "./projects/mali-bar-verify.webp",
              alt: "A page with a field for a security code and a Verify button",
              caption: "Checking a product's code.",
            },
            {
              src: "./projects/mali-bar-wholesale.webp",
              alt: "The wholesaler form, with fields for name, email, phone, company, and address",
              caption: "The wholesaler form.",
            },
            {
              src: "./projects/mali-bar-phone.webp",
              alt: "The home page on a phone, with the menu folded into a button",
              caption: "The home page on a phone.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "retail",
    name: "Retail web apps",
    summary:
      "Full-stack web apps for retail businesses, including an online sales application.",
    context: "Freelance, 2019 to 2021",
    points: [
      "I built the backend APIs in Node and Express, including the ones behind online sales.",
      "I set up and maintained the PostgreSQL databases for multiple applications.",
    ],
    tools: ["Node", "Express", "PostgreSQL"],
    url: "",
  },
  {
    id: "floppy-bird",
    name: "Floppy Bird",
    summary: "My take on Flappy Bird. Fly between the tree trunks for points.",
    context: "Personal project, 2021",
    points: [
      "I wrote it in plain JavaScript on an HTML canvas, without a game library.",
      "Click or tap to flap. The bird tilts as it climbs, and tumbles when it hits a trunk.",
    ],
    tools: ["JavaScript", "HTML canvas"],
    url: "./games/floppy-bird/index.html",
    urlLabel: "Play the game",
    codeUrl:
      "https://github.com/MythAli/js-canvas-games/tree/main/canvas/floppyBird",
  },
  {
    id: "animal-match",
    name: "Animal Match",
    summary:
      "A memory game. Open boxes to find the matching animals in 45 seconds, and avoid the bear.",
    context: "Personal project, 2021",
    points: [
      "I made it while learning Phaser, a JavaScript library for games.",
      "Move with the arrow keys, and press Space to open the box next to you.",
    ],
    tools: ["JavaScript", "Phaser"],
    url: "./games/animal-match/index.html",
    urlLabel: "Play the game",
    urlNote: "Needs a keyboard, so it doesn't work on a phone.",
    codeUrl: "https://github.com/MythAli/phaser-games/tree/main/gameFour",
  },
];

export const experience = [
  {
    id: "fannie-mae",
    title: "Software Engineer",
    place: "Fannie Mae, remote",
    dates: "Sept. 2021 to June 2022",
    points: [
      "Developed and maintained solutions on the ServiceNow platform using JavaScript.",
      "Worked on data workflows, automation, and business logic for internal systems.",
      "Built and updated frontend applications in React, and learned Angular independently to help maintain dashboards.",
    ],
  },
  {
    id: "freelance",
    title: "Freelance developer",
    place: "Frisco, TX",
    dates: "Dec. 2019 to Sept. 2021",
    points: [
      "Designed and developed full-stack web applications for retail businesses and other use cases.",
    ],
  },
];

export const education = [
  {
    id: "utd",
    title: "B.S. in Computer Engineering",
    place: "University of Texas at Dallas",
    dates: "Aug. 2022 to Dec. 2026",
    points: [],
  },
  {
    id: "collin",
    title: "Associate of Science",
    place: "Collin College",
    dates: "July 2016 to May 2020",
    points: [],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Racket"],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "HTML and CSS",
      "Sass",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    group: "Backend and data",
    items: [
      "Node.js",
      "Express",
      "Django",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "SQLite",
    ],
  },
  {
    group: "Cloud and tools",
    items: [
      "AWS (EC2, S3, RDS)",
      "Docker",
      "CI/CD",
      "Git",
      "Linux",
      "Webpack",
      "Babel",
      "ServiceNow",
    ],
  },
];
