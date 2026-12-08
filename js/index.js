const yearEl = document.getElementById("year");
if (yearEl) {
	yearEl.textContent = String(new Date().getFullYear());
}

// Menú de navegación móvil
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const menuIconOpen = document.getElementById("menu-icon-open");
const menuIconClose = document.getElementById("menu-icon-close");

if (menuToggle && mobileMenu && menuIconOpen && menuIconClose) {
	const setMenuOpen = (isOpen) => {
		mobileMenu.classList.toggle("hidden", !isOpen);
		menuToggle.setAttribute("aria-expanded", String(isOpen));
		menuToggle.setAttribute(
			"aria-label",
			isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación",
		);
		menuIconOpen.classList.toggle("hidden", isOpen);
		menuIconClose.classList.toggle("hidden", !isOpen);
	};

	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		setMenuOpen(!isOpen);
	});

	mobileMenu.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => setMenuOpen(false));
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			setMenuOpen(false);
		}
	});
}

// Acordeón exclusivo para Preguntas Frecuentes (FAQ)
let refreshScrollSpy = () => {};

const faqItems = document.querySelectorAll("#faq details");
faqItems.forEach((item) => {
	item.addEventListener("toggle", () => {
		if (item.open) {
			faqItems.forEach((other) => {
				if (other !== item && other.open) {
					other.open = false;
				}
			});
		}
		refreshScrollSpy();
	});
});

// Seguimiento de sección activa en la barra de navegación (Scroll-Spy)
const header = document.querySelector("header");
const headerBar = header ? header.firstElementChild : null;
const desktopNavLinks = Array.from(
	document.querySelectorAll('nav[aria-label="Navegación principal"] a[href^="#"]'),
);
const mobileNavLinks = Array.from(
	document.querySelectorAll('#mobile-menu a[href^="#"]'),
);
const trackedSections = ["about", "services", "how-we-work", "faq", "contact"]
	.map((id) => document.getElementById(id))
	.filter(Boolean);

if (trackedSections.length > 0 && (desktopNavLinks.length > 0 || mobileNavLinks.length > 0)) {
	let currentActiveId = null;
	let ticking = false;

	const updateNavLinks = (activeId) => {
		desktopNavLinks.forEach((link) => {
			const targetId = link.getAttribute("href").slice(1);
			const isActive = targetId === activeId;
			const isCta = targetId === "contact";

			if (isCta) {
				link.classList.toggle("ring-2", isActive);
				link.classList.toggle("ring-blue-300", isActive);
				link.classList.toggle("ring-offset-2", isActive);
				link.classList.toggle("ring-offset-[var(--bg-main)]", isActive);
			} else {
				link.classList.toggle("text-white", isActive);
				link.classList.toggle("border-[var(--accent)]", isActive);
				link.classList.toggle("text-[var(--text-muted)]", !isActive);
				link.classList.toggle("border-transparent", !isActive);
			}

			if (isActive) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		});

		mobileNavLinks.forEach((link) => {
			const targetId = link.getAttribute("href").slice(1);
			const isActive = targetId === activeId;
			const isCta = targetId === "contact";

			if (isCta) {
				link.classList.toggle("ring-2", isActive);
				link.classList.toggle("ring-blue-300", isActive);
			} else {
				link.classList.toggle("text-[var(--accent)]", isActive);
				link.classList.toggle("font-semibold", isActive);
				link.classList.toggle("text-[var(--text-muted)]", !isActive);
			}

			if (isActive) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		});
	};

	const computeActiveSection = () => {
		const headerHeight = headerBar ? headerBar.offsetHeight : 80;
		const scrollAnchor = window.scrollY + headerHeight + 100;
		const nearBottom =
			window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

		let activeId = null;

		if (nearBottom) {
			activeId = trackedSections[trackedSections.length - 1].id;
		} else {
			for (const section of trackedSections) {
				const sectionTop = section.getBoundingClientRect().top + window.scrollY;
				if (scrollAnchor >= sectionTop) {
					activeId = section.id;
				}
			}
		}

		if (activeId !== currentActiveId) {
			currentActiveId = activeId;
			updateNavLinks(activeId);
		}
	};

	const onScrollOrResize = () => {
		if (ticking) return;
		ticking = true;
		window.requestAnimationFrame(() => {
			computeActiveSection();
			ticking = false;
		});
	};

	refreshScrollSpy = onScrollOrResize;
	window.addEventListener("scroll", onScrollOrResize, { passive: true });
	window.addEventListener("resize", onScrollOrResize, { passive: true });
	computeActiveSection();
}

// Mensajes de validación personalizados del formulario
const validationMessages = {
	"contact-name": "Por favor, ingresa tu nombre completo.",
	"contact-email": "Por favor, ingresa un correo electrónico válido.",
	"contact-phone": "Por favor, ingresa tu número de teléfono.",
	"contact-equipment": "Por favor, especifica el tipo de equipo a reparar.",
	"contact-problem":
		"Por favor, cuéntanos brevemente cuál es el problema del equipo.",
};

Object.entries(validationMessages).forEach(([fieldId, message]) => {
	const field = document.getElementById(fieldId);
	if (!field) return;
	field.addEventListener("invalid", () => field.setCustomValidity(message));
	field.addEventListener("input", () => field.setCustomValidity(""));
});

// Envío asíncrono del formulario de contacto (Web3Forms)
const contactForm = document.getElementById("contact-form");
const contactSubmit = document.getElementById("contact-submit");
const formStatus = document.getElementById("form-status");

if (contactForm && contactSubmit && formStatus) {
	const statusBaseClasses = "p-4 border text-sm rounded-sm";
	const showStatus = (message, isSuccess) => {
		formStatus.textContent = message;
		formStatus.className = isSuccess
			? `${statusBaseClasses} bg-emerald-950/50 border-emerald-500/50 text-emerald-300`
			: `${statusBaseClasses} bg-red-950/50 border-red-500/50 text-red-300`;
	};

	contactForm.addEventListener("submit", async (event) => {
		event.preventDefault();

		const defaultButtonText = contactSubmit.textContent;
		contactSubmit.disabled = true;
		contactSubmit.textContent = "Enviando solicitud...";
		formStatus.className = "hidden";

		try {
			const payload = Object.fromEntries(new FormData(contactForm));
			const response = await fetch(contactForm.action, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify(payload),
			});
			const result = await response.json();

			if (response.ok && result.success) {
				showStatus(
					"Solicitud enviada correctamente. Nuestro equipo técnico se pondrá en contacto a la brevedad.",
					true,
				);
				contactForm.reset();
			} else {
				showStatus(
					"No pudimos procesar tu solicitud. Por favor, intenta nuevamente o escríbenos por WhatsApp.",
					false,
				);
			}
		} catch {
			showStatus(
				"Error de conexión al enviar el formulario. Verifica tu internet o contáctanos por WhatsApp.",
				false,
			);
		} finally {
			contactSubmit.disabled = false;
			contactSubmit.textContent = defaultButtonText;
		}
	});
}
