const yearEl = document.getElementById("year");
if (yearEl) {
	yearEl.textContent = String(new Date().getFullYear());
}

// ==========================================================================
// 1. MENÚ DE NAVEGACIÓN MÓVIL
// ==========================================================================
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

// ==========================================================================
// 2. ACORDEÓN EXCLUSIVO DE FAQ
// ==========================================================================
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

// ==========================================================================
// 3. SCROLL-SPY + BARRA LÁSER DE PROGRESO DE LECTURA
// ==========================================================================
const header = document.querySelector("header");
const scrollProgressBar = document.getElementById("scroll-progress");
const desktopNavLinks = Array.from(
	document.querySelectorAll('nav[aria-label="Navegación principal"] a[href^="#"]'),
);
const mobileNavLinks = Array.from(
	document.querySelectorAll('#mobile-menu a[href^="#"]'),
);
const trackedSections = ["trabajos", "services", "how-we-work", "about", "faq", "contact"]
	.map((id) => document.getElementById(id))
	.filter(Boolean);

if (trackedSections.length > 0) {
	let currentActiveId = null;
	let ticking = false;

	const updateNavLinks = (activeId) => {
		desktopNavLinks.forEach((link) => {
			const targetId = link.getAttribute("href").slice(1);
			const isActive = targetId === activeId;
			const isCta = targetId === "contact";

			if (isCta) {
				link.classList.toggle("ring-2", isActive);
				link.classList.toggle("ring-[var(--accent-warm)]", isActive);
			} else {
				link.classList.toggle("text-[var(--text-heading)]", isActive);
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

			if (!isCta) {
				link.classList.toggle("text-[var(--accent)]", isActive);
				link.classList.toggle("font-semibold", isActive);
				link.classList.toggle("text-[var(--text-muted)]", !isActive);
			}
		});
	};

	const updateScrollTelemetry = () => {
		const docHeight =
			document.documentElement.scrollHeight - window.innerHeight;
		if (scrollProgressBar && docHeight > 0) {
			const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
			scrollProgressBar.style.width = `${pct}%`;
		}

		const headerHeight = header ? header.offsetHeight : 76;
		const scrollAnchor = window.scrollY + headerHeight + 110;
		const nearBottom =
			window.innerHeight + window.scrollY >=
			document.documentElement.scrollHeight - 6;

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
			updateScrollTelemetry();
			ticking = false;
		});
	};

	refreshScrollSpy = onScrollOrResize;
	window.addEventListener("scroll", onScrollOrResize, { passive: true });
	window.addEventListener("resize", onScrollOrResize, { passive: true });
	updateScrollTelemetry();
}

// ==========================================================================
// 4. REVELADO PROGRESIVO EN SCROLL (INTERSECTION OBSERVER)
// ==========================================================================
const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && revealElements.length > 0) {
	const revealObserver = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
	);

	revealElements.forEach((el) => revealObserver.observe(el));
} else {
	revealElements.forEach((el) => el.classList.add("is-visible"));
}

// ==========================================================================
// 5. TARJETAS SPOTLIGHT + INCLINACIÓN 3D SUAVE EN ESCRITORIO
// ==========================================================================
const spotlightCards = document.querySelectorAll(".spotlight-card");
const isFinePointer = window.matchMedia("(pointer: fine)").matches;

if (isFinePointer) {
	spotlightCards.forEach((card) => {
		const hasTilt = card.hasAttribute("data-tilt");

		card.addEventListener("mousemove", (event) => {
			const rect = card.getBoundingClientRect();
			const x = event.clientX - rect.left;
			const y = event.clientY - rect.top;

			card.style.setProperty("--mouse-x", `${x}px`);
			card.style.setProperty("--mouse-y", `${y}px`);

			if (hasTilt) {
				const normX = x / rect.width - 0.5;
				const normY = y / rect.height - 0.5;
				card.style.setProperty("--rx", `${(-normY * 4.5).toFixed(2)}deg`);
				card.style.setProperty("--ry", `${(normX * 5.5).toFixed(2)}deg`);
			}
		});

		card.addEventListener("mouseleave", () => {
			card.style.setProperty("--rx", "0deg");
			card.style.setProperty("--ry", "0deg");
		});
	});
}

// ==========================================================================
// 6. INSPECTOR INTERACTIVO ANTES / DESPUÉS (BANCO DE PRUEBAS)
// ==========================================================================
const compareStage = document.getElementById("compare-stage");
const compareRange = document.getElementById("compare-range");
const compareBadge = document.getElementById("compare-readout-badge");
const compareRipple = document.getElementById("compare-metric-ripple");
const comparePid = document.getElementById("compare-metric-pid");

if (compareStage) {
	let isDraggingCompare = false;

	const setCompareSplit = (rawPct) => {
		const pct = Math.min(95, Math.max(5, Number(rawPct)));
		compareStage.style.setProperty("--split", `${pct}%`);
		if (compareRange) {
			compareRange.value = String(Math.round(pct));
		}

		if (compareBadge && compareRipple && comparePid) {
			if (pct >= 66) {
				compareBadge.textContent = "INGRESO // FALLA ACTIVA";
				compareBadge.className =
					"px-2 py-0.5 font-bold rounded-sm bg-red-500/20 text-red-400";
				compareRipple.textContent = "142 mVpp (Inestable)";
				comparePid.textContent = "Deriva Térmica";
			} else if (pct <= 34) {
				compareBadge.textContent = "ENTREGA // QC CALIBRADO";
				compareBadge.className =
					"px-2 py-0.5 font-bold rounded-sm bg-emerald-500/20 text-emerald-400";
				compareRipple.textContent = "3.8 mVpp (Nominal)";
				comparePid.textContent = "Estable ±0.1 °C";
			} else {
				compareBadge.textContent = `COMPARACIÓN ${Math.round(pct)} / ${100 - Math.round(pct)}`;
				compareBadge.className =
					"px-2 py-0.5 font-bold rounded-sm bg-amber-500/20 text-amber-400";
				compareRipple.textContent = "142 mVpp -> 4 mVpp";
				comparePid.textContent = "PID Sintonizado";
			}
		}
	};

	const updateFromClientX = (clientX) => {
		const rect = compareStage.getBoundingClientRect();
		const pct = ((clientX - rect.left) / rect.width) * 100;
		setCompareSplit(pct);
	};

	compareStage.addEventListener("pointerdown", (event) => {
		isDraggingCompare = true;
		compareStage.setPointerCapture(event.pointerId);
		updateFromClientX(event.clientX);
	});

	compareStage.addEventListener("pointermove", (event) => {
		if (!isDraggingCompare) return;
		updateFromClientX(event.clientX);
	});

	const stopCompareDrag = () => {
		isDraggingCompare = false;
	};

	compareStage.addEventListener("pointerup", stopCompareDrag);
	compareStage.addEventListener("pointercancel", stopCompareDrag);

	if (compareRange) {
		compareRange.addEventListener("input", () => {
			setCompareSplit(compareRange.value);
		});
	}

	document.querySelectorAll("[data-compare-preset]").forEach((btn) => {
		btn.addEventListener("click", () => {
			setCompareSplit(btn.getAttribute("data-compare-preset"));
		});
	});
}

// ==========================================================================
// 7. FILTRO INTERACTIVO DE EQUIPAMIENTO + PRE-CARGA EN 1 CLIC
// ==========================================================================
const filterButtons = document.querySelectorAll("[data-equip-filter]");
const equipmentChips = document.querySelectorAll("[data-equip-cat]");

filterButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		const category = btn.getAttribute("data-equip-filter");

		filterButtons.forEach((other) => {
			const active = other === btn;
			other.classList.toggle("bg-[var(--accent)]", active);
			other.classList.toggle("border-[var(--accent)]", active);
			other.classList.toggle("text-white", active);
			other.classList.toggle("font-bold", active);
			other.classList.toggle("bg-[var(--bg-card)]", !active);
			other.classList.toggle("border-[var(--border-color)]", !active);
			other.classList.toggle("text-[var(--text-muted)]", !active);
		});

		equipmentChips.forEach((chip) => {
			const match =
				category === "all" || chip.getAttribute("data-equip-cat") === category;
			chip.classList.toggle("is-filtered-out", !match);
			chip.classList.toggle(
				"is-highlighted",
				category !== "all" && match,
			);
		});
	});
});

// Pre-carga amigable hacia la Ficha de Pre-Diagnóstico desde Casos y Equipos
const equipmentInput = document.getElementById("contact-equipment");
const problemInput = document.getElementById("contact-problem");
const intakeCard = document.getElementById("intake-ticket-card");

document.querySelectorAll("[data-prefill-equipment]").forEach((trigger) => {
	trigger.addEventListener("click", () => {
		const equipmentName = trigger.getAttribute("data-prefill-equipment");
		const contactSection = document.getElementById("contact");

		if (contactSection) {
			contactSection.scrollIntoView({ behavior: "smooth" });
		}

		if (equipmentInput && equipmentName) {
			equipmentInput.value = equipmentName;
		}

		if (intakeCard) {
			intakeCard.classList.add("ring-2", "ring-[var(--accent)]");
			setTimeout(() => {
				intakeCard.classList.remove("ring-2", "ring-[var(--accent)]");
			}, 1600);
		}

		setTimeout(() => {
			if (problemInput) {
				problemInput.focus({ preventScroll: true });
			}
		}, 650);
	});
});

// Chips rápidos de tipo de intervención dentro de la Ficha Técnica
const serviceChips = document.querySelectorAll("[data-service-chip]");
const serviceHiddenInput = document.getElementById("contact-service-type");

serviceChips.forEach((chip) => {
	chip.addEventListener("click", () => {
		const selectedService = chip.getAttribute("data-service-chip");
		const placeholderEquip = chip.getAttribute("data-placeholder-equip");

		if (serviceHiddenInput && selectedService) {
			serviceHiddenInput.value = selectedService;
		}
		if (equipmentInput && placeholderEquip) {
			equipmentInput.placeholder = placeholderEquip;
		}

		serviceChips.forEach((other) => {
			const active = other === chip;
			other.classList.toggle("border-[var(--accent)]", active);
			other.classList.toggle("bg-[var(--accent)]/15", active);
			other.classList.toggle("text-[var(--accent)]", active);
			other.classList.toggle("font-bold", active);
			other.classList.toggle("border-[var(--border-color)]", !active);
			other.classList.toggle("bg-[var(--bg-main)]", !active);
			other.classList.toggle("text-[var(--text-muted)]", !active);
		});
	});
});

// ==========================================================================
// 8. VALIDACIÓN Y ENVÍO ASÍNCRONO DEL FORMULARIO (WEB3FORMS)
// ==========================================================================
const validationMessages = {
	"contact-name": "Por favor, ingresa tu nombre o el de tu laboratorio.",
	"contact-email": "Por favor, ingresa un correo electrónico válido.",
	"contact-phone": "Por favor, ingresa un teléfono o WhatsApp de contacto.",
	"contact-equipment": "Por favor, indícanos qué equipo deseas evaluar.",
	"contact-problem":
		"Por favor, describe brevemente el síntoma o falla del equipo.",
};

Object.entries(validationMessages).forEach(([fieldId, message]) => {
	const field = document.getElementById(fieldId);
	if (!field) return;
	field.addEventListener("invalid", () => field.setCustomValidity(message));
	field.addEventListener("input", () => field.setCustomValidity(""));
});

const contactForm = document.getElementById("contact-form");
const contactSubmit = document.getElementById("contact-submit");
const formStatus = document.getElementById("form-status");

if (contactForm && contactSubmit && formStatus) {
	const statusBaseClasses = "p-4 border text-sm rounded-sm";
	const showStatus = (message, isSuccess) => {
		formStatus.textContent = message;
		formStatus.className = isSuccess
			? `${statusBaseClasses} bg-emerald-950/60 border-emerald-500/50 text-emerald-300`
			: `${statusBaseClasses} bg-red-950/60 border-red-500/50 text-red-300`;
	};

	contactForm.addEventListener("submit", async (event) => {
		event.preventDefault();

		const defaultButtonText = contactSubmit.textContent;
		contactSubmit.disabled = true;
		contactSubmit.textContent = "Registrando solicitud...";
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
					"Ficha recibida correctamente. Un especialista de nuestro taller te responderá a la brevedad.",
					true,
				);
				contactForm.reset();
			} else {
				showStatus(
					"No pudimos enviar la ficha en este momento. Intenta nuevamente o escríbenos directo por WhatsApp.",
					false,
				);
			}
		} catch {
			showStatus(
				"Error de conexión al enviar. Verifica tu red o contáctanos directamente por WhatsApp.",
				false,
			);
		} finally {
			contactSubmit.disabled = false;
			contactSubmit.textContent = defaultButtonText;
		}
	});
}
