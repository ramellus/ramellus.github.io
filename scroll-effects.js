const progressBar = document.querySelector(".scroll-progress__bar");
const revealTargets = document.querySelectorAll([
	".hero__content h1",
	".hero__intro",
	".section-title",
	".about__portrait",
	".about .prose",
	".timeline__item",
	".client-logo-window",
	".service-card",
	".training__image",
	".training__content .prose"
].join(", "));

document.body.classList.add("has-scroll-effects");

function updateScrollProgress() {
	const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
	const progress = scrollRange > 0 ? Math.min(window.scrollY / scrollRange, 1) : 0;
	progressBar.style.setProperty("--scroll-progress", String(progress));
}

let scrollScheduled = false;
function scheduleScrollProgress() {
	if (scrollScheduled) return;
	scrollScheduled = true;
	window.requestAnimationFrame(() => {
		updateScrollProgress();
		scrollScheduled = false;
	});
}

window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
window.addEventListener("load", updateScrollProgress, { once: true });
updateScrollProgress();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
	document.querySelectorAll(".timeline, .services-grid").forEach(group => {
		Array.from(group.children).forEach((item, index) => {
			item.style.setProperty("--scroll-delay", `${index * 90}ms`);
		});
	});

	const revealObserver = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add("is-visible");
			revealObserver.unobserve(entry.target);
		});
	}, {
		threshold: 0.12,
		rootMargin: "0px 0px -10% 0px"
	});

	revealTargets.forEach(target => {
		target.classList.add("scroll-reveal");
		revealObserver.observe(target);
	});

	const constellation = document.querySelector(".constellation");
	if (constellation) {
		const observeScrollItems = node => {
			if (!(node instanceof Element)) return;
			if (node.matches(".star, .cluster-label, .topic-group-label")) {
				node.classList.add("scroll-item-reveal");
				revealObserver.observe(node);
			}
			node.querySelectorAll(".star, .cluster-label, .topic-group-label").forEach(item => {
				item.classList.add("scroll-item-reveal");
				revealObserver.observe(item);
			});
		};
		const itemObserver = new MutationObserver(records => {
			records.forEach(record => record.addedNodes.forEach(observeScrollItems));
		});
		itemObserver.observe(constellation, { childList: true, subtree: true });
		observeScrollItems(constellation);
	}
}
