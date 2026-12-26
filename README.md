# Bassirima Sanogo — Portfolio (Informatique et Électronique des Systèmes Embarqués)

Portfolio bilingue (**FR / EN**) présentant mes projets personnels, mes projets d'équipe et mes travaux pratiques à **Polytech Grenoble (Grenoble INP - UGA — filière IESE3)**, après deux ans de **CPGE MPSI / MP**.

- **Site en ligne (FR)** : [https://thestf.github.io/portfolio/](https://thestf.github.io/portfolio/)
- **Live Site (EN)** : [https://thestf.github.io/portfolio/?lang=en](https://thestf.github.io/portfolio/?lang=en)

**Disponibilité 2027** : recherche un **stage ingénieur de 3 mois** (mai / juin 2027) et une **alternance** (septembre 2027).

---

## Contenu du portfolio

Le site est organisé en 5 chapitres continus (dans l'ordre exact de la barre de navigation) :

1. **`01 · Formation` (*Parcours & Expériences*)** : formation (Polytech Grenoble IESE, CPGE MPSI/MP, TIPE sur la fusion nucléaire contrôlée), expériences et engagements.
2. **`02 · Projets` (*Projets & travaux pratiques*)** : 11 réalisations filtrables par domaine, avec indication explicite du cadre (*projet personnel*, *équipe / binôme* ou *TP / bureau d'études*), photos de montages, relevés d'oscilloscope, études de cas et liens vers les dépôts publics.
3. **`03 · Démarche` (*Ma façon de travailler*)** : lien entre modélisation physique (prépa MPSI/MP), programmation bas niveau par registres sur STM32 et intérêt pour l'instrumentation scientifique / la fusion nucléaire, accompagné d'une vue interactive reliant les réalisations en 4 étapes (*1. Physique & Modèles* → *2. Électronique & PCB* → *3. STM32 Bare-Metal* → *4. Contrôle, Signal & RL*).
4. **`04 · Compétences`** : synthèse directe des outils, langages, microcontrôleurs et appareils de mesure pratiqués.
5. **`05 · Contact`** : coordonnées universitaires, téléchargement du CV PDF (`FR` / `EN`), GitHub et LinkedIn.

---

## Réalisations présentées (11 projets & TP)

| # | Réalisation | Cadre | Domaine | Résultat / Repère technique |
| :---: | :--- | :--- | :--- | :--- |
| `01` | [Simulation numérique de transport dans un Tokamak](https://github.com/thestf/transport-dans-un-tokamak) | Projet perso · En cours | Simulation C & Python | Solveur modulaire en C, CLI, tests unitaires & CI GitHub Actions |
| `02` | [Agent de navigation autonome en Deep RL (Double DQN)](https://github.com/thestf/pytorch-double-dqn-arena) | Projet perso | Python & PyTorch | Succès déterministe `57 % → 98,5 %` (`0 %` collision pièges), 8 tests `pytest` |
| `03` | Détecteur d'orage embarqué autonome (STM32) | Projet binôme · Polytech | Embarqué & Analogique | Préampli `LM358` ($G = 101$), ADC 12 bits `STM32F446RE`, LCD I2C & $c(T)$ |
| `04` | [Analyse FFT et filtrage numérique d'un signal capteur](https://github.com/thestf/octave-signal-filter-analyzer) | Projet perso | Signal (GNU Octave) | Filtre IIR Butterworth (Tustin) : gain SNR `+16,28 dB`, 50 Hz à `-21,70 dB` |
| `05` | [Routage PCB 2 couches — Oscillateur NE555](https://github.com/thestf/ne-555-led-blinder) | Projet perso | CAO PCB (KiCad 10) | Carte `53,5 × 40 mm`, plan de masse, `0 ERC / 0 DRC`, Gerber/Excellon & BOM |
| `06` | [Jeu des Petits Chevaux (Ludo) en C11 & SDL2](https://github.com/thestf/petits-chevaux-sdl2) | Projet d'équipe (3) · Polytech | Logiciel C11 / SDL2 | Rendu vectoriel procédural, cases immunisées, dé aléatoire, IA heuristique & CI |
| `07` | Ligne bifilaire de Lecher & Émetteur RF 434 MHz | Bureau d'études (binôme) | Électronique RF | Calibration NanoVNA ($Z_c \approx 390\ \Omega$, transfo 1:9, $L'$ à 6,4 %) & spectre RTL-SDR |
| `08` | Asservissement moteur CC, PID & API Siemens S7-1500 | Série de TP (binôme) · Polytech | Automatique & API | MCC ($t_r \approx 85\text{ ms}$, chute `940 → 340 mV`, marge `45°`) & S7-1500 (`12 E / 11 S`) |
| `09` | Boîte à musique embarquée (STM32 Bare-Metal) | APP équipe (3) · Polytech | Embarqué Bare-Metal | Registres directs (sans HAL) : `TIM2` PWM + `TIM7` IRQ 1 ms + `ADC1 / DMA2` circulaire |
| `10` | Hacheur DC-DC Boost & suivi MPPT solaire | TP Électronique de puissance | Puissance | Panneau PV `5 W`, Boost CCM (`10 mH`, `IRF1104`, `FR105`), adaptation $R_e(D)$ par PWM |
| `11` | Montages analogiques MOSFET & AOP LF356 | TP Électronique analogique | Analogique | Étages `BS170/BS250` (push-pull corrigé), filtre `LF356` (`35 dB`, $f_c = 20\text{ kHz}$) & incertitudes |

---

## Socle technique résumé

- **Systèmes Embarqués** : `STM32 (NUCLEO-F446RE)`, `C Bare-Metal (registres)`, `Assembleur ARM Cortex-M`, `Timers, PWM & Interruptions`, `ADC & DMA circulaire`, `I2C & UART`, `Arduino Uno`.
- **Électronique & CAO PCB** : `KiCad 10 (PCB 2 couches)`, `AOP (LM358, LF356)`, `MOSFET & Push-Pull`, `Hacheur Boost & MPPT`, `Mesures RF 434 MHz (NanoVNA, RTL-SDR)`, `LTspice`, `Oscilloscope & Soudure`.
- **Automatique & API** : `Asservissement vitesse & position`, `Correcteurs PID & Avance de phase`, `Identification & Bode`, `Siemens S7-1500`, `TIA Portal (GRAFCET / Ladder)`.
- **Logiciel, Simulation & Outils** : `C (C99/C11, SDL2, Makefile)`, `Python (NumPy, Matplotlib, Pytest)`, `PyTorch (DQN / Double DQN)`, `MATLAB / GNU Octave (FFT, IIR)`, `Linux (Ubuntu, WSL)`, `Git & GitHub Actions`, `STM32CubeIDE`, `LaTeX`.

---

## Structure technique du dépôt

Site statique autonome (**HTML5 / CSS / JS Vanilla**, zéro dépendance runtime) hébergé sur **GitHub Pages** :

```text
.
├── index.html                    # Page complète bilingue FR/EN (thème Blueprint clair, modale & filtres)
├── assets/
│   ├── bassirima_portrait.jpg    # Photo portrait intégrée dans le Hero
│   ├── CV_Bassirima_Sanogo_FR.pdf
│   ├── CV_Bassirima_Sanogo_EN.pdf
│   ├── tailwind.css              # Base utilitaire CSS compilée et minifiée
│   ├── og-preview.png            # Aperçu OpenGraph / LinkedIn (1200×630)
│   └── *.png / *.jpg / *.gif     # Photos de maquettes, relevés d'oscilloscope, courbes & rendus KiCad
├── tailwind.config.js            # Configuration source Tailwind
├── tailwind.input.css            # Directives d'entrée Tailwind
└── .nojekyll                     # Servi directement par GitHub Pages sans traitement Jekyll
```

### Aperçu en local

```bash
python3 -m http.server 8000
# Ouvrir http://localhost:8000
```

---

## Contact

- **Email** : [bassirima.sanogo@etu.univ-grenoble-alpes.fr](mailto:bassirima.sanogo@etu.univ-grenoble-alpes.fr)
- **LinkedIn** : [linkedin.com/in/sanogo-bassirima-942b122b3](https://www.linkedin.com/in/sanogo-bassirima-942b122b3)
- **GitHub** : [github.com/thestf](https://github.com/thestf)
