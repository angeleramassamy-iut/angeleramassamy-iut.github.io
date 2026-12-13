/* ==========================================================
   fun.js : petits effets du portfolio d'Angèle Ramassamy
   1. Texte qui s'écrit tout seul
   2. Apparition en douceur au défilement
   3. Cartes du portfolio qui bougent au survol
   4. Bouton « retour en haut »
   5. Visionneuse d'images (on reste sur le site)
   ========================================================== */
(function () {
	var ROSE = "#B76E79", POUDRE = "#E8B4B8", INK = "#1E1E1E";

	/* ---------- Styles des effets ---------- */
	var css = `
	/* 1. Texte qui s'écrit */
	.typed-line { margin-top: 0.6em; font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.5em; color: ${ROSE}; min-height: 1.6em; }
	.typed-caret { display: inline-block; margin-left: 2px; color: ${POUDRE}; animation: fun-blink 0.9s step-end infinite; font-style: normal; }
	@keyframes fun-blink { 50% { opacity: 0; } }

	/* 2. Apparition au défilement (seulement si le JavaScript marche) */
	.fun-ready .fun-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.8s ease, transform 0.8s ease; }
	.fun-ready .fun-reveal.fun-visible { opacity: 1; transform: none; }

	/* 3. Cartes qui bougent au survol */
	.features article { transition: transform 0.35s ease, box-shadow 0.35s ease !important; }
	.features article:hover { transform: translateY(-6px); box-shadow: 0 14px 34px rgba(183, 110, 121, 0.22) !important; }
	.features article .image { overflow: hidden; border-radius: 10px; }
	.features article .image img { transition: transform 0.6s ease; }
	.features article:hover .image img { transform: scale(1.05); }

	/* 4. Bouton retour en haut */
	#fun-top { position: fixed; left: 24px; bottom: 24px; width: 48px; height: 48px; border-radius: 50%; border: 0;
		background: ${POUDRE}; color: ${INK}; font-size: 22px; line-height: 48px; text-align: center; cursor: pointer;
		box-shadow: 0 6px 18px rgba(0,0,0,0.18); opacity: 0; pointer-events: none; transform: translateY(12px);
		transition: opacity 0.3s ease, transform 0.3s ease, background 0.3s ease; z-index: 10001; padding: 0; }
	#fun-top.fun-show { opacity: 1; pointer-events: auto; transform: none; }
	#fun-top:hover { background: ${ROSE}; color: #fff; }

	/* 5. Visionneuse d'images */
	#fun-lb { position: fixed; inset: 0; z-index: 10002; display: flex; align-items: center; justify-content: center; flex-direction: column;
		background: rgba(30, 30, 30, 0.92); opacity: 0; pointer-events: none; transition: opacity 0.3s ease; padding: 4vh 6vw; }
	#fun-lb.fun-open { opacity: 1; pointer-events: auto; }
	#fun-lb img { max-width: 100%; max-height: 78vh; border-radius: 10px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); transform: scale(0.96); transition: transform 0.3s ease; }
	#fun-lb.fun-open img { transform: none; }
	#fun-lb .fun-lb-titre { margin-top: 1.2em; color: #F3D5CF; font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.3em; text-align: center; }
	#fun-lb .fun-lb-compteur { margin-top: 0.3em; color: #BFB3AE; font-size: 0.8em; letter-spacing: 0.15em; }
	#fun-lb button { position: absolute; border: 0; background: rgba(232,180,184,0.15); color: #F3D5CF; cursor: pointer;
		width: 52px; height: 52px; border-radius: 50%; font-size: 26px; line-height: 52px; padding: 0; transition: background 0.2s ease; }
	#fun-lb button:hover { background: ${POUDRE}; color: ${INK}; }
	#fun-lb .fun-lb-fermer { top: 22px; right: 22px; }
	#fun-lb .fun-lb-prec { left: 22px; top: 50%; margin-top: -26px; }
	#fun-lb .fun-lb-suiv { right: 22px; top: 50%; margin-top: -26px; }
	#fun-lb .fun-lb-retour { position: static; width: auto; height: auto; line-height: 1; margin-top: 1.2em; padding: 0.7em 1.6em;
		border-radius: 2em; font-size: 0.8em; letter-spacing: 0.12em; text-transform: uppercase; background: ${POUDRE}; color: ${INK}; font-family: 'Montserrat', sans-serif; }
	#fun-lb .fun-lb-retour:hover { background: #fff; }

	@media (prefers-reduced-motion: reduce) {
		.fun-ready .fun-reveal { opacity: 1; transform: none; transition: none; }
		.typed-caret { animation: none; }
	}`;
	var style = document.createElement("style");
	style.textContent = css;
	document.head.appendChild(style);

	/* ---------- 1. Texte qui s'écrit tout seul ---------- */
	var MOTS = {
		fr: ["Marketing digital", "Communication", "Réseaux sociaux", "E-commerce"],
		en: ["Digital marketing", "Communication", "Social media", "E-commerce"],
		es: ["Marketing digital", "Comunicación", "Redes sociales", "Comercio electrónico"]
	};
	var cible = document.getElementById("typed");
	if (cible) {
		var langue = (document.documentElement.lang || "fr").slice(0, 2);
		var mots = MOTS[langue] || MOTS.fr;
		var i = 0, n = 0, efface = false;
		(function taper() {
			var mot = mots[i];
			n += efface ? -1 : 1;
			cible.textContent = mot.slice(0, n);
			var pause = efface ? 45 : 95;
			if (!efface && n === mot.length) { efface = true; pause = 1600; }
			else if (efface && n === 0) { efface = false; i = (i + 1) % mots.length; pause = 350; }
			setTimeout(taper, pause);
		})();
	}

	/* ---------- 2. Apparition au défilement ---------- */
	if ("IntersectionObserver" in window) {
		var elements = document.querySelectorAll(
			"#main .container > h3, #main .container > h4, #main .container > p, #main video, .features article, .feature-icons li, #main iframe"
		);
		document.documentElement.classList.add("fun-ready");
		var obs = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) { e.target.classList.add("fun-visible"); obs.unobserve(e.target); }
			});
		}, { threshold: 0.12 });
		elements.forEach(function (el, k) {
			el.classList.add("fun-reveal");
			if (el.matches(".feature-icons li")) { el.style.transitionDelay = (k % 6) * 0.07 + "s"; }
			obs.observe(el);
		});
	}

	/* ---------- 4. Bouton retour en haut ---------- */
	var bouton = document.createElement("button");
	bouton.id = "fun-top";
	bouton.setAttribute("aria-label", "Retour en haut");
	bouton.textContent = "↑";
	document.body.appendChild(bouton);
	bouton.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
	window.addEventListener("scroll", function () {
		bouton.classList.toggle("fun-show", window.scrollY > 500);
	}, { passive: true });

	/* ---------- 5. Visionneuse d'images ---------- */
	var TXT = {
		fr: { retour: "← Retour au portfolio", fermer: "Fermer", prec: "Image précédente", suiv: "Image suivante" },
		en: { retour: "← Back to portfolio", fermer: "Close", prec: "Previous image", suiv: "Next image" },
		es: { retour: "← Volver al portafolio", fermer: "Cerrar", prec: "Imagen anterior", suiv: "Imagen siguiente" }
	};
	var t = TXT[(document.documentElement.lang || "fr").slice(0, 2)] || TXT.fr;
	var liens = Array.prototype.filter.call(
		document.querySelectorAll(".features article a.image"),
		function (a) { return /\.(jpe?g|png|gif|webp)$/i.test(a.getAttribute("href") || ""); }
	);
	if (liens.length) {
		var lb = document.createElement("div");
		lb.id = "fun-lb";
		lb.setAttribute("role", "dialog");
		lb.innerHTML =
			'<button class="fun-lb-fermer" aria-label="' + t.fermer + '">×</button>' +
			'<button class="fun-lb-prec" aria-label="' + t.prec + '">‹</button>' +
			'<button class="fun-lb-suiv" aria-label="' + t.suiv + '">›</button>' +
			'<img alt="" />' +
			'<div class="fun-lb-titre"></div>' +
			'<div class="fun-lb-compteur"></div>' +
			'<button class="fun-lb-retour">' + t.retour + '</button>';
		document.body.appendChild(lb);
		var img = lb.querySelector("img"), titre = lb.querySelector(".fun-lb-titre"), compteur = lb.querySelector(".fun-lb-compteur");
		var actuel = 0;
		function montrer(k) {
			actuel = (k + liens.length) % liens.length;
			var a = liens[actuel], h4 = a.parentNode.querySelector("h4");
			img.src = a.getAttribute("href");
			img.alt = (a.querySelector("img") || {}).alt || "";
			titre.textContent = h4 ? h4.textContent : "";
			compteur.textContent = (actuel + 1) + " / " + liens.length;
		}
		function ouvrir(k) { montrer(k); lb.classList.add("fun-open"); document.body.style.overflow = "hidden"; }
		function fermer() { lb.classList.remove("fun-open"); document.body.style.overflow = ""; }
		liens.forEach(function (a, k) {
			a.addEventListener("click", function (e) { e.preventDefault(); ouvrir(k); });
		});
		lb.querySelector(".fun-lb-fermer").addEventListener("click", fermer);
		lb.querySelector(".fun-lb-retour").addEventListener("click", fermer);
		lb.querySelector(".fun-lb-prec").addEventListener("click", function (e) { e.stopPropagation(); montrer(actuel - 1); });
		lb.querySelector(".fun-lb-suiv").addEventListener("click", function (e) { e.stopPropagation(); montrer(actuel + 1); });
		lb.addEventListener("click", function (e) { if (e.target === lb) fermer(); });
		document.addEventListener("keydown", function (e) {
			if (!lb.classList.contains("fun-open")) return;
			if (e.key === "Escape") fermer();
			if (e.key === "ArrowLeft") montrer(actuel - 1);
			if (e.key === "ArrowRight") montrer(actuel + 1);
		});
	}
})();
