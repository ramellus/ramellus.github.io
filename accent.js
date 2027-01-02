const accentButtons = [...document.querySelectorAll(".accent-picker__button")];
const accents = ["coral", "lilac", "teal"];
const savedAccent = localStorage.getItem("site-accent-color");
const initialAccent = accents.includes(savedAccent) ? savedAccent : "coral";

function setAccent(accent) {
	document.body.dataset.accentColor = accent;
	localStorage.setItem("site-accent-color", accent);
	accentButtons.forEach(button => {
		button.setAttribute("aria-pressed", String(button.dataset.accent === accent));
	});
}

setAccent(initialAccent);
accentButtons.forEach(button => {
	button.addEventListener("click", () => setAccent(button.dataset.accent));
});

const serviceTabs = [...document.querySelectorAll(".services-tab")];
const servicePanels = serviceTabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));

serviceTabs.forEach((tab, index) => {
	tab.prepend(servicePanels[index].querySelector(".service-icon"));
});

document.querySelectorAll(".service-examples .project-card__image img, .about-intro__portrait-frame img").forEach(image => {
	const imageUrl = new URL(image.getAttribute("src"), document.baseURI);
	image.parentElement.style.setProperty("--duotone-mask", `url("${imageUrl.href}")`);
});

function activateServiceTab(index, moveFocus = false) {
	serviceTabs.forEach((tab, tabIndex) => {
		const isActive = tabIndex === index;
		const panel = servicePanels[tabIndex];

		tab.setAttribute("aria-selected", String(isActive));
		tab.tabIndex = isActive ? 0 : -1;
		panel.hidden = !isActive;
		panel.classList.remove("is-entering");

		if (isActive) {
			void panel.offsetWidth;
			panel.classList.add("is-entering");
		}
	});

	if (moveFocus) {
		serviceTabs[index].focus();
	}
}

serviceTabs.forEach((tab, index) => {
	tab.addEventListener("click", () => activateServiceTab(index));
	tab.addEventListener("keydown", event => {
		let nextIndex;
		if (event.key === "ArrowRight") {
			nextIndex = (index + 1) % serviceTabs.length;
		} else if (event.key === "ArrowLeft") {
			nextIndex = (index - 1 + serviceTabs.length) % serviceTabs.length;
		} else if (event.key === "Home") {
			nextIndex = 0;
		} else if (event.key === "End") {
			nextIndex = serviceTabs.length - 1;
		} else {
			return;
		}

		event.preventDefault();
		activateServiceTab(nextIndex, true);
	});
});

document.querySelectorAll("details.service-item").forEach(service => {
	const summary = service.querySelector(".service-summary");
	const examples = service.querySelector(".service-examples");

	summary.addEventListener("click", event => {
		if (!service.open) {
			return;
		}

		event.preventDefault();
		if (service.classList.contains("is-closing")) {
			return;
		}

		examples.style.setProperty("--examples-height", `${examples.scrollHeight}px`);
		service.classList.add("is-closing");
	});

	examples.addEventListener("animationend", event => {
		if (event.animationName !== "service-examples-close") {
			return;
		}

		service.open = false;
		service.classList.remove("is-closing");
		examples.style.removeProperty("--examples-height");
	});
});

const trainingDetail = document.querySelector("#training-detail");
if (trainingDetail) {
	const main = trainingDetail.closest("main");
	const trainingTab = document.querySelector("#service-tab-training");
	const trainingService = document.querySelector("#training-service");
	const trainingTitle = document.querySelector("#training-detail-title");
	const homePageTitle = document.title;

	function updateMainView() {
		const showTrainingDetail = window.location.hash === "#training";
		main.dataset.page = showTrainingDetail ? "training" : "home";
		trainingDetail.hidden = !showTrainingDetail;
		document.title = showTrainingDetail ? `${trainingTitle.textContent} · Simone Ramello` : homePageTitle;

		if (showTrainingDetail) {
			window.scrollTo({ top: 0, behavior: "instant" });
			trainingTitle.focus({ preventScroll: true });
		} else if (window.location.hash === "#services") {
			if (trainingTab) {
				activateServiceTab(serviceTabs.indexOf(trainingTab));
			} else if (trainingService) {
				trainingService.open = true;
			}
		}
	}

	updateMainView();
	window.addEventListener("hashchange", updateMainView);
}
