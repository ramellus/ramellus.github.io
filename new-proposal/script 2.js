const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector("#mobile-menu");

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  mobileMenu.hidden = open;
  document.body.classList.toggle("menu-open", !open);
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
  });
});

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");

function parsePortfolio(markdown) {
  return markdown.split(/^## /m).slice(1).map((block) => {
    const [heading, ...lines] = block.trim().split("\n");
    const nameMatch = heading.match(/^\[(.*?)\]\((.*?)\)\s*$|^(.*)$/);
    const name = nameMatch?.[1] || nameMatch?.[3] || heading.trim();
    const headingUrl = nameMatch?.[2] || "";
    const fields = {};
    lines.forEach((line) => {
      const match = line.match(/^-\s+(.+?):\s*(.*)$/);
      if (match) {
        const key = match[1].replace(/\s*\(.*?\)\s*$/, "").trim().toLowerCase();
        fields[key] = match[2].trim();
      }
    });
    const value = (label) => {
      return fields[label.toLowerCase()] || "";
    };
    const description = value("Short description") || "A communication project developed for a specialist audience.";
    let image = value("Image") || "";
    if (image.startsWith("bicerin-logo.jpg") || image.startsWith("arcadia.png") || image.startsWith("transcend.png")) {
      image = `../portfolio/${image}`;
    } else if (image.startsWith("https://simoneramello.it/")) {
      image = image.replace("https://simoneramello.it/", "../");
    }
    return {
      name,
      date: value("Date"),
      clients: value("Client\\(s\\)").split(",").map((item) => item.trim()).filter(Boolean),
      types: value("Type\\(s\\)").split(",").map((item) => item.trim()).filter(Boolean),
      topics: value("Topic\\(s\\)").split(",").map((item) => item.trim()).filter(Boolean),
      description,
      image,
      url: headingUrl || value("Link"),
    };
  }).filter((project) => project.name);
}

function projectImage(project) {
  if (project.image) return project.image;
  return "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="#302a45"/><circle cx="300" cy="300" r="90" fill="none" stroke="#df5d55" stroke-width="2"/><text x="300" y="318" text-anchor="middle" fill="#f2f0df" font-family="Georgia" font-size="32">SR</text></svg>`
  );
}

function openProject(project) {
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img src="${projectImage(project)}" alt="">
      <div class="dialog-copy">
        <p class="kicker">${project.types.join(" · ")}</p>
        <h2 id="dialog-title">${project.name}</h2>
        <p>${project.description}</p>
        <dl class="dialog-meta">
          <dt>Client</dt><dd>${project.clients.join(", ")}</dd>
          <dt>Date</dt><dd>${project.date}</dd>
          <dt>Topics</dt><dd>${project.topics.join(", ")}</dd>
        </dl>
        ${project.url ? `<a href="${project.url}" target="_blank" rel="noopener">View project <span aria-hidden="true">↗</span></a>` : ""}
      </div>
    </div>`;
  dialog.showModal();
  dialog.setAttribute("aria-labelledby", "dialog-title");
}

function renderProjects(projects) {
  grid.innerHTML = projects.map((project, index) => `
    <article class="project-card" tabindex="0" data-index="${index}">
      <div class="project-card__image"><img src="${projectImage(project)}" alt="" loading="lazy"></div>
      <div class="project-card__body">
        <div class="project-card__meta"><span>${project.types.join(" · ")}</span><span>${project.date}</span></div>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
      </div>
    </article>`).join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const project = projects[Number(card.dataset.index)];
    card.addEventListener("click", () => openProject(project));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject(project);
      }
    });
  });
}

async function loadPortfolio() {
  try {
    const response = await fetch("../portfolio/data.md");
    if (!response.ok) throw new Error("Portfolio data unavailable");
    const projects = parsePortfolio(await response.text());
    let visible = projects;
    renderProjects(visible);

    document.querySelectorAll(".portfolio-filters button").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".portfolio-filters button").forEach((item) => item.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        const filter = button.dataset.filter;
        visible = filter === "all" ? projects : projects.filter((project) => project.types.some((type) => type.toLowerCase() === filter));
        renderProjects(visible);
      });
    });
  } catch (error) {
    grid.innerHTML = `<p class="project-card__body">The portfolio archive could not be loaded.</p>`;
  }
}

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

loadPortfolio();
