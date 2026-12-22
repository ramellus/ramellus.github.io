const projects = [
	{ name: "Euler-Lagrange", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["mathematics", "physics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/27f5d3251282965.6a32c4a647b6a.png", url: "https://www.behance.net/gallery/251282965/Euler-Lagrange" },
	{ name: "Escape Epidemic", date: "June 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/993303251132583.6a32c47a74aa1.png", url: "https://www.behance.net/gallery/251132583/Escape-Epidemic" },
	{ name: "Principles & metrics for NBIS", date: "June 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/ba1501251132547.6a2fcb280954b.png", url: "https://www.behance.net/gallery/251132547/Principles-metrics-for-NBIS" },
	{ name: "The shape of progression", date: "June 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], description: "A data-driven thesis cover illustrating how mutations appear and interact within a tumour.", image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/e55a06251132541.6a32c4859a08b.png", url: "https://www.behance.net/gallery/251132541/The-shape-of-progression" },
	{ name: "The butterfly effect", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["physics", "mathematics"], image: "https://mir-s3-cdn-cf.behance.net/projects/404/d6652c251282951.6a32c49821b09.gif", url: "https://www.behance.net/gallery/251282951/The-butterfly-effect" },
	{ name: "End of year 2025", date: "June 2026", clients: ["ICTP"], types: ["visuals"], topics: ["physics", "mathematics"], image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fb5443251282943.6a32c4905c4a1.png", url: "https://www.behance.net/gallery/251282943/End-of-year-2025" },
	{ name: "eBioMedicine cover", date: "September 2026", clients: ["QBio"], types: ["visuals"], topics: ["bioinformatics"], description: "Cover illustration for a study on gut microbiome profiling and multiple sclerosis, selected for an eBioMedicine issue.", image: "ebm.jpg", url: "https://simoneramello.it/#research" },
	{ name: "ON-AIR in a nutshell", date: "July 2026", clients: ["QBio"], types: ["video"], topics: ["AI", "bioinformatics"], description: "Short video interviews with researchers introducing ON-AIR, a project on artificial intelligence and integrated omics for precision oncology.", image: "Animazione%20video.gif", url: "https://onair.di.unito.it" },
	{ name: "On A Tangent", date: "June 2024", clients: ["MMünster"], types: ["podcasts"], topics: ["mathematics"], description: "First-season podcast conversations with early-career researchers about the stories behind mathematics.", image: "assets/on-a-tangent-cover.jpg", url: "https://open.spotify.com/show/0KXZ3qf0H6t1cYifSJVEYB" },
	{ name: "Le panchine non esistono", date: "June 2025", clients: ["SISSA"], types: ["podcasts"], topics: ["academia"], description: "An episode about psychologist Diederik Stapel, whose fabricated research undermined his studies on discrimination and stereotypes.", image: "https://i.scdn.co/image/ab67656300005f1fdbab16f40fae22e78ef17e8b", url: "https://open.spotify.com/episode/4ajPYzjpOB2jwkqMfciYGa" },
	{ name: "Storytelling for the working mathematician", date: "October 2026", clients: ["MMünster"], types: ["training"], topics: ["mathematics"], description: "A workshop for early-career mathematicians on science communication, story structure, and applying storytelling to mathematical research.", image: "training1.jpeg", url: "#training" },
	{ name: "OpenAI e la soluzione delle equazioni di Navier-Stokes", date: "October 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics", "physics", "AI"], description: "Examines OpenAI’s reported solution to a Navier–Stokes problem and its implications for mathematics, fluid dynamics, and climate models.", image: "https://assets-zebra.zanichelli.it/7f459211-54a3-4306-805e-a8c429f38498-equazioni-ns-soluzione.jpeg", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/openia-equazioni-navier-stokes/" },
	{ name: "Combattere la violenza con la matematica", date: "June 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics"], description: "Explores how mathematician Rafael Prieto-Curiel models organized crime in Mexico to understand its social impact and help limit violence.", image: "https://assets-zebra.zanichelli.it/f9d516f9-3048-4ee7-829f-f3dcfd8cc5d0-violenza-e-matematica-poster.jpeg", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/combattere-violenza-matematica/" },
	{ name: "Se le dimostrazioni le fanno i computer", date: "March 2026", clients: ["Aula di Scienze"], types: ["writing"], topics: ["mathematics", "AI"], description: "Explores how computers and AI can help test mathematical proofs, and what this means for future mathematical research.", image: "https://assets-zebra.zanichelli.it/d86a6811-e109-4b40-be2c-2fbb5dc41479-dimostrazioni-poster.png", url: "https://aulascienze.scuola.zanichelli.it/materie-scienze/matematica-aule/se-le-dimostrazioni-le-fanno-i-computer/" },
	{ name: "Ottavia: i dati intorno a noi", date: "March 2026", clients: ["Liceo Artistico Statale Nordio"], types: ["education"], topics: ["mathematics"], description: "A series of workshops on statistics and data visualization for high schoolers.", image: "Ottavia/Drawing%204.jpg", url: "" },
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
	{ name: "BICERIN", date: "November 2026", clients: ["MIRRI-IT"], types: ["citizen science"], topics: ["bioinformatics", "plastics"], description: "Studies fungal communities found on plastic materials through a citizen-science approach. The project invites public participation to document these communities and explore how fungi interact with plastics.", image: "portfolio/bicerin-logo.jpg", url: "https://www.instagram.com/bicerin_unito/" },
	{ name: "Infographics for ARCADIA", date: "July 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "portfolio/arcadia.png", url: "" },
	{ name: "Sketchnote for TRANSCEND", date: "October 2026", clients: ["CMCC"], types: ["visuals"], topics: ["climate"], image: "portfolio/transcend.png", url: "" }
];

const svgNS = "http://www.w3.org/2000/svg";
const map = document.querySelector("#project-map");
const nodesLayer = document.querySelector("#project-map-nodes");
const labelsLayer = document.querySelector("#project-map-labels");
const axisLayer = document.querySelector("#project-map-axis");
const connectionsLayer = document.querySelector("#project-map-connections");
const tooltip = document.querySelector("#project-map-tooltip");
const detail = document.querySelector("#project-detail");
const detailContent = document.querySelector("#project-detail-content");
const activeConnections = new Set(["type"]);
const nodes = [];
const positions = new Map();
let currentView = "type";

const centers = {
	writing: [350, 285],
	visuals: [690, 225],
	podcasts: [510, 440],
	video: [810, 410],
	training: [160, 365],
	education: [245, 465],
	"citizen science": [855, 145]
};
const colors = {
	writing: "var(--accent)",
	visuals: "var(--accent-lilac)",
	podcasts: "var(--accent-teal)",
	video: "var(--accent-coral)",
	training: "var(--accent-lilac)",
	education: "var(--accent-teal)",
	"citizen science": "var(--accent-coral)"
};
const keys = { type: "types", client: "clients", topic: "topics" };

function monthNumber(date) {
	const [month, year] = date.split(" ");
	const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
	return Number(year) * 12 + months.indexOf(month);
}

function createStar(project, index) {
	const star = document.createElement("button");
	star.type = "button";
	star.className = "project-map__star";
	star.dataset.projectIndex = String(index);
	star.setAttribute("aria-label", `${project.name}. Client: ${project.clients.join(", ")}. Topics: ${project.topics.join(", ")}. Format: ${project.types.join(", ")}.`);
	star.style.animationDelay = `${(index % 9) * 40}ms`;
	if (project.image) {
		const image = document.createElement("img");
		image.src = project.image;
		image.alt = "";
		image.loading = "lazy";
		image.addEventListener("error", () => {
			image.remove();
			addFallback(star);
		}, { once: true });
		star.append(image);
	} else {
		addFallback(star);
	}
	star.addEventListener("pointerenter", () => showTooltip(star, project));
	star.addEventListener("pointerleave", clearTooltip);
	star.addEventListener("focus", () => showTooltip(star, project));
	star.addEventListener("blur", clearTooltip);
	star.addEventListener("click", () => openProject(project, star));
	nodesLayer.append(star);
	return star;
}

function addFallback(star) {
	const fallback = document.createElement("span");
	fallback.className = "project-map__fallback";
	fallback.textContent = "✳";
	star.append(fallback);
}

function showTooltip(star, project) {
	const index = star.dataset.projectIndex;
	connectionsLayer.querySelectorAll("path").forEach((path) => {
		const related = path.dataset.left === index || path.dataset.right === index;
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
	const mapRect = map.getBoundingClientRect();
	const starRect = star.getBoundingClientRect();
	const left = starRect.left - mapRect.left + starRect.width / 2;
	const top = starRect.top - mapRect.top;
	tooltip.style.left = `${Math.max(8, Math.min(mapRect.width - 300, left + 18))}px`;
	tooltip.style.top = `${Math.max(8, top - 8)}px`;
}

function clearTooltip() {
	tooltip.hidden = true;
	connectionsLayer.querySelectorAll("path").forEach((path) => {
		path.classList.remove("connection--highlight", "connection--muted");
	});
}

function openProject(project, star) {
	document.querySelectorAll(".project-map__star.is-selected").forEach((node) => node.classList.remove("is-selected"));
	star.classList.add("is-selected");
	detailContent.replaceChildren();

	const layout = document.createElement("div");
	layout.className = "project-detail__layout";
	if (project.image) {
		const image = document.createElement("img");
		image.src = project.image;
		image.alt = "";
		layout.append(image);
	}
	const copy = document.createElement("div");
	copy.className = "project-detail__copy";
	const format = document.createElement("p");
	format.className = "project-detail__format";
	format.textContent = project.types.join(" · ");
	const title = document.createElement("h2");
	title.id = "project-detail-title";
	title.textContent = project.name;
	detail.setAttribute("aria-labelledby", title.id);
	const description = document.createElement("p");
	description.className = "project-detail__description";
	description.textContent = project.description || `A ${project.types.join(" and ")} project exploring ${project.topics.join(", ")}.`;
	const meta = document.createElement("dl");
	meta.className = "project-detail__meta";
	[["Client", project.clients.join(", ")], ["Date", project.date], ["Topics", project.topics.join(", ")]].forEach(([label, value]) => {
		const term = document.createElement("dt");
		term.textContent = label;
		const descriptionItem = document.createElement("dd");
		descriptionItem.textContent = value;
		meta.append(term, descriptionItem);
	});
	copy.append(format, title, description, meta);
	if (project.url) {
		const link = document.createElement("a");
		link.className = "project-detail__link";
		link.href = project.url;
		if (project.url.startsWith("http")) {
			link.target = "_blank";
			link.rel = "noopener noreferrer";
		}
		link.textContent = "View project ↗";
		copy.append(link);
	}
	layout.append(copy);
	detailContent.append(layout);
	detail.showModal();
}

function placeStar(star, x, y, color) {
	star.style.left = `${x / 10}%`;
	star.style.top = `${y / 5.6}%`;
	star.style.setProperty("--project-star-color", color || "#ff786d");
	star.hidden = false;
}

function drawConnections() {
	connectionsLayer.replaceChildren();
	projects.forEach((left, leftIndex) => {
		projects.slice(leftIndex + 1).forEach((right, offset) => {
			const rightIndex = leftIndex + offset + 1;
			const matches = [...activeConnections].filter((relation) => left[keys[relation]].some((value) => right[keys[relation]].includes(value)));
			matches.forEach((relation) => {
				const start = positions.get(leftIndex);
				const end = positions.get(rightIndex);
				if (!start || !end) return;
				const path = document.createElementNS(svgNS, "path");
				const bend = relation === "client" ? -12 : relation === "type" ? 11 : 0;
				path.setAttribute("d", `M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${(start.y + end.y) / 2 + bend} ${end.x} ${end.y}`);
				path.setAttribute("class", `connection--${relation}`);
				path.dataset.left = String(leftIndex);
				path.dataset.right = String(rightIndex);
				connectionsLayer.append(path);
			});
		});
	});
}

function layoutConstellation() {
	axisLayer.replaceChildren();
	labelsLayer.replaceChildren();
	const groups = new Map();
	projects.forEach((project, index) => {
		const type = project.types[0] || "other";
		if (!groups.has(type)) groups.set(type, []);
		groups.get(type).push(index);
	});
	groups.forEach((indices, type) => {
		const [centerX, centerY] = centers[type] || [500, 300];
		const label = document.createElement("span");
		label.className = "project-map__label";
		label.textContent = type;
		label.style.left = `${centerX / 10}%`;
		label.style.top = `${(centerY - Math.sqrt(indices.length) * 25 - 20) / 5.6}%`;
		label.style.color = colors[type] || "#f2f0df";
		labelsLayer.append(label);
		indices.forEach((index, order) => {
			const angle = order * 2.399963;
			const radius = order === 0 ? 0 : 48 * Math.sqrt(order);
			const x = centerX + Math.cos(angle) * radius * 1.15;
			const y = centerY + Math.sin(angle) * radius * 0.9;
			positions.set(index, { x, y });
			placeStar(nodes[index], x, y, colors[type]);
		});
	});
	document.querySelector("#project-map-caption").textContent = "Grouped by format";
	document.querySelector("#project-map-instruction").textContent = "Hover or focus a star for a quick read. Select it for the full story.";
	drawConnections();
}

function layoutTimeline() {
	axisLayer.replaceChildren();
	labelsLayer.replaceChildren();
	const dates = projects.map((project) => monthNumber(project.date));
	const first = Math.min(...dates);
	const last = Math.max(...dates);
	const paddedLast = last + 2;
	const axisY = 438;
	const axis = document.createElementNS(svgNS, "line");
	axis.setAttribute("x1", "48");
	axis.setAttribute("x2", "966");
	axis.setAttribute("y1", String(axisY));
	axis.setAttribute("y2", String(axisY));
	axisLayer.append(axis);
	[[966, axisY, 957, axisY - 5], [966, axisY, 957, axisY + 5]].forEach(([x1, y1, x2, y2]) => {
		const arrow = document.createElementNS(svgNS, "line");
		arrow.setAttribute("x1", String(x1));
		arrow.setAttribute("y1", String(y1));
		arrow.setAttribute("x2", String(x2));
		arrow.setAttribute("y2", String(y2));
		axisLayer.append(arrow);
	});
	[2023, 2024, 2025, 2026, 2027].forEach((year) => {
		const value = year * 12;
		if (value < first || value > paddedLast) return;
		const x = 48 + ((value - first) / (paddedLast - first)) * 918;
		const tick = document.createElementNS(svgNS, "line");
		tick.setAttribute("x1", String(x));
		tick.setAttribute("x2", String(x));
		tick.setAttribute("y1", String(axisY - 7));
		tick.setAttribute("y2", String(axisY + 7));
		axisLayer.append(tick);
		const label = document.createElement("span");
		label.className = "project-map__label project-map__label--year";
		label.textContent = String(year);
		label.style.left = `${x / 10}%`;
		labelsLayer.append(label);
	});
	const title = document.createElement("span");
	title.className = "project-map__axis-title";
	title.textContent = "chronology · month / year";
	labelsLayer.append(title);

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
			stem.setAttribute("x1", String(x));
			stem.setAttribute("x2", String(x));
			stem.setAttribute("y1", String(y + 14));
			stem.setAttribute("y2", String(axisY));
			stem.setAttribute("class", "project-map__stem");
			axisLayer.append(stem);
			placeStar(nodes[index], x, y, colors[projects[index].types[0]]);
		});
	});
	document.querySelector("#project-map-caption").textContent = "Along the timeline";
	document.querySelector("#project-map-instruction").textContent = "Projects are placed by month and year. The arrow leaves room for what comes next.";
	drawConnections();
}

function setView(view) {
	currentView = view;
	document.querySelectorAll("[data-project-view]").forEach((button) => {
		button.setAttribute("aria-pressed", String(button.dataset.projectView === view));
	});
	if (view === "timeline") layoutTimeline();
	else layoutConstellation();
}

function initializeConstellation() {
	projects.forEach((project, index) => nodes.push(createStar(project, index)));
	document.querySelector("#project-map-count").textContent = String(projects.length);
	document.querySelectorAll("[data-project-view]").forEach((button) => {
		button.addEventListener("click", () => setView(button.dataset.projectView));
	});
	document.querySelectorAll("[data-project-connection]").forEach((button) => {
		button.addEventListener("click", () => {
			const relation = button.dataset.projectConnection;
			if (activeConnections.has(relation)) activeConnections.delete(relation);
			else activeConnections.add(relation);
			button.setAttribute("aria-pressed", String(activeConnections.has(relation)));
			drawConnections();
		});
	});
	document.querySelector(".project-detail__close").addEventListener("click", () => detail.close());
	detail.addEventListener("click", (event) => {
		if (event.target === detail) detail.close();
	});
	detail.addEventListener("close", () => {
		document.querySelectorAll(".project-map__star.is-selected").forEach((star) => star.classList.remove("is-selected"));
	});
	setView("type");
}

initializeConstellation();
