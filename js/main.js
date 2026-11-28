/**
 * Portfolio – Sai Karthik Batchu
 *
 * Renders dynamic sections (skills, projects, certifications),
 * handles the lightbox, scroll-reveal animations, counter animations,
 * the contact form (Netlify → Gmail fallback) and the cursor glow.
 */

/* ── Helpers ────────────────────────────────────────────────── */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/** Turn an array of strings into a row of <span class="chip"> tags. */
const renderChips = (items) =>
  items.map((text) => `<span class="chip">${text}</span>`).join("");

/* ── Data ───────────────────────────────────────────────────── */

const SKILLS = [
  [
    ["GenAI & Agentic AI", [
      ["", [
        "LLMs", "RAG & Hybrid RAG Pipelines", "RAG Architectures",
        "Embeddings", "Vector Embeddings", "Semantic Search", "Text-to-SQL",
        "Multi-Agent Systems (Planning, Memory, Tool Use, Execution Loops)",
        "Multi-Agent Swarms", "Microsoft Agent Framework",
        "MCP", "MCP Servers", "Azure OpenAI", "Claude",
        "Snowflake Cortex", "HITL Workflows",
      ]],
    ]],
    ["Languages & Tools", [
      ["Languages", ["Python", "Java", "SQL", "C"]],
      ["Tools & AI Workflows", [
        "Git", "GitHub Copilot", "Claude Code", "Amazon Q",
        "Pandas", "NumPy", "Jupyter", "VS Code",
      ]],
    ]],
  ],
  [
    ["Data & Cloud", [
      ["", [
        "Databricks", "Apache Spark (PySpark)",
        "Apache Kafka (Real-Time, Near Real-Time & Batch Pipelines)",
        "Microsoft Azure", "Microsoft Fabric", "Snowflake",
        "Palantir Foundry (Slate)", "ChromaDB (Vector DB)", "DuckDB",
        "ELT/ETL Pipelines", "Medallion (Bronze-to-Gold)",
        "High-Volume Data Processing (5M+/region)",
        "Data Quality & Compliance",
      ]],
    ]],
    ["APIs, Governance & Evaluation", [
      ["", [
        "FastAPI", "REST APIs", "RESTful Services",
        "Data Governance", "PII Masking",
        "Prompt Injection & Toxic Content Mitigation",
        "AI Evaluation", "Multiprocessing",
        "Unstructured Data Parsing", "Automation", "Cloudflare",
      ]],
    ]],
  ],
];

const PROJECTS = [
  {
    icon: "❄",
    title: "Snowflake Cortex GenAI & Text-to-SQL Apps",
    summary: "Enterprise AI applications on Snowflake combining Cortex, RAG, Text-to-SQL and CoCo for natural-language warehouse analytics.",
    details: "Earned two Snowflake Northstar badges: End-to-End App Using CoCo, and Building AI Apps with Snowflake Cortex.",
    tags: ["Snowflake", "Cortex", "RAG", "Text-to-SQL"],
  },
  {
    icon: "🛡",
    title: "ShieldedLink Security & Encrypted Messaging",
    summary: "ShieldedLink runs on Cloudflare with 1,000+ active users; an encrypted Android messenger reached 500+ users.",
    details: "Peer-reviewed paper: DNS resolver and firewall with a companion Android app, published in IJRASET, April 2024.",
    tags: ["Cloudflare", "Android", "DNS", "TLS"],
  },
  {
    icon: "🤖",
    title: "Agentic IT Automation",
    summary: "Autonomous IT ticket-resolution agent with governed, human-in-the-loop execution.",
    details: "Built with Python, Azure OpenAI, Microsoft Agent Framework, MCP and ChromaDB at Infosys.",
    tags: ["Azure OpenAI", "MCP", "ChromaDB", "HITL"],
  },
];

const CERTIFICATES = [
  { name: "Claude Certified Architect – Professional", date: "Issued Aug 31, 2026", img: "assets/images/certificates/claude-architect-professional.jpg", url: "https://www.credly.com/badges/43bcda89-ce0c-4198-919d-cffe3a76c583", issuer: "Anthropic" },
  { name: "Claude Certified Architect – Foundations", date: "Valid Apr 18, 2026 to Oct 18, 2026", img: "assets/images/certificates/claude-architect-foundations.jpg", url: "https://www.credly.com/badges/82f1eeeb-940f-415d-9432-28d289f0dc19/public_url", issuer: "Anthropic" },
  { name: "Azure AI Engineer Associate", date: "Earned Aug 31, 2025", img: "assets/images/certificates/azure-ai-engineer.jpg", url: "https://learn.microsoft.com/en-us/users/saikarthikbatchu-4700/credentials/cac3897fdb6ede4b", issuer: "Microsoft" },
  { name: "Azure Developer Associate", date: "Earned May 31, 2026", img: "assets/images/certificates/azure-developer.jpg", url: "https://learn.microsoft.com/en-in/users/saikarthikbatchu-4700/credentials/f706011e37243fe9", issuer: "Microsoft" },
  { name: "Fabric Data Engineer Associate", date: "Earned Jun 8, 2025", img: "assets/images/certificates/fabric-data-engineer.jpg", url: "https://learn.microsoft.com/en-us/users/saikarthikbatchu-4700/credentials/4639c4389ee4ced3", issuer: "Microsoft" },
  { name: "GitHub Copilot", date: "Earned Apr 19, 2026", img: "assets/images/certificates/github-copilot.jpg", url: "https://learn.microsoft.com/en-us/users/saikarthikbatchu-4700/credentials/1b6518c0e835a7f3", issuer: "Microsoft" },
  { name: "Databricks Certified Data Engineer Professional", date: "Issued May 10, 2026", img: "assets/images/certificates/databricks-data-engineer.jpg", url: "https://credentials.databricks.com/0ea0ef1f-321b-420c-8a26-591fb7cdccb8#acc.DuQ7mf6M", issuer: "Databricks & Snowflake" },
  { name: "Snowflake Northstar: From Data to Intelligence with CoCo", date: "Snowflake badge", img: "assets/images/certificates/snowflake-northstar-data-to-intelligence.jpg", url: "https://developerbadges.snowflake.com/653ba3d1-9607-46dc-83b3-c446466e3fc4#acc.oTxrkhC6", issuer: "Databricks & Snowflake" },
  { name: "Snowflake Northstar: RAG Apps with CoCo", date: "Snowflake badge", img: "assets/images/certificates/snowflake-northstar-rag-apps.jpg", url: "https://developerbadges.snowflake.com/d9eb3602-00b7-42b5-b3e6-db48c839b5f3#acc.V4sXceNE", issuer: "Databricks & Snowflake" },
  { name: "ShieldedLink Application: A Comprehensive Mobile Security Solution", date: "Published in IJRASET, Vol. 12, Issue IV, April 2024", img: "assets/images/certificates/ijraset-paper.jpg", url: "https://doi.org/10.22214/ijraset.2024.59745", issuer: "Published research" },
];

const MY_EMAIL = "saikarthikbatchu123@gmail.com";
const FORM_ENDPOINT = "/"; // Netlify Forms; swap for Formspree URL on other hosts.

/* ── Render: Skills ─────────────────────────────────────────── */

$("#sk").innerHTML = SKILLS.map((column) =>
  `<div class="skill-column">${column.map(([title, groups]) =>
    `<div class="card reveal">
      <h3>${title}</h3>
      ${groups.map(([label, items]) =>
      `${label ? `<p class="skill-label">${label}</p>` : ""}
         <div class="chips">${renderChips(items)}</div>`
    ).join("")}
    </div>`
  ).join("")}</div>`
).join("");

/* ── Render: Projects ───────────────────────────────────────── */

$("#pj").innerHTML = PROJECTS.map((p) =>
  `<div class="card proj reveal">
    <h3><span class="ic">${p.icon}</span>${p.title}</h3>
    <p>${p.summary}</p>
    <div class="chips">${renderChips(p.tags)}</div>
    <div class="more">${p.details}</div>
    <button>Show details</button>
  </div>`
).join("");

// Toggle detail expansion + 3-D tilt on hover
$$(".proj").forEach((card) => {
  const btn = card.querySelector("button");

  btn.onclick = () => {
    card.classList.toggle("open");
    btn.textContent = card.classList.contains("open") ? "Hide details" : "Show details";
  };

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  });

  card.addEventListener("mouseleave", () => { card.style.transform = ""; });
});

/* ── Render: Certifications ─────────────────────────────────── */

const issuers = [...new Set(CERTIFICATES.map((c) => c.issuer))];

$("#cl").innerHTML = issuers.map((issuer) => {
  const cards = CERTIFICATES
    .map((cert, idx) => ({ cert, idx }))
    .filter(({ cert }) => cert.issuer === issuer)
    .map(({ cert, idx }) =>
      `<div class="card cert reveal" data-i="${idx}">
        <div class="im"><img loading="lazy" alt="${cert.name} certificate" src="${cert.img}" /></div>
        <div class="b">
          <h3>${cert.name}</h3>
          <small>${cert.date}</small><br />
          <a href="${cert.url}" target="_blank" rel="noopener">Verify credential</a>
        </div>
      </div>`
    ).join("");

  return `<h3 class="cert-group-title">${issuer}</h3><div class="certs">${cards}</div>`;
}).join("");

// Click a cert card → open lightbox (but let "Verify credential" links pass through)
$$(".cert").forEach((el) => {
  el.onclick = (e) => {
    if (e.target.tagName === "A") return;
    const src = CERTIFICATES[el.dataset.i].img;
    if (src) {
      $("#lightbox img").src = src;
      $("#lightbox").classList.add("on");
    }
  };
});

// Close lightbox on click or Escape
$("#lightbox").onclick = () => $("#lightbox").classList.remove("on");
addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("#lightbox").classList.remove("on");
});

/* ── Contact form ───────────────────────────────────────────── */

const contactForm = $("#contact-form");
const formStatus = $("#form-status");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const btn = contactForm.querySelector("button[type=submit]");

  btn.disabled = true;
  btn.textContent = "Sending…";

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: new URLSearchParams(data).toString(),
    });
    if (!res.ok) throw new Error(`Server responded ${res.status}`);
    contactForm.reset();
    formStatus.textContent = "Thanks, your message has been sent.";
  } catch (err) {
    console.warn(err);
    openEmailFallback(data);
  } finally {
    btn.disabled = false;
    btn.textContent = "Send message";
  }
});

function openEmailFallback(data) {
  const subject = `Portfolio message from ${data.get("name")}`;
  const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${MY_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.innerHTML = `
    <p>The form service is unavailable — compose an email instead.</p>
    <div class="btns">
      <a class="btn btn-primary" href="${gmail}" target="_blank" rel="noopener">Open in Gmail</a>
      <a class="btn" href="${mailto}">Open in email app</a>
    </div>`;
}

/* ── Scroll reveal & animated counters ──────────────────────── */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      if (entry.target.dataset.n) animateCounter(entry.target);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 },
);

$$(".reveal,[data-n]").forEach((el) => revealObserver.observe(el));

function animateCounter(el) {
  const target = +el.dataset.n;
  const suffix = el.dataset.s || "";
  let start;

  function step(timestamp) {
    start = start || timestamp;
    const progress = Math.min((timestamp - start) / 1200, 1);
    el.textContent = Math.round(target * progress) + (progress < 1 ? "" : suffix);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ── Active nav link highlight ──────────────────────────────── */

const navLinks = [...$$("nav a")];

addEventListener("scroll", () => {
  let current = "top";
  $$("section").forEach((section) => {
    if (section.getBoundingClientRect().top < 200) current = section.id;
  });
  navLinks.forEach((link) =>
    link.classList.toggle("on", link.getAttribute("href") === `#${current}`),
  );
});

/* ── Cursor glow ────────────────────────────────────────────── */

addEventListener("mousemove", (e) => {
  const glow = $("#glow");
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

/* ── Loading screen dismiss ─────────────────────────────────── */

setTimeout(() => $("#load").classList.add("off"), 1300);

/* ── Hero parallax (respects prefers-reduced-motion) ────────── */

if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const portrait = $(".hero-portrait");
  const heroTitle = $(".hero h1");

  addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    portrait.style.transform = `translateX(calc(-50% + ${x * 18}px)) translateY(${y * 8}px)`;
    heroTitle.style.transform = `translate(${-x * 14}px, ${-y * 6}px)`;
  });
}
