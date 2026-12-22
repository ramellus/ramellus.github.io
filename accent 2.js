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
			trainingService.open = true;
		}
	}

	updateMainView();
	window.addEventListener("hashchange", updateMainView);
}
