const projects = [
  { name: "Euler-Lagrange", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["mathematics", "physics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/27f5d3251282965.6a32c4a647b6a.png", url: "https://www.behance.net/gallery/251282965/Euler-Lagrange" },
  { name: "Escape Epidemic", date: "June 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/993303251132583.6a32c47a74aa1.png", url: "https://www.behance.net/gallery/251132583/Escape-Epidemic" },
  { name: "Principles & metrics for NBIS", date: "June 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/ba1501251132547.6a2fcb280954b.png", url: "https://www.behance.net/gallery/251132547/Principles-metrics-for-NBIS" },
  { name: "The shape of progression", date: "June 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], description: "A data-driven thesis cover illustrating how mutations appear and interact within a tumour.", image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/e55a06251132541.6a32c4859a08b.png", url: "https://www.behance.net/gallery/251132541/The-shape-of-progression" },
  { name: "The butterfly effect", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["physics", "mathematics"], image: "https://mir-s3-cdn-cf.behance.net/projects/404/d6652c251282951.6a32c49821b09.gif", url: "https://www.behance.net/gallery/251282951/The-butterfly-effect" },
  { name: "End of year 2025", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["physics", "mathematics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fb5443251282943.6a32c4905c4a1.png", url: "https://www.behance.net/gallery/251282943/End-of-year-2025" },
  { name: "eBioMedicine cover", date: "September 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], description: "Cover illustration for a study on gut microbiome profiling and multiple sclerosis, selected for an eBioMedicine issue.", image: "../ebm.jpg", url: "https://simoneramello.it/#research" },
  { name: "ON-AIR in a nutshell", date: "July 2026", clients: ["QBio"], types: ["video"], topics: ["AI", "bioinformatics"], description: "Short video interviews with researchers introducing ON-AIR, a project on artificial intelligence and integrated omics for precision oncology.", image: "../Animazione%20video.gif", url: "https://onair.di.unito.it" },
  { name: "On A Tangent", date: "June 2024", clients: ["MMünster"], types: ["podcasts"], topics: ["mathematics"], description: "First-season podcast conversations with early-career researchers about the stories behind mathematics.", image: "../assets/on-a-tangent-cover.jpg", url: "https://open.spotify.com/show/0KXZ3qf0H6t1cYifSJVEYB" },
  { name: "Le panchine non esistono", date: "June 2025", clients: ["SISSA"], types: ["podcasts"], topics: ["academia"], description: "An episode about psychologist Diederik Stapel, whose fabricated research undermined his studies on discrimination and stereotypes.", image: "https://i.scdn.co/image/ab67656300005f1fdbab16f40fae22e78ef17e8b", url: "https://open.spotify.com/episode/4ajPYzjpOB2jwkqMfciYGa" },
  { name: "Storytelling for the working mathematician", date: "October 2026", clients: ["MMünster"], types: ["training"], topics: ["mathematics"], description: "A workshop for early-career mathematicians on science communication, story structure, and applying storytelling to mathematical research.", image: "../training1.jpeg", url: "https://simoneramello.it/#training" },
  { name: "OpenAI e la soluzione delle equazioni di Navier-Stokes", date: "October 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics", "physics", "AI"], description: "Examines OpenAI’s reported solution to a Navier–Stokes problem and its implications for mathematics, fluid dynamics, and climate models.", image: "https://assets-zebra.zanichelli.it/7f459211-54a3-4306-805e-a8c429f38498-equazioni-ns-soluzione.jpeg", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/openia-equazioni-navier-stokes/" },
  { name: "Combattere la violenza con la matematica", date: "June 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics"], description: "Explores how mathematician Rafael Prieto-Curiel models organized crime in Mexico to understand its social impact and help limit violence.", image: "https://assets-zebra.zanichelli.it/f9d516f9-3048-4ee7-829f-f3dcfd8cc5d0-violenza-e-matematica-poster.jpeg", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/combattere-violenza-matematica/" },
  { name: "Se le dimostrazioni le fanno i computer", date: "March 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics", "AI"], description: "Explores how computers and AI can help test mathematical proofs, and what this means for future mathematical research.", image: "https://assets-zebra.zanichelli.it/d86a6811-e109-4b40-be2c-2fbb5dc41479-dimostrazioni-poster.png", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/se-le-dimostrazioni-le-fanno-i-computer/" },
  { name: "Ottavia: i dati intorno a noi", date: "March 2026", clients: ["Liceo Artistico Statale Nordio"], types: ["education"], topics: ["mathematics"], description: "A series of workshops on statistics and data visualization for high schoolers.", image: "https://collettivo-ottavia.it/Drawing%204.jpg", url: "" },
  { name: "Quando la scienza viene fermata", date: "September 2025", clients: ["Aula di Scienze"], types: ["writing"], topics: ["academia", "history"], description: "Tells the stories of three scientists whose research was interrupted by personal, political, or historical circumstances.", image: "https://assets-zebra.zanichelli.it/ac079f18-a2f0-4332-937b-8a28988c43ac-scienza-fermata-2.jpeg", url: "https://aulascienze.scuola.zanichelli.it/multimedia-scienze/come-te-lo-spiego-scienze/quando-la-scienza-viene-fermata/" },
  { name: "Un CERN per l'intelligenza artificiale: siamo già in ritardo?", date: "May 2025", clients: ["Scienzainrete"], types: ["writing"], topics: ["AI", "academia"], image: "https://www.scienzainrete.it/media/_web/1280/articoli/2025/cern-intelligenza-artificiale-siamo-gia-ritardo.jpg.webp", url: "https://www.scienzainrete.it/autori/simone-ramello/" },
  { name: "Uniting African Physicists", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["physics", "academia"], description: "A report on the 2025 African School for Electronic Structure Methods and Applications, bringing African physicists together for training and collaboration.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/ASESMA_Grouppicture_web.jpg?itok=uV0y8L76", url: "https://www.ictp.it/news/2025/8/uniting-african-physicists" },
  { name: "Two Diploma Students Share 2025 Shafi Prize", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["mathematics", "physics", "academia"], description: "Profiles William Hendarto and Komal Rubab, who shared the 2025 Qaisar and Monika Shafi Prize for outstanding students in ICTP’s Diploma Programme.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/Shafi%20prize2025.jpg?itok=cZqZ5yif", url: "https://www.ictp.it/news/2025/8/two-diploma-students-share-2025-shafi-prize" },
  { name: "“There is nothing uninteresting in maths”", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["mathematics", "academia"], description: "Profiles ICTP Diploma student Abdilaziz Komilov, whose path from mathematics competitions led to advanced studies in harmonic analysis.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/RBF_8929_RBf.jpg?itok=iB3VNjzu", url: "https://www.ictp.it/news/2025/8/there-nothing-uninteresting-maths" },
  { name: "“I wanted to learn how nature really works”", date: "August 2025", clients: ["ICTP"], types: ["video"], topics: ["physics", "academia"], description: "Interviews ICTP Diploma student Komal Rubab about quantum mechanics, entanglement, spin systems, and her plans to pursue a PhD at SISSA.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/Komal_Rubab_CMSP_A09A1831_RBf.jpg?itok=Cz7051yt", url: "https://www.ictp.it/news/2025/8/i-wanted-learn-how-nature-really-works" },
  { name: "Extreme Experiments on Solid Foundations", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["physics", "academia"], description: "Profiles ICTP alumnus Keshav Shrestha’s path from Diploma training to research on superconductivity and materials under extreme conditions.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/Keshav%20Shrestha_Web.jpg?itok=wDoxtaau", url: "https://www.ictp.it/news/2025/8/extreme-experiments-solid-foundations" },
  { name: "Harmonic Analysis in Eastern Africa", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["mathematics"], description: "A report on the 2025 ICTP–EAUMP summer school in real and harmonic analysis, held in Kigali, Rwanda.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/Emanuel_Carneiro.jpg?itok=ys8SyX_3", url: "https://www.ictp.it/news/2025/8/harmonic-analysis-eastern-africa" },
  { name: "“It wasn’t just maths or physics, it was about more”", date: "August 2025", clients: ["ICTP"], types: ["writing"], topics: ["academia", "AI"], description: "Profiles Solafa Fadlallah’s experience in ICTP’s Diploma Programme and her work applying statistical mechanics to artificial intelligence.", image: "https://www.ictp.it/sites/default/files/styles/news/public/images/Solafa.jpg?itok=rjjdMlFW", url: "https://www.ictp.it/news/2025/8/it-wasnt-just-maths-or-physics-it-was-about-more" },
  { name: "We don't talk about the integers", date: "May 2024", clients: ["Chalkdust Magazine"], types: ["writing"], topics: ["mathematics"], description: "Explores the hidden logical complexity of the integers through first-order logic and model theory.", image: "https://chalkdustmagazine.com/wp-content/uploads/2024/05/integers-270x116.jpg", url: "https://chalkdustmagazine.com/features/we-dont-talk-about-the-integers/" },
  { name: "Being Gay in Academia: Unravelling Suffocating Contradictions", date: "November 2023", clients: ["The PhD Place"], types: ["writing"], topics: ["academia"], description: "A personal essay on the conflict between gay identity and academic norms, and the importance of representation and care in academia.", image: "https://thephdplace.com/wp-content/uploads/2023/11/pride-1851892_1280-1-jpg.webp", url: "https://thephdplace.com/being-gay-in-academia-unravelling-suffocating-contradictions/" },
  { name: "BICERIN", date: "November 2026", clients: ["MIRRI-IT"], types: ["citizen science"], topics: ["bioinformatics", "plastics"], description: "Studies fungal communities found on plastic materials through a citizen-science approach. The project invites public participation to document these communities and explore how fungi interact with plastics.", image: "../portfolio/bicerin-logo.jpg", url: "https://www.instagram.com/bicerin_unito/" },
  { name: "Infographics for ARCADIA", date: "July 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "../portfolio/arcadia.png", url: "" },
  { name: "Sketchnote for TRANSCEND", date: "October 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "../portfolio/transcend.png", url: "" }
];

const svgNS = "http://www.w3.org/2000/svg";
const sky = document.querySelector("#sky");
const nodesLayer = document.querySelector("#map-nodes");
const regionsLayer = document.querySelector("#map-regions");
const linesLayer = document.querySelector("#map-lines");
const connectionLayer = document.querySelector("#connection-lines");
const axisLayer = document.querySelector("#map-axis");
const tooltip = document.querySelector("#map-tooltip");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const activeConnections = new Set(["type"]);
const nodeEntries = [];
let currentView = "type";

const categoryCenters = {
  writing: [350, 285],
  visuals: [690, 225],
  podcasts: [510, 440],
  video: [810, 410],
  training: [160, 365],
  education: [245, 465],
  "citizen science": [855, 145]
};
const categoryColors = {
  writing: "var(--coral)",
  visuals: "var(--violet)",
  podcasts: "var(--gold)",
  video: "var(--mint)",
  training: "#f1a7ce",
  education: "#a7c7ff",
  "citizen science": "#c7e77d"
};
const positions = new Map();

function monthNumber(date) {
  const [month, year] = date.split(" ");
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return Number(year) * 12 + months.indexOf(month);
}

function makeProjectNode(project, index, duplicate = false) {
  const node = document.createElement("button");
  node.className = "project-node";
  node.type = "button";
  node.dataset.projectIndex = String(index);
  node.setAttribute("aria-label", `${project.name}. ${project.clients.join(", ")}. ${project.topics.join(", ")}. ${project.types.join(", ")}.`);
  node.style.animationDelay = `${(index % 9) * 40}ms`;
  node.style.setProperty("--node-color", categoryColors[project.types[0]] || "var(--coral)");
  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => {
      image.remove();
      const fallback = document.createElement("span");
      fallback.className = "project-node__fallback";
      fallback.textContent = "✳";
      node.append(fallback);
    }, { once: true });
    node.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.className = "project-node__fallback";
    fallback.textContent = "✳";
    node.append(fallback);
  }
  node.addEventListener("pointerenter", () => showTooltip(node, project));
  node.addEventListener("pointerleave", hideTooltip);
  node.addEventListener("focus", () => showTooltip(node, project));
  node.addEventListener("blur", hideTooltip);
  node.addEventListener("click", () => openProject(project, node));
  node.dataset.duplicate = String(duplicate);
  nodesLayer.append(node);
  return node;
}

function showTooltip(node, project) {
  const projectIndex = node.dataset.projectIndex;
  connectionLayer.querySelectorAll("path").forEach((path) => {
    const related = path.dataset.left === projectIndex || path.dataset.right === projectIndex;
    path.classList.toggle("connection--highlight", related);
    path.classList.toggle("connection--muted", !related);
  });
  tooltip.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = project.name;
  const meta = document.createElement("span");
  meta.textContent = `${project.clients.join(", ")} · ${project.topics.join(", ")} · ${project.types.join(", ")}`;
  tooltip.append(title, meta);
  tooltip.hidden = false;
  const skyRect = sky.getBoundingClientRect();
  const nodeRect = node.getBoundingClientRect();
  const left = nodeRect.left - skyRect.left + nodeRect.width / 2;
  const top = nodeRect.top - skyRect.top;
  tooltip.style.left = `${Math.max(8, Math.min(skyRect.width - 300, left + 18))}px`;
  tooltip.style.top = `${Math.max(8, top - 8)}px`;
}

function hideTooltip() {
  tooltip.hidden = true;
  connectionLayer.querySelectorAll("path").forEach((path) => {
    path.classList.remove("connection--highlight", "connection--muted");
  });
}

function openProject(project, node) {
  document.querySelectorAll(".project-node.is-selected").forEach((item) => item.classList.remove("is-selected"));
  node.classList.add("is-selected");
  dialogContent.replaceChildren();

  const layout = document.createElement("div");
  layout.className = "dialog-layout";
  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "";
    layout.append(image);
  }
  const copy = document.createElement("div");
  copy.className = "dialog-copy";
  const format = document.createElement("p");
  format.className = "eyebrow";
  format.textContent = project.types.join(" · ");
  const title = document.createElement("h2");
  title.id = "dialog-title";
  title.textContent = project.name;
  const description = document.createElement("p");
  description.className = "dialog-description";
  description.textContent = project.description || `A ${project.types.join(" and ")} project exploring ${project.topics.join(", ")}.`;
  const meta = document.createElement("dl");
  meta.className = "dialog-meta";
  [["Client", project.clients.join(", ")], ["Date", project.date], ["Topics", project.topics.join(", ")]].forEach(([label, value]) => {
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = value;
    meta.append(term, detail);
  });
  copy.append(format, title, description, meta);
  if (project.url) {
    const link = document.createElement("a");
    link.className = "dialog-link";
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View project ↗";
    copy.append(link);
  }
  layout.append(copy);
  dialogContent.append(layout);
  dialog.showModal();
}

function placeNode(node, x, y, color) {
  node.style.left = `${(x / 1000) * 100}%`;
  node.style.top = `${(y / 560) * 100}%`;
  node.style.setProperty("--node-color", color || "var(--coral)");
  node.hidden = false;
}

function layoutType() {
  regionsLayer.replaceChildren();
  axisLayer.replaceChildren();
  const groups = new Map();
  projects.forEach((project, index) => {
    const type = project.types[0] || "other";
    if (!groups.has(type)) groups.set(type, []);
    groups.get(type).push(index);
  });
  groups.forEach((indices, type) => {
    const [centerX, centerY] = categoryCenters[type] || [500, 300];
    const label = document.createElement("span");
    label.className = "axis-label";
    label.textContent = type;
    label.style.left = `${centerX / 10}%`;
    label.style.top = `${(centerY - Math.sqrt(indices.length) * 25 - 20) / 5.6}%`;
    label.style.color = categoryColors[type] || "var(--paper)";
    regionsLayer.append(label);
    indices.forEach((index, order) => {
      const angle = order * 2.399963;
      const radius = order === 0 ? 0 : 48 * Math.sqrt(order);
      const x = centerX + Math.cos(angle) * radius * 1.15;
      const y = centerY + Math.sin(angle) * radius * .9;
      positions.set(index, { x, y });
      placeNode(nodeEntries[index].primary, x, y, categoryColors[type]);
      nodeEntries[index].duplicates.forEach((node) => { node.hidden = true; });
    });
  });
  document.querySelector("#map-caption").textContent = "Grouped by format";
  document.querySelector("#map-instruction").textContent = "Hover or focus a star for a quick read. Select it for the full story.";
  drawConnections();
}

function layoutTimeline() {
  regionsLayer.replaceChildren();
  axisLayer.replaceChildren();
  const values = projects.map((project) => monthNumber(project.date)).filter(Number.isFinite);
  const first = Math.min(...values);
  const last = Math.max(...values);
  const paddedLast = last + 2;
  const axisY = 438;
  const line = document.createElementNS(svgNS, "line");
  line.setAttribute("x1", "48");
  line.setAttribute("x2", "966");
  line.setAttribute("y1", String(axisY));
  line.setAttribute("y2", String(axisY));
  line.setAttribute("stroke", "rgba(242,240,223,.52)");
  line.setAttribute("stroke-width", "1");
  linesLayer.replaceChildren(line);
  const arrow1 = document.createElementNS(svgNS, "line");
  arrow1.setAttribute("x1", "966"); arrow1.setAttribute("y1", String(axisY));
  arrow1.setAttribute("x2", "957"); arrow1.setAttribute("y2", String(axisY - 5));
  arrow1.setAttribute("stroke", "rgba(242,240,223,.52)");
  const arrow2 = document.createElementNS(svgNS, "line");
  arrow2.setAttribute("x1", "966"); arrow2.setAttribute("y1", String(axisY));
  arrow2.setAttribute("x2", "957"); arrow2.setAttribute("y2", String(axisY + 5));
  arrow2.setAttribute("stroke", "rgba(242,240,223,.52)");
  linesLayer.append(arrow1, arrow2);

  [2023, 2024, 2025, 2026, 2027].forEach((year) => {
    const yearValue = year * 12;
    if (yearValue < first || yearValue > paddedLast) return;
    const x = 48 + ((yearValue - first) / (paddedLast - first)) * 918;
    const tick = document.createElementNS(svgNS, "line");
    tick.setAttribute("x1", String(x)); tick.setAttribute("x2", String(x));
    tick.setAttribute("y1", String(axisY - 7)); tick.setAttribute("y2", String(axisY + 7));
    tick.setAttribute("stroke", "rgba(242,240,223,.38)");
    linesLayer.append(tick);
    const label = document.createElement("span");
    label.className = "axis-label axis-label--year";
    label.textContent = String(year);
    label.style.left = `${x / 10}%`;
    axisLayer.append(label);
  });
  const axisTitle = document.createElement("span");
  axisTitle.className = "axis-title";
  axisTitle.textContent = "chronology · month / year";
  axisLayer.append(axisTitle);

  const byMonth = new Map();
  projects.forEach((project, index) => {
    const month = monthNumber(project.date);
    if (!byMonth.has(month)) byMonth.set(month, []);
    byMonth.get(month).push(index);
  });
  byMonth.forEach((indices, month) => {
    const monthX = 48 + ((month - first) / (paddedLast - first)) * 918;
    const lanes = [174, 280, 116, 365, 215, 326, 90, 245];
    indices.forEach((index, order) => {
      const x = monthX + (order - (indices.length - 1) / 2) * Math.min(20, 72 / indices.length);
      const y = lanes[order % lanes.length];
      positions.set(index, { x, y });
      const stem = document.createElementNS(svgNS, "line");
      stem.setAttribute("x1", String(x)); stem.setAttribute("x2", String(x));
      stem.setAttribute("y1", String(y + 14)); stem.setAttribute("y2", String(axisY));
      stem.setAttribute("stroke", "rgba(255,120,109,.42)");
      stem.setAttribute("stroke-dasharray", "2 4");
      linesLayer.append(stem);
      placeNode(nodeEntries[index].primary, x, y, categoryColors[projects[index].types[0]]);
      nodeEntries[index].duplicates.forEach((node) => { node.hidden = true; });
    });
  });
  document.querySelector("#map-caption").textContent = "Along the timeline";
  document.querySelector("#map-instruction").textContent = "Projects are placed by month and year. The arrow leaves room for what comes next.";
  drawConnections();
}

function splitTopics(topics, rect, horizontal) {
  if (topics.length === 1) return [{ topic: topics[0].topic, weight: topics[0].weight, ...rect }];
  const total = topics.reduce((sum, item) => sum + item.weight, 0);
  let running = 0;
  let splitIndex = 0;
  for (; splitIndex < topics.length - 1; splitIndex += 1) {
    running += topics[splitIndex].weight;
    if (running >= total / 2) break;
  }
  const first = topics.slice(0, splitIndex + 1);
  const second = topics.slice(splitIndex + 1);
  const firstWeight = first.reduce((sum, item) => sum + item.weight, 0);
  const ratio = firstWeight / total;
  if (horizontal) {
    const width = rect.width * ratio;
    return [
      ...splitTopics(first, { ...rect, width }, !horizontal),
      ...splitTopics(second, { ...rect, x: rect.x + width, width: rect.width - width }, !horizontal)
    ];
  }
  const height = rect.height * ratio;
  return [
    ...splitTopics(first, { ...rect, height }, !horizontal),
    ...splitTopics(second, { ...rect, y: rect.y + height, height: rect.height - height }, !horizontal)
  ];
}

function layoutTopics() {
  linesLayer.replaceChildren();
  axisLayer.replaceChildren();
  regionsLayer.replaceChildren();
  const byTopic = new Map();
  projects.forEach((project, index) => {
    project.topics.forEach((topic) => {
      if (!byTopic.has(topic)) byTopic.set(topic, []);
      byTopic.get(topic).push(index);
    });
  });
  const topicData = [...byTopic].map(([topic, indices]) => ({ topic, indices, weight: indices.length })).sort((a, b) => b.weight - a.weight);
  const areas = splitTopics(topicData, { x: 0, y: 0, width: 1000, height: 560 }, true);
  const topicAreas = new Map(areas.map((area) => [area.topic, area]));
  areas.forEach((area) => {
    const region = document.createElement("div");
    region.className = "topic-region";
    region.style.left = `${area.x / 10}%`;
    region.style.top = `${area.y / 5.6}%`;
    region.style.width = `${area.width / 10}%`;
    region.style.height = `${area.height / 5.6}%`;
    const label = document.createElement("span");
    label.className = "topic-region__label";
    label.textContent = `${area.topic} · ${area.weight}`;
    region.append(label);
    regionsLayer.append(region);
  });

  projects.forEach((project, index) => {
    const primaryTopic = project.topics[0];
    const primaryArea = topicAreas.get(primaryTopic);
    const mainIndices = byTopic.get(primaryTopic);
    const indexInArea = mainIndices.indexOf(index);
    const columns = Math.max(1, Math.ceil(Math.sqrt(mainIndices.length * primaryArea.width / primaryArea.height)));
    const rows = Math.ceil(mainIndices.length / columns);
    const cellW = primaryArea.width / columns;
    const cellH = primaryArea.height / rows;
    const x = primaryArea.x + cellW * (indexInArea % columns + .5);
    const y = primaryArea.y + cellH * (Math.floor(indexInArea / columns) + .58);
    positions.set(index, { x, y });
    placeNode(nodeEntries[index].primary, x, y, categoryColors[project.types[0]]);
    nodeEntries[index].duplicates.forEach((node) => { node.hidden = true; });

    project.topics.slice(1).forEach((topic) => {
      const area = topicAreas.get(topic);
      const indices = byTopic.get(topic);
      const order = indices.indexOf(index);
      const cols = Math.max(1, Math.ceil(Math.sqrt(indices.length * area.width / area.height)));
      const rowsInArea = Math.ceil(indices.length / cols);
      const w = area.width / cols;
      const h = area.height / rowsInArea;
      placeNode(nodeEntries[index].duplicates.find((item) => item.dataset.topic === topic), area.x + w * (order % cols + .5), area.y + h * (Math.floor(order / cols) + .58), categoryColors[project.types[0]]);
    });
  });
  document.querySelector("#map-caption").textContent = "Grouped by topic · projects may appear in more than one orbit";
  document.querySelector("#map-instruction").textContent = "Topics are sized by project count. A project can belong to several fields.";
  drawConnections();
}

function getShared(left, right, key) {
  return left[key].some((value) => right[key].includes(value));
}

function drawConnections() {
  connectionLayer.replaceChildren();
  const relationMap = { type: "types", client: "clients", topic: "topics" };
  projects.forEach((left, leftIndex) => {
    projects.slice(leftIndex + 1).forEach((right, offset) => {
      const rightIndex = leftIndex + offset + 1;
      const shared = [...activeConnections].filter((relation) => getShared(left, right, relationMap[relation]));
      if (!shared.length) return;
      const start = positions.get(leftIndex);
      const end = positions.get(rightIndex);
      if (!start || !end) return;
      shared.forEach((relation) => {
        const path = document.createElementNS(svgNS, "path");
        const bend = relation === "client" ? -12 : relation === "type" ? 11 : 0;
        const midX = (start.x + end.x) / 2;
        const midY = (start.y + end.y) / 2 + bend;
        path.setAttribute("d", `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`);
        path.setAttribute("class", `connection--${relation}`);
        path.dataset.left = String(leftIndex);
        path.dataset.right = String(rightIndex);
        connectionLayer.append(path);
      });
    });
  });
}

function changeView(view) {
  currentView = view;
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
  if (view === "timeline") layoutTimeline();
  else if (view === "topic") layoutTopics();
  else layoutType();
}

function initialize() {
  projects.forEach((project, index) => {
    const primary = makeProjectNode(project, index);
    const duplicates = project.topics.slice(1).map((topic) => {
      const duplicate = makeProjectNode(project, index, true);
      duplicate.dataset.topic = topic;
      duplicate.hidden = true;
      return duplicate;
    });
    nodeEntries.push({ primary, duplicates });
  });
  document.querySelector("#project-count").textContent = String(projects.length);
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => changeView(button.dataset.view));
  });
  document.querySelectorAll("[data-connection]").forEach((button) => {
    button.addEventListener("click", () => {
      const relation = button.dataset.connection;
      if (activeConnections.has(relation)) activeConnections.delete(relation);
      else activeConnections.add(relation);
      button.setAttribute("aria-pressed", String(activeConnections.has(relation)));
      if (currentView === "timeline") changeView("timeline");
      else drawConnections();
    });
  });
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => document.querySelectorAll(".project-node.is-selected").forEach((node) => node.classList.remove("is-selected")));
  const menuButton = document.querySelector(".menu-button");
  const mobileMenu = document.querySelector("#mobile-menu");
  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    mobileMenu.hidden = !opening;
    document.body.classList.toggle("menu-open", opening);
  });
  mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
  }));
  changeView("type");
}

initialize();
