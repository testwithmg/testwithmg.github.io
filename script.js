document.addEventListener("DOMContentLoaded", function () {
	/* ================= MOBILE NAV DRAWER ================= */
	const navToggle = document.getElementById("navToggle");
	const mobileDrawer = document.getElementById("mobileDrawer");

	if (navToggle && mobileDrawer) {
		function setDrawer(open) {
			mobileDrawer.classList.toggle("hidden", !open);
			mobileDrawer.classList.toggle("flex", open);
			navToggle.setAttribute("aria-expanded", open ? "true" : "false");
		}

		navToggle.addEventListener("click", function (e) {
			e.stopPropagation();
			setDrawer(mobileDrawer.classList.contains("hidden"));
		});

		mobileDrawer.querySelectorAll("a").forEach(function (link) {
			link.addEventListener("click", function () {
				setDrawer(false);
			});
		});

		document.addEventListener("click", function (e) {
			if (
				!mobileDrawer.classList.contains("hidden") &&
				!mobileDrawer.contains(e.target) &&
				!navToggle.contains(e.target)
			) {
				setDrawer(false);
			}
		});

		window.addEventListener("keydown", function (e) {
			if (e.key === "Escape") setDrawer(false);
		});

		window.addEventListener("resize", function () {
			if (window.innerWidth >= 1024) setDrawer(false);
		});
	}

	/* ================= FILTERABLE GRIDS (PROJECTS / SKILLS) ================= */
	document.querySelectorAll("[data-filter-group]").forEach(function (group) {
		const targetSelector = group.getAttribute("data-filter-target");
		const items = targetSelector ? Array.from(document.querySelectorAll(targetSelector)) : [];
		const buttons = Array.from(group.querySelectorAll(".filter-pill"));

		if (items.length === 0 || buttons.length === 0) return;

		buttons.forEach(function (btn) {
			btn.addEventListener("click", function () {
				const filter = btn.getAttribute("data-filter") || "all";

				buttons.forEach(function (b) {
					b.classList.toggle("active", b === btn);
				});

				items.forEach(function (item) {
					const cats = (item.getAttribute("data-category") || "").split(/\s+/);
					const visible = filter === "all" || cats.includes(filter);
					item.classList.toggle("is-hidden", !visible);
				});
			});
		});
	});

	/* ================= TESTIMONIALS ================= */
	const container = document.getElementById("testimonialContainer");
	if (container) {
		const defaultTestimonials = [
			{ name: "QA Lead", role: "Healthcare & Security Releases", avatar: "", initials: "QL", message: "Mahaguru's security and API testing caught critical IDOR and PHI exposure issues before go-live.", rating: 5 },
			{ name: "Backend Engineer", role: "API & Database Team", avatar: "images/reviewer-backend.png", initials: "BE", message: "His JMeter load tests pinpointed 7 API bottlenecks and helped cut p95 latency from 1,850 ms to 380 ms.", rating: 5 },
			{ name: "Product Owner", role: "Agile Delivery", avatar: "images/reviewer-po.png", initials: "PO", message: "Consistent, thorough regression and role-based API checks reduced our production defect leakage by 32%.", rating: 5 },
			{ name: "Tech Lead", role: "Web & Mobile Engineering", avatar: "", initials: "TL", message: "Strong command of Burp Suite, OWASP ZAP, and SQL reconciliation across healthcare and fintech workflows.", rating: 5 },
			{ name: "Scrum Master", role: "Release Management", avatar: "images/reviewer-scrum.png", initials: "SM", message: "Clear defect triage, reproducible bug reports, and reliable release sign-off every sprint.", rating: 5 },
			{ name: "Voice-AI Team", role: "Automation & QA", avatar: "images/reviewer-voiceai.png", initials: "VA", message: "Built our Playwright + WebAudio red-teaming framework and cut runtime prompt tokens by ~90%.", rating: 5 }
		];

		function createReviewCard(t) {
			const card = document.createElement("article");
			card.className = "illus-card p-6 flex flex-col justify-between gap-4";

			const top = document.createElement("div");

			const starsEl = document.createElement("div");
			starsEl.className = "text-mustard tracking-widest text-base mb-2";
			starsEl.textContent = "\u2605".repeat(Math.max(1, Math.min(5, Number(t.rating) || 5)));

			const msgEl = document.createElement("p");
			msgEl.className = "text-bodyink text-sm leading-relaxed";
			msgEl.textContent = `"${t.message}"`;

			top.appendChild(starsEl);
			top.appendChild(msgEl);

			const authorEl = document.createElement("div");
			authorEl.className = "pt-3 border-t border-iceborder flex items-center gap-3 text-xs text-slate-600";

			if (t.avatar) {
				const img = document.createElement("img");
				img.src = t.avatar;
				img.alt = `${t.name} portrait illustration`;
				img.className = "w-12 h-12 rounded-2xl object-cover object-top shrink-0";
				authorEl.appendChild(img);
			} else {
				const badge = document.createElement("span");
				badge.className = "w-12 h-12 rounded-2xl bg-mustard border border-ink font-display font-bold text-sm text-ink flex items-center justify-center shrink-0";
				badge.textContent = t.initials || "QA";
				authorEl.appendChild(badge);
			}

			const meta = document.createElement("div");
			const strong = document.createElement("strong");
			strong.className = "font-display text-sm text-ink block";
			strong.textContent = t.name;
			const roleSpan = document.createElement("span");
			roleSpan.textContent = t.role;
			meta.appendChild(strong);
			meta.appendChild(roleSpan);
			authorEl.appendChild(meta);

			card.appendChild(top);
			card.appendChild(authorEl);
			return card;
		}

		container.replaceChildren();
		defaultTestimonials.forEach(function (t) {
			container.appendChild(createReviewCard(t));
		});
	}
});

/* ================= INTERACTIVE CAPABILITY CONSOLE ================= */
document.addEventListener("DOMContentLoaded", function () {
	const consoleRoot = document.getElementById("qaConsole");
	if (consoleRoot) {
		const tabs = Array.from(consoleRoot.querySelectorAll("[data-console-tab]"));
		const panels = Array.from(consoleRoot.querySelectorAll("[data-console-panel]"));

		tabs.forEach(function (tab) {
			tab.addEventListener("click", function () {
				const target = tab.getAttribute("data-console-tab");
				tabs.forEach(function (t) {
					const active = t === tab;
					t.classList.toggle("bg-mustard", active);
					t.classList.toggle("border-2", active);
					t.classList.toggle("border-ink", active);
					t.classList.toggle("text-ink", active);
					t.classList.toggle("bg-white", !active);
					t.classList.toggle("border", !active);
					t.classList.toggle("border-iceborder", !active);
					t.classList.toggle("text-bodyink", !active);
				});
				panels.forEach(function (p) {
					p.classList.toggle("hidden", p.getAttribute("data-console-panel") !== target);
				});
			});
		});
	}

	/* ================= INTERACTIVE PROJECT DETAIL MODAL ================= */
	const modal = document.getElementById("projectModal");
	const modalTitle = document.getElementById("modalTitle");
	const modalDomain = document.getElementById("modalDomain");
	const modalTag = document.getElementById("modalTag");
	const modalMetrics = document.getElementById("modalMetrics");
	const modalBullets = document.getElementById("modalBullets");
	const modalClose = document.getElementById("modalClose");

	if (modal && modalTitle && modalBullets) {
		function closeModal() {
			modal.classList.add("hidden");
			modal.classList.remove("flex");
			document.body.style.overflow = "";
		}

		document.querySelectorAll(".project-item").forEach(function (card) {
			card.style.cursor = "pointer";
			card.addEventListener("click", function () {
				const title = card.querySelector("h2") ? card.querySelector("h2").textContent : "";
				const domain = card.querySelector("p") ? card.querySelector("p").textContent : "";
				const badge = card.querySelector("span") ? card.querySelector("span").textContent : "";
				const metrics = Array.from(card.querySelectorAll(".flex.flex-wrap span")).map(function (s) { return s.textContent; });
				const bullets = Array.from(card.querySelectorAll("ul li")).map(function (li) { return li.textContent; });

				modalTitle.textContent = title;
				if (modalDomain) modalDomain.textContent = domain;
				if (modalTag) modalTag.textContent = badge;

				if (modalMetrics) {
					modalMetrics.replaceChildren();
					metrics.forEach(function (m) {
						const span = document.createElement("span");
						span.className = "px-2.5 py-1 rounded bg-canvas font-mono text-xs font-semibold text-ink";
						span.textContent = m;
						modalMetrics.appendChild(span);
					});
				}

				modalBullets.replaceChildren();
				bullets.forEach(function (b) {
					const li = document.createElement("li");
					li.textContent = b;
					modalBullets.appendChild(li);
				});

				modal.classList.remove("hidden");
				modal.classList.add("flex");
				document.body.style.overflow = "hidden";
			});
		});

		if (modalClose) modalClose.addEventListener("click", closeModal);
		modal.addEventListener("click", function (e) {
			if (e.target === modal) closeModal();
		});
		window.addEventListener("keydown", function (e) {
			if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
		});
	}

	/* ================= ANIMATED STAT COUNTERS ================= */
	const counters = Array.from(document.querySelectorAll("[data-count-to]"));
	if (counters.length > 0 && "IntersectionObserver" in window) {
		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				const el = entry.target;
				observer.unobserve(el);

				const target = Number(el.getAttribute("data-count-to"));
				const prefix = el.getAttribute("data-prefix") || "";
				const suffix = el.getAttribute("data-suffix") || "";
				const duration = 900;
				const start = performance.now();

				function tick(now) {
					const progress = Math.min(1, (now - start) / duration);
					const eased = 1 - Math.pow(1 - progress, 3);
					const val = Math.round(target * eased);
					el.textContent = prefix + val.toLocaleString() + suffix;
					if (progress < 1) requestAnimationFrame(tick);
				}
				requestAnimationFrame(tick);
			});
		}, { threshold: 0.3 });

		counters.forEach(function (c) { observer.observe(c); });
	}
});

/* ================= SCROLL REVEAL & COPY EMAIL ================= */
document.addEventListener("DOMContentLoaded", function () {
	const reveals = Array.from(document.querySelectorAll(".reveal"));
	if (reveals.length > 0 && "IntersectionObserver" in window) {
		const io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12 });
		reveals.forEach(function (el) { io.observe(el); });
	} else {
		reveals.forEach(function (el) { el.classList.add("is-visible"); });
	}

	const copyBtn = document.getElementById("copyEmailBtn");
	if (copyBtn) {
		copyBtn.addEventListener("click", function () {
			const email = copyBtn.getAttribute("data-email") || "mahaguru2003@gmail.com";
			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard.writeText(email).then(function () {
					const orig = copyBtn.textContent;
					copyBtn.textContent = "Copied!";
					setTimeout(function () { copyBtn.textContent = orig; }, 1800);
				});
			}
		});
	}
});
