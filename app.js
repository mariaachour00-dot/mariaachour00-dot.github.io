// ================================================
// PORTFOLIO MARIA ACHOUR
// ================================================

document.addEventListener('DOMContentLoaded', function () {

// --- MENU MOBILE ---

const btnMenu = document.getElementById('mobile-nav-toggle');
const nav = document.getElementById('header');
const allItemNav = document.querySelectorAll('.nav-link');

btnMenu.addEventListener('click', () => {
    nav.classList.toggle('header-show');
});
allItemNav.forEach(item => {
    item.addEventListener('click', () => {
        nav.classList.remove('header-show');
    });
});


// --- BARRES DE COMPÉTENCES ---

const barres = document.querySelectorAll('.bar');
let dejaAnime = false;

function animerBarres() {
    const section = document.getElementById('competences');
    const position = section.getBoundingClientRect().top;
    if (position < window.innerHeight && !dejaAnime) {
        dejaAnime = true;
        barres.forEach(barre => {
            const pourcentage = barre.getAttribute('data-percent');
            barre.style.width = pourcentage + '%';
            barre.textContent = pourcentage + '%';
        });
    }
}
window.addEventListener('scroll', animerBarres);
window.addEventListener('load', animerBarres); 

// ================================================
// --- DONNÉES PROJETS (par thème + ID unique) ---
// ================================================

const projets = {

    // ---- CARTOGRAPHIE ----

    "carto-1": {
        title: "Carte Touristique de l'Ardèche",
        subtitle: "Cartographie touristique et analyse territoriale",
        image: "img/carte_touristique.jpg",
        date: "Janvier 2025",
        type: "Conception Cartographique",
        context: "Master 1 SIGMA – Module Conception Cartographie, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: null,
        description: `<p>Carte touristique représentant les principaux atouts du département de l'Ardèche : sites naturels, patrimoines culturels, voies de communication et équipements d'accueil.</p>
                      <p>Un soin particulier a été apporté à la sémiologie graphique et à la mise en page cartographique professionnelle.</p>`,
        objectives: [
            "Produire une carte touristique complète et lisible",
            "Maîtriser la sémiologie graphique adaptée au grand public",
            "Valoriser le territoire ardéchois à travers une représentation attractive",
            "Appliquer les règles de mise en page cartographique"
        ],
        tools: ["QGIS", "Affinity Designer", "Données INSEE et IGN", "OpenStreetMap"]
    },

    "carto-2": {
        title: "Évolution de la population en Ardèche (2000–2020)",
        subtitle: "Cartographie statistique – Département de l'Ardèche",
        image: "img/carte_statistique.jpg",
        date: "Décembre 2024",
        type: "Cartographie statistique",
        context: "Master 1 SIGMA – Module Cartographie, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: null,
        description: `<p>Cartographie statistique des données socio-économiques à l'échelle communale pour le département de l'Ardèche.</p>
                      <p>Différentes méthodes ont été mobilisées : choroplèthes, figurés proportionnels et combinaisons de variables pour mettre en évidence les disparités spatiales.</p>`,
        objectives: [
            "Maîtriser les méthodes de discrétisation statistique",
            "Choisir des modes de représentation adaptés aux variables",
            "Analyser les disparités spatiales du territoire ardéchois",
            "Produire des cartes thématiques professionnelles"
        ],
        tools: ["QGIS", "Données INSEE et IGN"]
    },

    "carto-3": {
        title: "Carte des résidences secondaires – Haute-Garonne",
        subtitle: "Pourcentage des résidences secondaires par commune",
        image: "img/pourcentage.jpg",
        date: "2024–2025",
        type: "Cartographie statistique",
        context: "Master 1 SIGMA – Module Mise en situation SIG, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: null,
        description: `<p>Carte représentant le pourcentage des résidences secondaires par commune dans le département de la Haute-Garonne, réalisée dans le cadre d'un exercice de mise en situation SIG.</p>`,
        objectives: [
            "Produire une carte choroplèthe statistiquement fiable",
            "Appliquer les méthodes de discrétisation adaptées",
            "Analyser la répartition spatiale des résidences secondaires"
        ],
        tools: ["QGIS"]
    },

    "carto-4": {
        title: "Solde naturel des communes de Haute-Garonne",
        subtitle: "Cartographie démographique",
        image: "img/solde naturel.jpg",
        date: "2024–2025",
        type: "Cartographie statistique",
        context: "Master 1 SIGMA – Module Mise en situation SIG, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: null,
        description: `<p>Carte représentant le solde naturel des communes du département de la Haute-Garonne, permettant de visualiser les dynamiques démographiques à l'échelle locale.</p>`,
        objectives: [
            "Visualiser les disparités du solde naturel à l'échelle communale",
            "Appliquer une sémiologie graphique adaptée aux données signées (positif/négatif)",
            "Analyser les dynamiques démographiques du territoire"
        ],
        tools: ["QGIS"]
    },

    "carto-5": {
        title: "Cartographie des paramètres climatiques en Algérie",
        subtitle: "Plusieurs cartes – Précipitations, températures et autres variables",
        image: "img/répartition des précipitation en algérie.png",
        date: "2022–2024",
        type: "Cartographie automatique",
        context: "Master Hydrologie, Climatologie & Territoire – Module Cartographie automatique, USTHB",
        rapport: "pdf_projet/ACHOUR MARIA- TP CARTO.pdf",
        description: `<p>Ensemble de cartes produites dans le cadre du module de cartographie automatique, représentant la répartition spatiale de différents paramètres climatiques en Algérie (précipitations, températures, humidité…).</p>
                      <p>Ces cartes mobilisent des techniques d'interpolation spatiale et de discrétisation statistique.</p>`,
        objectives: [
            "Maîtriser les techniques de cartographie automatique",
            "Interpoler des données climatiques ponctuelles à l'espace continu",
            "Produire des cartes thématiques climatiques professionnelles"
        ],
        tools: ["QGIS", "Surfer", "Excel"]
    },

    "carto-6": {
        title: "Distribution spatiale des pluies à risques – Bouzareah, Alger",
        subtitle: "Carte des périodes de retour des précipitations extrêmes",
        image: "img/période de retour bouzareah.png",
        date: "2022–2024",
        type: "Cartographie hydrologique",
        context: "Master Hydrologie, Climatologie & Territoire – USTHB",
        rapport: null,
        description: `<p>Cartes produites pour soutenir les travaux d'une collègue dans le cadre d'un module de Master. Elles représentent la distribution spatiale des pluies à risques dans la commune de Bouzareah et les périodes de retour associées.</p>`,
        objectives: [
            "Cartographier les pluies extrêmes à l'échelle communale",
            "Intégrer les résultats d'analyses fréquentielles (Hyfran+) dans un SIG",
            "Produire des outils d'aide à la décision pour la gestion des risques"
        ],
        tools: ["QGIS", "Excel", "Hyfran+"]
    },

    "carto-7": {
        title: "Carte de présentation de la commune de Bouinan, Alger",
        subtitle: "Cartographie de présentation territoriale",
        image: "img/presentation finale.png",
        date: "2022–2024",
        type: "Cartographie",
        context: "Master Hydrologie, Climatologie & Territoire – USTHB",
        rapport: null,
        description: `<p>Carte de présentation générale de la commune de Bouinan, réalisée pour soutenir les travaux d'une collègue dans le cadre d'un module de Master.</p>`,
        objectives: [
            "Produire une carte de localisation et de présentation territoriale",
            "Maîtriser la mise en page cartographique professionnelle"
        ],
        tools: ["QGIS"]
    },

    "carto-8": {
        title: "Carte de présentation de la wilaya de Oued Souf, Algérie",
        subtitle: "Cartographie de présentation territoriale",
        image: "img/Situation géographique oued souf.jpg",
        date: "2022–2024",
        type: "Cartographie",
        context: "Master Hydrologie, Climatologie & Territoire – USTHB",
        rapport: null,
        description: `<p>Carte de présentation générale de la wilaya de Oued Souf, réalisée pour soutenir les travaux d'une collègue dans le cadre d'un module de Master.</p>`,
        objectives: [
            "Produire une carte de localisation et de présentation territoriale",
            "Valoriser les données géographiques d'un territoire saharien"
        ],
        tools: ["QGIS"]
    },

    "carto-9": {
        title: "Carte de présentation de la commune de Bouzareah, Alger",
        subtitle: "Cartographie de présentation territoriale",
        image: "img/homogénéité.png",
        date: "2022–2024",
        type: "Cartographie",
        context: "Master Hydrologie, Climatologie & Territoire – USTHB",
        rapport: null,
        description: `<p>Carte de présentation générale de la commune de Bouzareah (Alger), réalisée pour soutenir les travaux d'une collègue dans le cadre d'un module de Master.</p>`,
        objectives: [
            "Produire une carte de localisation et de présentation territoriale",
            "Appliquer les règles de mise en page cartographique"
        ],
        tools: ["QGIS"]
    },

    // ---- TÉLÉDÉTECTION ----

    "tld-1": {
        title: "Classification d'occupation du sol – Baie d'Alger",
        subtitle: "Analyse par télédétection – Images satellites",
        image: "img/tld1.png",
        date: "2022–2024",
        type: "Télédétection",
        context: "Master Hydrologie, Climatologie & Territoire – Module Télédétection, USTHB",
        rapport: "pdf_projet/tptélédétection.pdf",
        description: `<p>Projet réalisé dans le cadre d'un module de télédétection, visant à exploiter des images satellites pour analyser l'occupation du sol sur la Baie d'Alger.</p>
                      <p>Différentes classifications supervisées et non-supervisées ont été appliquées afin d'identifier les grandes catégories d'occupation du sol.</p>`,
        objectives: [
            "Maîtriser les méthodes de classification d'images satellites",
            "Analyser l'occupation du sol par télédétection",
            "Interpréter les résultats et évaluer la précision des classifications"
        ],
        tools: ["ENVI"]
    },

    "tld-2": {
        title: "Zones inondées suite au tsunami de 2004 – Océan Indien",
        subtitle: "Détection de changement par images satellites",
        image: "img/tld2.png",
        date: "2022–2024",
        type: "Télédétection",
        context: "Master Hydrologie, Climatologie & Territoire – Module Télédétection, USTHB",
        rapport: "pdf_projet/teledetection_inondation.pdf",
        description: `<p>Projet basé sur la détection de changement à partir d'images satellites, visant à identifier les zones inondées après le tsunami de 2004 dans l'océan Indien.</p>
                      <p>L'analyse comparative avant/après a permis de délimiter précisément les zones affectées.</p>`,
        objectives: [
            "Appliquer les techniques de détection de changement par télédétection",
            "Identifier et cartographier les zones inondées post-tsunami",
            "Analyser l'impact spatial d'un événement extrême"
        ],
        tools: ["QGIS"]
    },

    // ---- BASE DE DONNÉES ----

    "bdd-1": {
        title: "Système de Gestion Forestière et Conditions Climatiques",
        subtitle: "Base de données spatiale PostGIS / PostgreSQL",
        image: "img/base_de_donnée.jpg",
        image2: "img/base_de_donnée_table.jpg",
        date: "Décembre 2024",
        type: "Base de données spatiale",
        context: "Master 1 SIGMA – Module Bases de données spatiales, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: "pdf_projet/DocBD_ACHOUR_LIBERONA.pdf",
        description: `<p>Conception et déploiement d'une base de données spatiale sous PostgreSQL/PostGIS dédiée à la gestion forestière en lien avec les conditions climatiques locales.</p>
                      <p>Le modèle intègre les peuplements forestiers, les stations météorologiques, les données climatiques historiques et les risques d'incendie.</p>`,
        objectives: [
            "Concevoir un MCD robuste pour la gestion forestière et climatique",
            "Implémenter la base de données sous PostgreSQL / PostGIS",
            "Réaliser des requêtes spatiales pour l'analyse des risques incendie",
            "Connecter la base à un SIG pour la visualisation cartographique"
        ],
        tools: ["PostgreSQL / PostGIS", "Looping (MCD/MLD – méthode Merise)"]
    },

    // ---- CLIMAT ----

    "climat-1": {
        title: "Cartographie des Zones Vulnérables aux Inondations",
        subtitle: "Wilaya de Sidi Bel Abbès (1900–2015)",
        image: "img/poster.jpg",
        date: "Octobre 2022",
        type: "Poster scientifique",
        context: "1ʳᵉ édition du Séminaire & Salon National de la Climatologie (SSNC), USTHB",
        rapport: "pdf_projet/poster.pdf",
        description: `<p>La démarche adoptée repose sur une analyse progressive combinant traitement statistique et cartographie. Un classement a été réalisé en fonction du nombre d'inondations enregistrées par wilaya, ce qui a permis d'identifier les territoires les plus exposés.</p>
                      <p>Une étude plus fine a ensuite été réalisée à l'échelle locale à l'aide de Google Earth Pro, avec la délimitation du lit mineur, moyen et majeur de l'oued afin d'identifier les zones les plus exposées au risque d'inondation.</p>
                      <p>Ce poster a été présenté à la 1ʳᵉ édition du Séminaire National de la Climatologie à l'USTHB en octobre 2022.</p>`,
        objectives: [
            "Identifier et cartographier les zones à risque d'inondation",
            "Analyser l'évolution des événements extrêmes sur plus d'un siècle",
            "Proposer un outil visuel d'aide à la décision pour la protection civile",
            "Valoriser les données historiques climatiques et hydrologiques"
        ],
        tools: ["QGIS", "Google Earth Pro", "Excel"]
    },

    "climat-2": {
        title: "Événements Pluviométriques Extrêmes et Circulation Atmosphérique",
        subtitle: "Cas du Sud de l'Algérie – Mémoire de Master",
        image: "img/carte_memoire.png",
        image2: "img/diagramme_recapitulatif.png",
        date: "26/05/2024",
        type: "Mémoire de Master",
        context: "Master Hydrologie, Climatologie & Territoire – USTHB, Alger",
        rapport: "pdf_projet/rapport_memoire.pdf",
        description: `<p>Ce mémoire analyse la relation entre les précipitations extrêmes et les types de circulation atmosphérique dans le sud de l'Algérie, une région désertique à forte variabilité climatique.</p>
                      <p>L'étude s'appuie sur des données journalières issues de 19 stations météorologiques et combine analyse statistique, indices climatiques ETCCDI (RClimdex), modélisation fréquentielle (Gumbel, GEV sous HYFRAN) et analyse synoptique.</p>
                      <p>Les résultats mettent en évidence une variabilité marquée des régimes pluviométriques et permettent d'estimer les périodes de retour des épisodes extrêmes (2 à 100 ans).</p>`,
        objectives: [
            "Trouver un lien entre la circulation atmosphérique générale et les précipitations extrêmes",
            "Identifier les situations qui génèrent les pluies extrêmes",
            "Caractérisation et analyse explicative des types de circulation associés",
            "Mise en évidence d'un ou plusieurs seuils de déclenchement à partir de 19 stations",
            "Ajuster les données pluviométriques aux différentes lois d'ajustement",
            "Estimer les périodes de retour des pluies à risque (2 à 100 ans)"
        ],
        tools: ["ArcGIS", "QGIS", "RClimdex", "XLSTAT", "Hyfran+", "Données ERA5 / ONM"]
    },

    "climat-3": {
        title: "Analyse des indices de confort climato-touristique",
        subtitle: "Climat et Tourisme",
        image: "img/climat_tourisme.png",
        date: "2022–2024",
        type: "Étude climatique",
        context: "Master Hydrologie, Climatologie & Territoire – Module Climat et Tourisme, USTHB",
        rapport: "pdf_projet/climat_tourisme.pdf",
        description: `<p>Travail réalisé dans le cadre du module Climat et Tourisme, portant sur l'analyse des indices de confort climato-touristique pour évaluer l'attractivité climatique d'un territoire selon les saisons.</p>`,
        objectives: [
            "Calculer et interpréter les indices de confort climatique touristique",
            "Analyser la saisonnalité climatique d'un territoire",
            "Évaluer le potentiel touristique en lien avec les conditions climatiques"
        ],
        tools: ["Excel"]
    },

    "climat-4": {
        title: "Modélisation des scénarios climatiques – LARS-WG",
        subtitle: "Générateur météorologique stochastique",
        image: "img/modélisation.png",
        date: "2022–2024",
        type: "Modélisation climatique",
        context: "Master Hydrologie, Climatologie & Territoire – Module Modélisation Climatique, USTHB",
        rapport: "pdf_projet/rapport_LARSWG_modélisation.pdf",
        description: `<p>Travail réalisé dans le cadre du module Modélisation Climatique. Il porte sur l'utilisation du générateur météorologique stochastique LARS-WG pour simuler des scénarios climatiques futurs et analyser la variabilité des précipitations et températures.</p>`,
        objectives: [
            "Maîtriser le générateur météorologique LARS-WG",
            "Simuler des scénarios climatiques à l'échelle locale",
            "Analyser les projections de précipitations et de températures",
            "Interpréter les résultats pour la gestion des risques climatiques"
        ],
        tools: ["LARS-WG", "R-Studio", "Excel"]
    },

    // ---- GÉOMATIQUE ----

    "geom-1": {
        title: "Vulnérabilité Urbaine – Vagues de Chaleur, Tarn",
        subtitle: "Modélisation ICU & Analyse de risque – Projet Atelier",
        image: "img/projet_atelier.jpg",
        image2: "img/cartographie_ilots_de_chaleur.jpg",
        date: "Janvier 2025",
        type: "Projet SIG & Cartographie de la vulnérabilité",
        context: "Master 1 SIGMA – Projet Atelier, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: "pdf_projet/Rapport projet tutoré.pdf",
        description: `<p>Analyse de la vulnérabilité urbaine face aux vagues de chaleur dans le département du Tarn, avec modélisation des Îlots de Chaleur Urbains (ICU) par télédétection.</p>
                      <p>La démarche croise données satellitaires (température de surface, NDVI, imperméabilisation), données démographiques et indicateurs de vulnérabilité sociale.</p>`,
        objectives: [
            "Modéliser les Îlots de Chaleur Urbains à partir d'images satellites",
            "Croiser les données thermiques avec la vulnérabilité sociale",
            "Produire une carte de risque canicule pour le département du Tarn",
            "Proposer des recommandations pour l'adaptation climatique"
        ],
        tools: ["QGIS / Console Python", "PostgreSQL / PostGIS", "Imagerie Landsat 8", "Données INSEE et IGN", "HTML, CSS & JavaScript", "Looping"]
    },

    "geom-2": {
        title: "Occupation des sols enrichie & Trame verte – Plantaurel / PNR Pyrénées Ariégeoises",
        subtitle: "Mise en situation professionnelle – Rôle de géomaticien",
        image: "img/pnr.png",
        date: "2024–2025",
        type: "Analyse SIG",
        context: "Master 1 SIGMA – Module Mise en situation professionnelle, Université Toulouse Jean Jaurès / INP-ENSAT",
        rapport: "pdf_projet/geomatique_pnr.pdf",
        description: `<p>Travail réalisé dans le cadre d'un module de mise en situation professionnelle, visant à se placer dans le rôle d'un géomaticien.</p>
                      <p>Le projet porte sur l'enrichissement de la couche d'occupation des sols et l'analyse de la trame verte et bleue sur le secteur du Plantaurel, dans le Parc Naturel Régional des Pyrénées Ariégeoises.</p>`,
        objectives: [
            "Enrichir une couche d'occupation des sols existante",
            "Analyser la connectivité écologique (trame verte et bleue)",
            "Produire des cartes thématiques pour un commanditaire",
            "Appliquer une démarche professionnelle de géomaticien"
        ],
        tools: ["QGIS", "ArcGIS", "Excel"]
    }
};


// ================================================
// --- MODAL ---
// ================================================

const modal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');

function ouvrirModal(id) {
    const projet = projets[id];
    if (!projet) return;

    // Images
    let imagesHTML = '';
    if (projet.image2) {
        imagesHTML = `
            <div class="modal-double-image">
                <img src="${projet.image}" alt="${projet.title}">
                <img src="${projet.image2}" alt="${projet.title}">
            </div>`;
    } else {
        imagesHTML = `<img src="${projet.image}" alt="${projet.title}" class="modal-image">`;
    }

    // Objectifs
    let objectifsList = projet.objectives.map(obj => `<li>${obj}</li>`).join('');

    // Outils
    let outilsTags = projet.tools.map(t => `<span class="modal-tag">${t}</span>`).join('');

    // Bouton rapport (si disponible)
    let rapportBtn = '';
    if (projet.rapport) {
        rapportBtn = `
            <a href="${projet.rapport}" target="_blank" class="modal-rapport-btn">
                <i class="fas fa-file-pdf"></i> Télécharger le rapport
            </a>`;
    }

    document.querySelector('.modal-body').innerHTML = `
        ${imagesHTML}
        <h2 class="modal-title">${projet.title}</h2>
        <p class="modal-subtitle">${projet.subtitle}</p>

        <div class="modal-meta">
            <div class="modal-meta-item"><i class="fas fa-calendar-alt"></i><span>${projet.date}</span></div>
            <div class="modal-meta-item"><i class="fas fa-tag"></i><span>${projet.type}</span></div>
            <div class="modal-meta-item"><i class="fas fa-university"></i><span>${projet.context}</span></div>
        </div>

        <div class="modal-description">${projet.description}</div>

        <div class="modal-objectives">
            <h4><i class="fas fa-bullseye"></i> Objectifs du projet</h4>
            <ul>${objectifsList}</ul>
        </div>

        <p class="tools-title"><i class="fas fa-tools"></i> Outils & logiciels</p>
        <div class="modal-tags">${outilsTags}</div>

        ${rapportBtn}
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Clic sur bouton "Voir en détail"
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-view-project');
    if (btn) {
        e.stopPropagation();
        const id = btn.getAttribute('data-project');
        ouvrirModal(id);
    }
});

// Clic sur bouton "Rapport"
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-rapport');
    if (btn) {
        e.stopPropagation();
        const rapport = btn.getAttribute('data-rapport');
        if (rapport) {
            window.open(rapport, '_blank');
        }
    }
});

// Fermer la modal
modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
});
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
});


// ================================================
// --- CAROUSELS PAR THÈME ---
// ================================================

document.querySelectorAll('.theme-block').forEach(block => {
    const track = block.querySelector('.carousel-track');
    const btnPrev = block.querySelector('.carousel-btn.prev');
    const btnNext = block.querySelector('.carousel-btn.next');
    const container = block.querySelector('.carousel-track-container');

    if (!track || !btnPrev || !btnNext) return;

    let currentIndex = 0;

    function getCardWidth() {
        const card = track.querySelector('.portfolio-item');
        if (!card) return 0;
        const gap = 24;
        return card.offsetWidth + gap;
    }

    function getVisibleCount() {
        const containerWidth = container.offsetWidth;
        const cardW = getCardWidth();
        return cardW > 0 ? Math.floor(containerWidth / cardW) : 1;
    }

    function getTotalCards() {
        return track.querySelectorAll('.portfolio-item').length;
    }

    function updateCarousel() {
        const cardW = getCardWidth();
        track.style.transform = `translateX(-${currentIndex * cardW}px)`;
        const visible = getVisibleCount();
        const total = getTotalCards();
        btnPrev.disabled = currentIndex <= 0;
        btnNext.disabled = currentIndex >= total - visible;
    }

    btnPrev.addEventListener('click', () => {
        if (currentIndex > 0) { currentIndex--; updateCarousel(); }
    });
    btnNext.addEventListener('click', () => {
        const visible = getVisibleCount();
        const total = getTotalCards();
        if (currentIndex < total - visible) { currentIndex++; updateCarousel(); }
    });

    window.addEventListener('resize', () => { currentIndex = 0; updateCarousel(); });
    updateCarousel();
});


// --- ANIMATION CHAMPS CONTACT ---

const inputFields = document.querySelectorAll('input, textarea');
inputFields.forEach(field => {
    field.addEventListener('input', (e) => {
        if (e.target.value !== '') {
            e.target.parentNode.classList.add('animation');
        } else {
            e.target.parentNode.classList.remove('animation');
        }
    });
});
});