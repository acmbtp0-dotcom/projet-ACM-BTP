/**
 * ACM BTP - Moteur Interactif & Données Techniques (ES6+)
 * Afrique Construction Métallique & BTP
 * N'dotré, Rue Douk Saga, Abidjan - Côte d'Ivoire
 * Téléphone / WhatsApp : +225 05 04 69 22 87 | Email : acmbtp0@gmail.com
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. DONNÉES TECHNIQUES CERTIFIÉES DES 4 CHANTIERS
  // =========================================================================
  const chantiersData = {
    chantier1: {
      id: "chantier1",
      code: "CH-01",
      nom: "Chantier 1 : Travaux de Montage & Érection",
      categorieNom: "Montage & Levage",
      lieu: "Zone Industrielle • Abidjan",
      items: [
        {
          titre: "Levage de poutre maîtresse HEA 300",
          desc: "Manutention et levage coordonné au camion-grue d'une poutre maîtresse en profilé HEA 300 avec élingues certifiées.",
          img: "images/chantier1-1.jpg"
        },
        {
          titre: "Assemblage au sol d'une ferme treillis 28m",
          desc: "Boulonnage et contrôle de géométrie au sol d'une ferme triangulée grande portée avant mise en place en toiture.",
          img: "images/chantier1-2.jpg"
        },
        {
          titre: "Boulonnage structurel haute résistance HR 10.9",
          desc: "Serrage contrôlé au couplemètre des boulons structurels HR 10.9 sur platines d'aboutement de poteaux.",
          img: "images/chantier1-3.jpg"
        },
        {
          titre: "Calage d'aplomb & alignement géométrique",
          desc: "Vérification au niveau optique et théodolite de la verticalité des fûts de poteaux avant scellement définitif.",
          img: "images/chantier1-4.jpg"
        },
        {
          titre: "Pose des pannes de toiture en profilés Z",
          desc: "Fixation des pannes de couverture en profilés Z galvanisés avec éclisses d'aboutement et liernes de rigidification.",
          img: "images/chantier1-5.jpg"
        },
        {
          titre: "Mise en place des liernes et contreventements",
          desc: "Installation des tirants obliques et poutres au vent en cornières pour assurer la stabilité globale sous rafales de vent.",
          img: "images/chantier1-6.jpg"
        },
        {
          titre: "Fixation des bacs acier anti-condensation",
          desc: "Pose de la couverture en bacs acier galvanisé prélaqué 75/100e avec cavaliers et rondelles d'étanchéité néoprène.",
          img: "images/chantier1-7.jpg"
        },
        {
          titre: "Soudage de continuité sur platine d'about",
          desc: "Exécution de cordons de soudure bout à bout certifiés à l'arc électrode enrobée sur assemblages poteaux-arbalétriers.",
          img: "images/chantier1-8.jpg"
        },
        {
          titre: "Couverture de toiture & pose des faîtières",
          desc: "Achèvement de la toiture industrielle avec intégration des faîtières crantées et closoirs ventilés.",
          img: "images/chantier1-9.jpg"
        },
        {
          titre: "Finitions d'étanchéité & rives de toiture",
          desc: "Abergement périphérique et rives métalliques façonnées sur mesure pour rejet efficace des eaux pluviales.",
          img: "images/chantier1-10.jpg"
        },
        {
          titre: "Contrôle géométrique d'ensemble sous toiture",
          desc: "Vérification au théodolite de l'absence de flèche résiduelle sur les arbalétriers après mise en charge de la couverture.",
          img: "images/chantier1-11.jpg"
        },
        {
          titre: "Réception définitive de la charpente achevée",
          desc: "Inspection visuelle finale, retouches de peinture antirouille époxy sur assemblages et procès-verbal de conformité.",
          img: "images/chantier1-12.jpg"
        }
      ]
    },
    chantier2: {
      id: "chantier2",
      code: "CH-02",
      nom: "Chantier 2 : Hangars & Charpente Métallique",
      categorieNom: "Charpente Hangar",
      lieu: "Plateforme Logistique • Abidjan",
      items: [
        {
          titre: "Ossature principale d'entrepôt logistique",
          desc: "Structure porteuse en profilés IPE 400 et IPE 360 offrant un volume libre sans poteau central sur 1 800 m².",
          img: "images/chantier2-1.jpg"
        },
        {
          titre: "Fermes métalliques grande portée sans appui",
          desc: "Fermes tubulaires haute rigidité dimensionnées pour reprendre les charges de toiture et surpressions climatiques.",
          img: "images/chantier2-2.jpg"
        },
        {
          titre: "Façade bardage double peau avec isolation",
          desc: "Habillage périphérique en tôles nervurées prélaquées avec isolation thermique pour protection des marchandises.",
          img: "images/chantier2-3.jpg"
        },
        {
          titre: "Portique d'entrée pour pont roulant 10 tonnes",
          desc: "Renforcement des poteaux de façade avec corbeaux d'appui recevant les poutres de roulement pour engin de levage.",
          img: "images/chantier2-4.jpg"
        },
        {
          titre: "Structure autoportante avec chéneaux d'évacuation",
          desc: "Chéneaux métalliques en acier galvanisé forte pente pour évacuation rapide des eaux pluviales torrentielles.",
          img: "images/chantier2-5.jpg"
        },
        {
          titre: "Halle de stockage finie prête à l'exploitation",
          desc: "Vue d'ensemble de la charpente métallique prête pour exploitation logistique et réception des racks de stockage.",
          img: "images/chantier2-6.jpg"
        }
      ]
    },
    chantier3: {
      id: "chantier3",
      code: "CH-03",
      nom: "Chantier 3 : Cuves, Silos & Chaudronnerie",
      categorieNom: "Chaudronnerie Industrielle",
      lieu: "Atelier N'dotré & Site Pétrolier",
      items: [
        {
          titre: "Roulage de virole acier carbone épaisseur 12mm",
          desc: "Cintrage sur rouleuse hydraulique 3 rouleaux de tôles d'acier pour constitution du corps cylindrique de cuve.",
          img: "images/chantier3-1.jpg"
        },
        {
          titre: "Assemblage étanche de cuve cylindrique 120 m³",
          desc: "Pointage et soudage automatique à l'arc sous flux des viroles assemblées avec fonds bombés GRC normalisés.",
          img: "images/chantier3-2.jpg"
        },
        {
          titre: "Soudure orbitale TIG sur tuyauterie haute pression",
          desc: "Réalisation de passes de pénétration au procédé TIG avec purge d'argon sur lignes de tuyauteries d'hydrocarbures.",
          img: "images/chantier3-3.jpg"
        },
        {
          titre: "Trémie pyramidale de dosage avec trappe guillotine",
          desc: "Ouvrage chaudronné mécanosoudé avec goussets de renfort et trappe de déchargement étanche pour granulats.",
          img: "images/chantier3-4.jpg"
        },
        {
          titre: "Collecteur industriel avec brides normalisées PN16",
          desc: "Fabrication d'un collecteur de distribution avec piquages soudés et brides à collerette collet battu PN16.",
          img: "images/chantier3-5.jpg"
        },
        {
          titre: "Contrôle non-destructif par ressuage des cordons",
          desc: "Application de pénétrant rouge et révélateur pour détection de micro-fissures superficielles sur soudures étanches.",
          img: "images/chantier3-6.jpg"
        },
        {
          titre: "Skid modulaire de pompage avec châssis mécano-soudé",
          desc: "Intégration d'un ensemble moto-pompe sur skid rigide en profilés UPN avec bac de rétention étanche.",
          img: "images/chantier3-7.jpg"
        },
        {
          titre: "Épreuve d'étanchéité sous pression de service",
          desc: "Mise en eau sous pression d'épreuve (1,5 fois la pression de calcul) avec enregistrement graphique des paliers.",
          img: "images/chantier3-8.jpg"
        },
        {
          titre: "Traitement décapage & revêtement époxy anticorrosion",
          desc: "Sablage SA 2.5 et application d'un primaire époxy riche en zinc suivi d'une finition polyuréthane haute durabilité.",
          img: "images/chantier3-9.jpg"
        }
      ]
    },
    chantier4: {
      id: "chantier4",
      code: "CH-04",
      nom: "Chantier 4 : Ouvrages BTP & Massifs Béton",
      categorieNom: "BTP & Génie Civil",
      lieu: "Site Industriel • Abidjan",
      items: [
        {
          titre: "Implantation & coulage de massifs d'ancrage",
          desc: "Coffrage et coulage en béton armé dosé à 350 kg/m³ des plots de fondation recevant les fûts de poteaux métalliques.",
          img: "images/chantier4-1.jpg"
        },
        {
          titre: "Ferraillage haute adhérence & scellement de tiges",
          desc: "Façonnage d'armatures FeE500 et positionnement précis au gabarit des tiges d'ancrage filetées haute résistance.",
          img: "images/chantier4-2.jpg"
        },
        {
          titre: "Dallage industriel armé & longrines de répartition",
          desc: "Mise en œuvre d'un dallage à usage lourd avec finition lissée au quartz et joints de dilatation sciés étanches.",
          img: "images/chantier4-3.jpg"
        },
        {
          titre: "Superstructure mixte & socles techniques pour équipements",
          desc: "Réalisation des longrines de ceinturage et plots supports renforcés pour groupes compresseurs et cuves.",
          img: "images/chantier4-4.jpg"
        }
      ]
    },
    chantier5: {
      id: "chantier5",
      code: "CH-05",
      nom: "Chantier 5 : Montage de Charpente & Levage à la Grue",
      categorieNom: "Levage & Grue Mobile",
      lieu: "Zone Industrielle • Abidjan",
      items: [
        {
          titre: "Implantation & calage des poteaux sur massifs béton",
          desc: "Positionnement millimétrique des platines de fûts de poteaux métalliques sur tiges d'ancrage scellées dans les massifs béton armé.",
          img: "images/chantier5-1.jpg"
        },
        {
          titre: "Élévation de colonne métallique principale",
          desc: "Levage vertical d'un poteau lourd en profilé acier avec contrôle rigoureux de l'aplomb et maintien provisoire par haubans.",
          img: "images/chantier5-2.jpg"
        },
        {
          titre: "Sécurisation des accès & tours d'échafaudage",
          desc: "Mise en place de tours d'accès et plateformes sécurisées pour les monteurs qualifiés lors des assemblages en tête de poteaux.",
          img: "images/chantier5-3.jpg"
        },
        {
          titre: "Manutention coordonnée par grue mobile télescopique",
          desc: "Déploiement de la flèche de grue mobile pour acheminement aérien des composants d'ossature vers la zone de pose.",
          img: "images/chantier5-4.jpg"
        },
        {
          titre: "Levage aérien d'arbalétrier grande portée",
          desc: "Élingage quatre brins certifié et manœuvre de levage en hauteur pour accostage sur consoles de poteaux.",
          img: "images/chantier5-5.jpg"
        },
        {
          titre: "Boulonnage d'assemblage en tête de structure",
          desc: "Fixation haute résistance des éclisses et arbalétriers par opérateurs équipés de harnais anti-chute et EPI complets.",
          img: "images/chantier5-6.jpg"
        },
        {
          titre: "Pose de la poutre maîtresse à la grue mobile",
          desc: "Guidage au cordeau et verrouillage mécanique de la poutre faîtière reliant les portiques principaux de l'ossature.",
          img: "images/chantier5-7.jpg"
        },
        {
          titre: "Liaisons de contreventement & liernes de toiture",
          desc: "Installation des stabilités longitudinales en croix de Saint-André assurant l'indéformabilité globale sous vent violent.",
          img: "images/chantier5-8.jpg"
        },
        {
          titre: "Montage des pannes de toiture & ossature secondaire",
          desc: "Répartition et fixation des pannes d'acier galvanisé destinées à recevoir la future couverture métallique.",
          img: "images/chantier5-9.jpg"
        },
        {
          titre: "Vue d'ensemble de l'ossature métallique érigée",
          desc: "Structure métallique complète assemblée et alignée, prête pour réception de conformité géométrique et pose du bardage.",
          img: "images/chantier5-10.jpg"
        }
      ]
    }
  };

  // Liste globale aplatie pour la galerie complète
  const allProjects = [];
  Object.keys(chantiersData).forEach(key => {
    const ch = chantiersData[key];
    ch.items.forEach((item, index) => {
      allProjects.push({
        id: `${ch.id}-${index + 1}`,
        chantierId: ch.id,
        chantierNom: ch.nom,
        code: ch.code,
        categorieNom: ch.categorieNom,
        titre: item.titre,
        desc: item.desc,
        img: item.img,
        lieu: ch.lieu,
        indexInChantier: index
      });
    });
  });

  // =========================================================================
  // 2. MENU MOBILE RESPONSIVE SANS DÉBORDEMENT
  // =========================================================================
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta-mobile a');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      burgerBtn.classList.toggle('is-active', isOpen);
      burgerBtn.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('is-open')) {
          navMenu.classList.remove('is-open');
          burgerBtn.classList.remove('is-active');
          burgerBtn.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // =========================================================================
  // 3. ANIMATIONS D'APPARITION AU DÉFILEMENT (REVEAL)
  // =========================================================================
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Navigation active selon le défilement
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 110;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      if (matchingLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  }, { passive: true });

  // =========================================================================
  // 4. MINIATURES DES CARTES CHANTIERS HUB (SANS RÉPÉTER LA COUVERTURE)
  // =========================================================================
  function renderHubThumbnails() {
    ['chantier1', 'chantier2', 'chantier3', 'chantier4', 'chantier5'].forEach(cid => {
      const target = document.getElementById(`thumbs${cid.charAt(0).toUpperCase() + cid.slice(1)}`);
      if (!target) return;
      target.innerHTML = '';

      const chantier = chantiersData[cid];
      // Pour éviter de répéter l'image de couverture (index 0), on prend les photos suivantes
      const sliceStart = 1;
      const sliceEnd = cid === 'chantier4' ? 4 : 6;
      const previewItems = chantier.items.slice(sliceStart, sliceEnd);

      previewItems.forEach((it) => {
        const thumb = document.createElement('img');
        thumb.src = it.img;
        thumb.alt = it.titre;
        thumb.className = 'thumb-preview-img';
        thumb.title = it.titre;
        thumb.addEventListener('click', (e) => {
          e.stopPropagation();
          const match = allProjects.find(p => p.img === it.img);
          if (match) openLightbox(match);
        });
        target.appendChild(thumb);
      });
    });

    // Boutons de déclenchement rapide vers la galerie filtrée
    const triggerBtns = document.querySelectorAll('.filter-trigger-btn');
    triggerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterVal = btn.getAttribute('data-filter');
        const targetTab = document.querySelector(`.filter-tab[data-filter="${filterVal}"]`);
        if (targetTab) {
          targetTab.click();
        }
        const projetsSection = document.getElementById('projets');
        if (projetsSection) {
          projetsSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // =========================================================================
  // 5. BANDE DÉFILANTE CONTINUE (TICKER) & SÉLECTION DIVERSIFIÉE POUR LE DÉFILÉ
  // =========================================================================
  // Éléments soigneusement répartis sur les 5 chantiers sans doublon
  const sliderPicks = [
    { cid: 'chantier1', idx: 1 },  // CH-01: Assemblage au sol d'une ferme treillis 28m
    { cid: 'chantier2', idx: 1 },  // CH-02: Fermes métalliques grande portée sans appui
    { cid: 'chantier3', idx: 1 },  // CH-03: Assemblage étanche de cuve cylindrique 120 m³
    { cid: 'chantier4', idx: 0 },  // CH-04: Implantation & coulage de massifs d'ancrage
    { cid: 'chantier5', idx: 0 },  // CH-05: Implantation & calage des poteaux sur massifs béton
    { cid: 'chantier1', idx: 4 },  // CH-01: Pose des pannes de toiture en profilés Z
    { cid: 'chantier2', idx: 2 },  // CH-02: Façade bardage double peau avec isolation
    { cid: 'chantier3', idx: 2 },  // CH-03: Soudure orbitale TIG sur tuyauterie
    { cid: 'chantier4', idx: 1 },  // CH-04: Ferraillage haute adhérence & scellement de tiges
    { cid: 'chantier5', idx: 3 },  // CH-05: Manutention coordonnée par grue mobile télescopique
    { cid: 'chantier1', idx: 7 },  // CH-01: Soudage de continuité sur platine d'about
    { cid: 'chantier2', idx: 3 },  // CH-02: Portique d'entrée pour pont roulant 10 tonnes
    { cid: 'chantier3', idx: 3 },  // CH-03: Trémie pyramidale de dosage
    { cid: 'chantier4', idx: 2 },  // CH-04: Dallage industriel armé & longrines de répartition
    { cid: 'chantier5', idx: 4 },  // CH-05: Levage aérien d'arbalétrier grande portée
    { cid: 'chantier1', idx: 8 },  // CH-01: Couverture de toiture & pose des faîtières
    { cid: 'chantier2', idx: 4 },  // CH-02: Structure autoportante avec chéneaux
    { cid: 'chantier5', idx: 9 }   // CH-05: Vue d'ensemble de l'ossature métallique érigée
  ];

  const sliderList = sliderPicks.map((pick, i) => {
    const parent = chantiersData[pick.cid];
    const it = parent.items[pick.idx] || parent.items[0];
    return {
      id: `${parent.id}-${pick.idx + 1}`,
      chantierId: parent.id,
      chantierNom: parent.nom,
      code: parent.code,
      categorieNom: parent.categorieNom,
      titre: it.titre,
      desc: it.desc,
      img: it.img,
      lieu: parent.lieu,
      indexInChantier: pick.idx
    };
  });

  function renderTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    track.innerHTML = '';

    // Échantillon diversifié bouclé
    const loop = [...sliderList, ...sliderList];

    loop.forEach(item => {
      const el = document.createElement('div');
      el.className = 'ticker-item';
      el.innerHTML = `
        <img src="${item.img}" alt="${item.titre}" class="ticker-thumb">
        <div class="ticker-txt-wrap">
          <span class="ticker-title">${item.titre}</span>
          <span class="ticker-chantier"> • ${item.code}</span>
        </div>
      `;
      el.addEventListener('click', () => openLightbox(item));
      track.appendChild(el);
    });
  }

  // =========================================================================
  // 6. CARROUSEL HORIZONTAL FLUIDE (SLIDER)
  // =========================================================================
  const sliderTrack = document.getElementById('sliderTrack');
  const sliderViewport = document.getElementById('sliderViewport');
  const sliderPrev = document.getElementById('sliderPrev');
  const sliderNext = document.getElementById('sliderNext');
  const sliderCounter = document.getElementById('sliderCounter');
  const sliderIndicators = document.getElementById('sliderIndicators');

  let currentSlide = 0;
  let sliderTimer = null;
  const sliderDelay = 4200;

  function renderSlider() {
    if (!sliderTrack) return;
    sliderTrack.innerHTML = '';
    if (sliderIndicators) sliderIndicators.innerHTML = '';

    sliderList.forEach((item, idx) => {
      const slide = document.createElement('div');
      slide.className = 'slide-item';
      slide.setAttribute('data-id', item.id);
      slide.setAttribute('role', 'button');
      slide.setAttribute('tabindex', '0');
      slide.setAttribute('aria-label', `Voir : ${item.titre}`);

      slide.innerHTML = `
        <div class="slide-photo-box">
          <img src="${item.img}" alt="${item.titre} - ACM BTP" class="slide-photo-img">
          <span class="slide-tag">${item.categorieNom}</span>
        </div>
        <div class="slide-details">
          <h4 class="slide-heading">${item.titre}</h4>
          <span class="slide-sub">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${item.lieu}
          </span>
        </div>
      `;

      slide.addEventListener('click', () => openLightbox(item));
      slide.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });

      sliderTrack.appendChild(slide);

      if (sliderIndicators) {
        const dot = document.createElement('button');
        dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Aller à l'ouvrage ${idx + 1}`);
        dot.addEventListener('click', () => goToSlide(idx));
        sliderIndicators.appendChild(dot);
      }
    });

    updateSliderUI();
  }

  function goToSlide(index) {
    if (!sliderViewport || !sliderTrack) return;
    const slides = sliderTrack.querySelectorAll('.slide-item');
    if (slides.length === 0) return;

    if (index < 0) {
      currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    const targetSlide = slides[currentSlide];
    if (targetSlide) {
      const scrollPos = targetSlide.offsetLeft - sliderTrack.offsetLeft;
      sliderViewport.scrollTo({
        left: scrollPos,
        behavior: 'smooth'
      });
    }

    updateSliderUI();
  }

  function updateSliderUI() {
    if (sliderCounter) {
      sliderCounter.textContent = `Photo ${currentSlide + 1} / ${sliderList.length}`;
    }
    if (sliderIndicators) {
      const dots = sliderIndicators.querySelectorAll('.slider-dot');
      dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    sliderTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, sliderDelay);
  }

  function stopAutoPlay() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (sliderPrev) {
    sliderPrev.addEventListener('click', () => {
      stopAutoPlay();
      goToSlide(currentSlide - 1);
      startAutoPlay();
    });
  }

  if (sliderNext) {
    sliderNext.addEventListener('click', () => {
      stopAutoPlay();
      goToSlide(currentSlide + 1);
      startAutoPlay();
    });
  }

  if (sliderViewport) {
    sliderViewport.addEventListener('mouseenter', stopAutoPlay);
    sliderViewport.addEventListener('mouseleave', startAutoPlay);
    sliderViewport.addEventListener('touchstart', stopAutoPlay, { passive: true });
    sliderViewport.addEventListener('touchend', startAutoPlay);

    sliderViewport.addEventListener('scroll', () => {
      const scrollLeft = sliderViewport.scrollLeft;
      const slides = sliderTrack.querySelectorAll('.slide-item');
      slides.forEach((sl, idx) => {
        const offset = sl.offsetLeft - sliderTrack.offsetLeft;
        if (Math.abs(scrollLeft - offset) < 160) {
          currentSlide = idx;
          updateSliderUI();
        }
      });
    }, { passive: true });
  }

  // =========================================================================
  // 7. GRILLE DES RÉALISATIONS AVEC FILTRAGE
  // =========================================================================
  const realisationsGrid = document.getElementById('realisationsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');

  function renderGallery(filter = 'all') {
    if (!realisationsGrid) return;
    realisationsGrid.innerHTML = '';

    const list = (filter === 'all')
      ? allProjects
      : allProjects.filter(p => p.chantierId === filter);

    list.forEach(item => {
      const card = document.createElement('article');
      card.className = 'projet-card reveal is-visible';
      card.setAttribute('data-id', item.id);
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Détails : ${item.titre}`);

      card.innerHTML = `
        <div class="projet-media">
          <img src="${item.img}" alt="${item.titre} - ACM BTP" class="projet-img" loading="lazy">
          <span class="projet-badge">${item.categorieNom}</span>
        </div>
        <div class="projet-content">
          <h3 class="projet-title">${item.titre}</h3>
          <div class="projet-meta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${item.lieu}</span>
          </div>
          <p class="projet-desc">${item.desc}</p>
          <div class="projet-footer">
            <span class="projet-link-txt">
              Consulter l'ouvrage
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(item));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });

      realisationsGrid.appendChild(card);
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const fVal = tab.getAttribute('data-filter');
      renderGallery(fVal);
    });
  });

  // =========================================================================
  // 8. MODALE LIGHTBOX ENRICHIE AVEC DEMANDE TECHNIQUE & WHATSAPP
  // =========================================================================
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxThumbsBar = document.getElementById('lightboxThumbsBar');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLocationText = document.getElementById('lightboxLocationText');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxPrefillBtn = document.getElementById('lightboxPrefillBtn');
  const lightboxWhatsappBtn = document.getElementById('lightboxWhatsappBtn');

  let activeItem = null;

  function openLightbox(item) {
    if (!lightboxModal) return;
    activeItem = item;

    if (lightboxCategory) lightboxCategory.textContent = `${item.code} • ${item.categorieNom}`;
    if (lightboxTitle) lightboxTitle.textContent = item.titre;
    if (lightboxLocationText) lightboxLocationText.textContent = item.lieu;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;

    if (lightboxImg) {
      lightboxImg.src = item.img;
      lightboxImg.alt = `${item.titre} - ACM BTP`;
    }

    // Bandeau des miniatures du chantier actuel
    if (lightboxThumbsBar && item.chantierId) {
      lightboxThumbsBar.innerHTML = '';
      const chantier = chantiersData[item.chantierId];
      if (chantier) {
        chantier.items.forEach((it) => {
          const btn = document.createElement('img');
          btn.src = it.img;
          btn.alt = it.titre;
          btn.className = `lightbox-thumb-btn ${it.img === item.img ? 'active' : ''}`;
          btn.title = it.titre;
          btn.addEventListener('click', () => {
            const match = allProjects.find(p => p.img === it.img);
            if (match) openLightbox(match);
          });
          lightboxThumbsBar.appendChild(btn);
        });
      }
    }

    // Bouton WhatsApp direct avec intitulé clair de l'ouvrage
    if (lightboxWhatsappBtn) {
      const msg = encodeURIComponent(`Bonjour ACM BTP,\nJe consulte sur votre site l'ouvrage : "${item.titre}" (Réf : ${item.code} - ${item.categorieNom} à Abidjan).\nPouvez-vous me transmettre des informations techniques et un devis pour un projet équivalent ?`);
      lightboxWhatsappBtn.href = `https://wa.me/2250504692287?text=${msg}`;
    }

    lightboxModal.removeAttribute('hidden');
    void lightboxModal.offsetWidth;
    lightboxModal.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-active');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxModal.setAttribute('hidden', '');
    }, 280);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('is-active')) {
      closeLightbox();
    }
  });

  // Action : Demande de devis pré-remplie depuis la Lightbox
  if (lightboxPrefillBtn) {
    lightboxPrefillBtn.addEventListener('click', () => {
      closeLightbox();
      const messageField = document.getElementById('message');
      const selectField = document.getElementById('expertiseSelect');
      const contactSection = document.getElementById('contact');

      if (activeItem && messageField) {
        messageField.value = `Bonjour ACM BTP,\nJe sollicite une étude technique et un chiffrage pour un ouvrage similaire à votre réalisation : "${activeItem.titre}" (Réf : ${activeItem.code} - ${activeItem.categorieNom}).\n\nDimensions approximatives et spécifications de mon projet :\n`;
      }

      if (activeItem && selectField) {
        Array.from(selectField.options).forEach(opt => {
          if (opt.value.toLowerCase().includes(activeItem.chantierId) ||
              opt.value.toLowerCase().includes(activeItem.categorieNom.toLowerCase())) {
            selectField.value = opt.value;
          }
        });
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nomField = document.getElementById('nom');
          if (nomField) nomField.focus();
        }, 550);
      }
    });
  }

  // =========================================================================
  // 9. PRÉ-REMPLISSAGE DEPUIS LA SECTION EXPERTISES
  // =========================================================================
  const prefillBtns = document.querySelectorAll('.prefill-btn');
  prefillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const exp = btn.getAttribute('data-expertise');
      const selectField = document.getElementById('expertiseSelect');
      const messageField = document.getElementById('message');

      if (selectField && exp) {
        selectField.value = exp;
      }
      if (messageField && !messageField.value) {
        messageField.value = `Bonjour ACM BTP,\nJe souhaite vous confier une étude pour un projet relevant du domaine : ${exp}.\n`;
      }
    });
  });

  // =========================================================================
  // 10. FORMULAIRE DE CONTACT TECHNIQUE & INTÉGRATION WHATSAPP
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  const btnSendWhatsapp = document.getElementById('btnSendWhatsapp');
  const formFeedback = document.getElementById('formFeedback');

  const fields = {
    nom: document.getElementById('nom'),
    telephone: document.getElementById('telephone'),
    email: document.getElementById('email'),
    expertise: document.getElementById('expertiseSelect'),
    localisation: document.getElementById('localisation'),
    message: document.getElementById('message')
  };

  function validateField(field) {
    if (!field) return true;
    const parentGroup = field.closest('.form-group');
    const isValid = field.value.trim() !== '';

    if (!isValid) {
      if (parentGroup) parentGroup.classList.add('has-error');
      return false;
    }

    if (field.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) {
        if (parentGroup) parentGroup.classList.add('has-error');
        return false;
      }
    }

    if (parentGroup) parentGroup.classList.remove('has-error');
    return true;
  }

  function validateAll() {
    let ok = true;
    if (!validateField(fields.nom)) ok = false;
    if (!validateField(fields.telephone)) ok = false;
    if (!validateField(fields.email)) ok = false;
    if (!validateField(fields.expertise)) ok = false;
    if (!validateField(fields.message)) ok = false;
    return ok;
  }

  Object.values(fields).forEach(f => {
    if (f) {
      f.addEventListener('input', () => {
        const parent = f.closest('.form-group');
        if (parent) parent.classList.remove('has-error');
      });
      f.addEventListener('change', () => {
        const parent = f.closest('.form-group');
        if (parent) parent.classList.remove('has-error');
      });
    }
  });

  function buildWhatsAppPayload() {
    const nom = fields.nom ? fields.nom.value.trim() : '';
    const tel = fields.telephone ? fields.telephone.value.trim() : '';
    const email = fields.email ? fields.email.value.trim() : '';
    const exp = fields.expertise ? fields.expertise.value.trim() : '';
    const loc = (fields.localisation && fields.localisation.value.trim()) || 'Non précisée';
    const msg = fields.message ? fields.message.value.trim() : '';

    return `*--- DEMANDE D'ÉTUDE TECHNIQUE & DEVIS ACM BTP ---*
*Client / Entreprise :* ${nom}
*Téléphone / WhatsApp :* ${tel}
*Courriel :* ${email}
*Domaine technique :* ${exp}
*Localisation :* ${loc}

*Spécifications & Cahier des charges :*
${msg}

_Message transmis depuis le site officiel ACM BTP (N'dotré, Abidjan)_.`;
  }

  if (btnSendWhatsapp) {
    btnSendWhatsapp.addEventListener('click', () => {
      if (!validateAll()) {
        showFeedback("Veuillez renseigner tous les champs obligatoires (marqués d'un *).", "error");
        return;
      }

      const text = buildWhatsAppPayload();
      const whatsappUrl = `https://wa.me/2250504692287?text=${encodeURIComponent(text)}`;

      showFeedback("Ouverture de WhatsApp en cours avec le détail de votre demande...", "success");
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!validateAll()) {
        showFeedback("Veuillez compléter les champs obligatoires en rouge.", "error");
        return;
      }

      const nom = fields.nom ? fields.nom.value.trim() : 'Client';
      const exp = fields.expertise ? fields.expertise.value.trim() : 'Devis';
      const bodyText = buildWhatsAppPayload();

      const subject = encodeURIComponent(`Consultation Technique ACM BTP - ${exp} - ${nom}`);
      const body = encodeURIComponent(bodyText);
      const mailtoUrl = `mailto:acmbtp0@gmail.com?subject=${subject}&body=${body}`;

      showFeedback("Votre messagerie s'ouvre pour l'envoi vers acmbtp0@gmail.com. Merci !", "success");
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);
    });
  }

  function showFeedback(text, type) {
    if (!formFeedback) return;
    formFeedback.textContent = text;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // =========================================================================
  // 11. INITIALISATION DU SITE
  // =========================================================================
  renderHubThumbnails();
  renderTicker();
  renderSlider();
  renderGallery('all');
  startAutoPlay();

  console.log("ACM BTP - Architecture front-end senior initialisée avec succès.");
});
