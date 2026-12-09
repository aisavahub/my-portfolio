// ========== 1. YOUR CONTENT (edit this part) ==========
const photo = "bello-aisha.jpg";
const email = "boldstepaishah@gmail.com";
const github = "https://github.com/aisavahub";
const linkedin = "https://www.linkedin.com/in/aisha-bello-311b6b335";
const substack = "https://undauntingmuslimah.substack.com/";
const orderLink = "https://my-writing-forge.lovable.app/publications";   

const tools = {
  "Web development": ["HTML", "CSS", "JavaScript", "React"],
  "Workspace": ["VS Code", "Vite", "Notepad++", "TreBEdit"],
  "Version control and hosting": ["Git", "GitHub", "Netlify"],
  "Design": ["Figma"],
  "Programming": ["Python", "R"],
};

// Each line: [title, short description, link]
const projects = {
  "Mini projects": [
    ["Mini project name", "What it does.", ""],
     ["Mini project name", "What it does.", ""],
      ["Mini project name", "What it does.", ""],
  ],
  "Major projects": [
    ["Major project name", "What it does.", ""],
     ["Major project name", "What it does.", ""],
      ["Major project name", "What it does.", ""],
  ],
  "Internship projects": [
    ["Calculator", "A web calculator that follows the order of operations.", ""],
    ["Tribute page", "A page honouring someone who made an impact.", ""],
    ["To-do app", "Keeps track of tasks.", ""],
    ["Login system", "Front-end sign up and log in practice.", ""],
  ],
};

const publication = [
  ["The Part They Never Tell You. ", "A literary magazine exploring the unseen realities of becoming through poetry, essays, stories and reflections.<br> It examines themes of identity, ambition, growth, failure, discipline, purpose and faith, offering perspectives on the experiences and lessons that shape us.", null],
];

const articles = [
  ["Article 1", "Add one line about it.", ""],
  ["Article 2", "Add one line about it.", ""],
  ["Article 3", "Add one line about it.", ""],
  ["Article 4", "Add one line about it.", ""],
 ];

const pages = {
  home: "Home",
  about: "About",
  technology: "Technology",
  writing: "Writing",
  perspective: "Human Philosophy",
  contact: "Contact",
};

const themes = {
  home:        { dot: "#8ff3ff", line: "182, 156, 255" },  // cyan and violet
  about:       { dot: "#8ff3ff", line: "182, 156, 255" },
  technology:  { dot: "#7dffb2", line: "56, 232, 255" },   // green and cyan
  writing:     { dot: "#ff9bd2", line: "255, 95, 183" },   // pinks
  perspective: { dot: "#ffd98a", line: "182, 156, 255" },  // gold and violet
  contact:     { dot: "#8ff3ff", line: "255, 95, 183" },   // cyan and pink
};
let theme = themes.home;
// ========== 2. BUILDING BLOCKS ==========
const nav = document.getElementById("nav");
const page = document.getElementById("page");
const sky = document.getElementById("sky");

function button(link, label) {
  return `<a class="btn" href="${link}" target="_blank" rel="noopener">${label}</a>`;
}

function card([title, text, link], label) {
const action = link
  ? button(link, label)
  : link === null
  ? ""
  : `<span class="status">Link coming soon</span>`;

  return `
    <article class="item">
      <h3>${title}</h3>
      <p>${text}</p>
      ${action}
    </article>`;
}

function grid(list, label) {
  return `<div class="grid">${list.map((item) => card(item, label)).join("")}</div>`;
}

function worldCard(key, text) {
  return `
    <a class="item" href="#${key}">
      <h3>${pages[key]}</h3>
      <p>${text}</p>
    </a>`;
}

function toolkit() {
  const cards = Object.entries(tools).map(([group, list]) => `
    <article class="item">
      <h3>${group}</h3>
      ${list.map((tool) => `<span class="chip">${tool}</span>`).join("")}
    </article>`);

  return `<div class="grid">${cards.join("")}</div>`;
}

// ========== 3. PAGES ==========
const views = {
  home: () => `
    <section class="hero">
      <div>
        <p>Hello, I’m</p>
        <h1>Aisha Bello</h1>
        <p>Front-end Developer,Creative Writer and Researcher.</p>
        <a class="btn" href="#about">About me</a>
      </div>
      <div class="photo">
        ${photo ? `<img src="${photo}" alt="Aisha Bello">` : "Your photo"}
      </div>
    </section>`,

  about: () => `
    <h2>A little about me</h2>
    <p>
     Hello everyone, welcome to my world!<br>

Bello Aisha is my name. <br>An ICT student,Junior front-end developer, creative writer and researcher, with a curious mind for technology, ideas and the world around me.<br>

I enjoy learning, questioning perspectives and exploring different ways to express ideas.<br.
Whether through technology, writing or research, I'm always exploring different possibilities, building things that communicate, solve problems and leave a lasting impression.
I'm always curious about what I can learn, create and discover next.</p> <br>
<br>
    <br> <button class="btn" id="go">Explore my world</button>
    <div class="grid" id="world" hidden>
      ${worldCard("technology", "Building")}
      ${worldCard("writing", "Expressing Ideas")}
      ${worldCard("perspective", "Explore My Research")}
    </div>`,

  technology: () => `
    <h2>Technology</h2>
<p> My journey into technology was driven by curiosity and the desire to understand how things work and how ideas can become real solutions.
I started by exploring web development through HTML and CSS, gradually learning JavaScript while expanding my knowledge into React and other areas of technology, including cybersecurity and data analysis.
Presently, I'm particularly interested in front-end development, building interactive web experiences and exploring the possibilities of cybersecurity and data analysis.
For me, these areas offer different ways to bring ideas to life. Front-end development allows me to turn concepts into functional and interactive experiences. Cybersecurity interests me because of the importance of understanding and protecting digital systems, while data analysis gives me the opportunity to explore information, identify patterns and draw meaningful insights.
My goal is to keep learning, experimenting and developing the skills to create, understand and solve problems through technology.
    </p>
    <h2>My toolkit</h2>
    ${toolkit()}
    ${Object.entries(projects)
      .map(([name, list]) => `<h2>${name}</h2>${grid(list, "View live")}`)
      .join("")}`,

  writing: () => `
    <h2>EXPLORING IDEAS THROUGH WORDS</h2>
    <p>
Writing is a way I explore my thoughts, develop ideas and make sense of different perspectives. My interest in writing has grown beyond simply expressing myself into exploring different forms of creative and reflective expression.<br>
My journey took a beautiful turn when I joined M.Y Writing Academy, where I had the opportunity to explore poetry, essays, creative nonfiction and other forms of writing, particularly through working on my first literary publication.
As I continue to develop my voice, I find myself drawn to themes of identity, growth, faith, purpose and human behaviour.
One of my notable works is THE PART THEY NEVER TOLD YOU, my first literary magazine, which I created and edited as my final project at the academy.
Today, writing remains a space for exploring ideas, questioning perspectives and examining the many dimensions of human experience.
    </p>
    <h2>WRITING BEYOND THE PAGES</h2>
    <p>Beyond my personal writing journey, I wanted to create opportunities to share my thoughts, ideas and perspectives with a wider audience.
This inspired my 30-Day Writing Challenge on Substack, where I set out to showcase my writing, explored different subjects and shared ideas for my readers to learn, reflect and engage with.
It was an opportunity to build my consistency, find my unique voice and become more intentional about my writing.</p>
    <h2>My Publication</h2>
   ${grid(publication, "Read it")}
${orderLink
  ? button(orderLink, "Explore and Order")
  : `<p class="status">Orders Ongoing</p>`}
    <h2>Featured Articles</h2>
    ${grid(articles, "Read article")}
    ${button(substack, "Visit my Substack Page")}`,

  perspective: () => `
    <h2>Human Philosophy</h2>
    <p>
      I’m curious about how people think, what shapes their beliefs and how they
      see the world. Understanding a view doesn’t mean agreeing with it. It means
      being willing to examine it carefully.
    </p>
    <p class="status">Research and reflections coming soon.</p>`,

  contact: () => `
    <h2>Let’s connect</h2>
    <p>Have a project, an opportunity or an idea to discuss? I’d be glad to hear from you.</p>
    ${grid(
      [
        ["Email", email, "mailto:" + email],
        ["GitHub", "My code and projects.", github],
        ["LinkedIn", "Professional connections.", linkedin],
        ["Substack", "Articles and reflections.", substack],
      ],
      "Open"
    )}`,
};

// ========== 4. NAVIGATION AND CARD ANIMATION ==========
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.remove("hide");
      watcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function render() {
  const wanted = location.hash.slice(1);
  const current = views[wanted] ? wanted : "home";

  nav.innerHTML = Object.entries(pages)
    .map(([key, label]) =>
      `<a href="#${key}" ${key === current ? 'aria-current="page"' : ""}>${label}</a>`)
    .join("");

  page.innerHTML = views[current]();
 theme = themes[current];
document.body.dataset.page = current;

  if (current === "about") {
    document.getElementById("go").onclick = () => {
      document.getElementById("world").hidden = false;
    };
  }

  document.querySelectorAll(".item").forEach((item) => {
    item.classList.add("hide");
    watcher.observe(item);
  });
}

addEventListener("hashchange", () => {
  render();
  scrollTo(0, 0);
});
render();

// ========== 5. ANIMATED BACKGROUND ==========
const ctx = sky.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dots = Array.from({ length: 55 }, () => ({
  x: Math.random(),
  y: Math.random(),
  dx: (Math.random() - 0.5) * 0.0008,
  dy: (Math.random() - 0.5) * 0.0008,
}));

function draw() {
  const width = (sky.width = innerWidth);
  const height = (sky.height = innerHeight);
 ctx.fillStyle = theme.dot;

  dots.forEach((a, i) => {
    a.x = (a.x + a.dx + 1) % 1;
    a.y = (a.y + a.dy + 1) % 1;

    ctx.beginPath();
    ctx.arc(a.x * width, a.y * height, 2, 0, Math.PI * 2);
    ctx.fill();

    // join dots that are close together
    dots.slice(i + 1).forEach((b) => {
      const gap = Math.hypot((a.x - b.x) * width, (a.y - b.y) * height);
      if (gap < 120) {
        ctx.strokeStyle = `rgba(${theme.line}, ${1 - gap / 120})`;
        ctx.beginPath();
        ctx.moveTo(a.x * width, a.y * height);
        ctx.lineTo(b.x * width, b.y * height);
        ctx.stroke();
      }
    });
  });

  if (!still) requestAnimationFrame(draw);
}
draw();