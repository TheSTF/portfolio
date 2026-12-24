# Bassirima Sanogo — Portfolio Ingénieur (Systèmes Embarqués & Instrumentation)

Portfolio bilingue (**FR / EN**) présentant mes **11 projets d'ingénierie**, mon socle technique et mon parcours à **Polytech Grenoble (Grenoble INP - UGA — filière IESE)**.

- **Site en ligne (FR)** : [https://thestf.github.io/portfolio/](https://thestf.github.io/portfolio/)
- **Live Site (EN)** : [https://thestf.github.io/portfolio/?lang=en](https://thestf.github.io/portfolio/?lang=en)

![Aperçu du portfolio](assets/og-preview.png)

## Domaines couverts

- **Systèmes Embarqués & CAO PCB** : C Bare-Metal & Assembleur ARM Cortex-M sur STM32 (`NUCLEO-F446RE` : `TIM2` PWM, `TIM7` IRQ, `ADC1 + DMA2` circulaire, `EXTI`), développement embarqué C/C++ multi-capteurs autonome (`STF700` : ADC 12 bits, bus I2C, écran LCD 16×2), CAO PCB 2 couches sous KiCad 10 (`0 ERC / 0 DRC`, Gerber/Excellon, BOM, GerbView).
- **Électronique Analogique, RF & Puissance** :
  - **RF / UHF 434 MHz (Ligne de Lecher)** : dimensionnement d'une ligne bifilaire ($l = 1{,}5\text{ m}$, $Z_c$ cible $450\ \Omega$), calibration **NanoVNA** (30–50 MHz et 434 MHz, extraction $\dot{L} = 2{,}05\times 10^{-7}\text{ H/m}$ à 6,4 % et $\dot{C} = 4{,}31\times 10^{-11}\text{ F/m}$ à 14,8 %), émetteur **TX-SAW 433** soudé sur PCB avec adaptation par transformateur RF **WBC9-1L** (1:9, $Z_c^{\text{ligne}} \approx 390\ \Omega$), vérification spectrale **RTL-SDR R820T2**, simulation **LTspice (`TLine`)** et détecteur d'enveloppe UHF à diode Schottky ($\tau = 22\ \mu\text{s}$).
  - **Analogique & Instrumentation** : conditionnement multi-capteurs (double AOP `LM358` : préampli $G = 101$ & suiveur, micro électret, LDR, `LM335`), étages MOSFET `BS170/BS250` (source commune découplée à $f_2 = 5\text{ kHz}$, drain commun, push-pull corrigé par diodes `1N4148` et potentiomètres), montages AOP `LF356` (passe-bas actif $35\text{ dB}$ / $20\text{ kHz}$, dérivateur $0\text{ dB}$ à $10\text{ kHz}$, intégrateur, oscillateur carré/triangulaire à Trigger de Schmitt) et calculs différentiels d'incertitudes.
  - **Puissance** : hacheur DC-DC Boost en conduction continue (`IRF1104`, diode à recouvrement rapide `FR105`, $10\text{ mH}$, modélisation LTspice de la résistance équivalente d'entrée $R_e(D)$ pour $D \in [0{,}1 ; 0{,}9]$, mesure par shunt sur fil retour avec séparation de masse) et suivi MPPT photovoltaïque ($5\text{ W}$) par PWM.
- **Automatique & Traitement du Signal** :
  - Filtrage numérique IIR Butterworth d'ordre 2 & analyse spectrale FFT sous GNU Octave (`+16,28 dB` de gain SNR, réjection `-21,70 dB` du parasite 50 Hz).
  - **Asservissement MCC** : identification expérimentale du 1er ordre ($\tau \approx 0{,}18\text{ s}$, $f_c \approx 0{,}9\text{ Hz}$, zone morte $\pm 0{,}7\text{ V}$), asservissement de vitesse ($t_r \approx 85\text{ ms}$ à $K_p = 5$, rejet de perturbation par frein magnétique réduisant la chute de `940 mV` à `340 mV`) et de position (marge de phase `45°` / Butterworth sous MATLAB pour $K_p = 1{,}06$, limite d'instabilité à $K_p = 6$).
  - **Pendule inversé** (Bytronic, avance de phase sous MATLAB `rltool`) et **régulation thermique PID** (`PT326 Mk2`, Ziegler-Nichols, Nyquist).
  - **Automatisme industriel** : API Siemens `S7-1500` (`CPU 1516-3 PN/DP`, `TIA Portal`) en GRAFCET (`GRAPH`) et Ladder (`12 entrées / 11 sorties`, blocs `OB1/FB/DB`, temporisations `CMP>T` 1,75 s, actions `Set/Reset`, compteurs `CTUD`, parallélisation par divergence ET découplant tri et assemblage).
- **Simulation Scientifique, IA & Logiciel** : solveur modulaire en C de transport dans un Tokamak (CI GitHub Actions), agent autonome Double DQN from scratch sous PyTorch (`98,5 %` de succès déterministe, `pytest`), jeu de plateau C11 / SDL2 à rendu vectoriel procédural.

## Projets présentés sur le portfolio (11 réalisations)

| # | Projet | Domaine | Résultat / Métrique clé |
|---|--------|---------|-------------------------|
| 01 | Simulation numérique de transport dans un Tokamak | Simulation & C | Cœur modulaire C, tests unitaires & CI GitHub Actions |
| 02 | Agent autonome Deep RL (Double DQN) | IA & Python | Succès déterministe : `57 % → 98,5 %` (0 % collision pièges) |
| 03 | STF700 — Détecteur d'orage embarqué autonome | Embarqué & Capteurs | Préampli `LM358` ($G = 101$), ADC 12 bits STM32 & LCD I2C |
| 04 | Analyse spectrale (FFT) & filtrage numérique IIR | Signal (Octave) | Gain SNR `+16,28 dB` & réjection 50 Hz `-21,70 dB` |
| 05 | Conception PCB 2 couches — Oscillateur NE555 | CAO PCB (KiCad 10) | `0 erreur ERC & 0 erreur DRC` (carte 53,5 × 40 mm) |
| 06 | Jeu des Petits Chevaux (Ludo) graphique avec IA | Logiciel C11 / SDL2 | Rendu vectoriel 100 % procédural, IA heuristique & CI |
| 07 | **Bureau d'Études RF — Ligne de Lecher & Émetteur 434 MHz** | **RF / UHF** | **NanoVNA : $Z_c \approx 390\ \Omega$ (transfo 1:9), $\dot{L}$ à 6,4 %, RTL-SDR** |
| 08 | **Automatique avancée & Automatisme industriel** | **Automatique & API** | **MCC : chute `940 → 340 mV` ($t_r \approx 85\text{ ms}$) · Siemens `12 E / 11 S` (7 visuels labo)** |
| 09 | Boîte à musique embarquée (STM32 Bare-Metal) | Embarqué Bare-Metal | Sans HAL : `TIM2` PWM + `TIM7` IRQ + `DMA2` circulaire |
| 10 | **Convertisseur DC-DC Boost & suivi MPPT solaire** | **Puissance** | **Panneau PV 5 W · Boost CCM (`10 mH`, `IRF1104`) · Adaptation $R_e(D)$** |
| 11 | **Caractérisation de circuits analogiques MOSFET / AOP** | **Analogique** | **AOP `LF356` (`35 dB`, $f_c = 20\text{ kHz}$) · Push-pull `BS170/BS250` · Incertitudes** |

## Architecture technique du site

Site statique **zéro dépendance runtime** conçu pour un déploiement direct sur **GitHub Pages** :

```text
.
├── index.html            # Application autonome bilingue FR/EN (HTML5 sémantique, ARIA, JS Vanilla)
├── assets/
│   ├── tailwind.css      # Feuille de style Tailwind CSS compilée et minifiée pour la production
│   ├── og-preview.png    # Carte OpenGraph / LinkedIn (1200×630)
│   ├── CV_Bassirima_Sanogo_FR.pdf
│   ├── CV_Bassirima_Sanogo_EN.pdf
│   └── *.png / *.jpg / *.gif # Photos matérielles, tracés scientifiques et rendus 3D KiCad
├── tailwind.config.js    # Configuration du thème sombre (#0B0F17 / #111827 / #06B6D4)
├── tailwind.input.css    # Entrée source directives Tailwind (@tailwind base/components/utilities)
└── .nojekyll             # Désactive le traitement Jekyll sur GitHub Pages
```

### Identité visuelle Blueprint & Fonctionnalités clés
- **Esthétique Blueprint d'ingénierie claire** : papier technique pointillé (`#F6F8FC`), axes de construction croisés, accent bleu cobalt (`#2563EB`), typographie industrielle **`Barlow Condensed`** (titres & navigation), **`IBM Plex Sans`** et **`IBM Plex Mono`**.
- **Hero personnalisé avec portrait biseauté & schémas vectoriels** : photo portrait intégrée dans un cadre octogonal biseauté, entourée de dessins techniques SVG sur mesure (carte isométrique STM32/PCB, bobines de confinement Tokamak $\psi(R,Z)$, maillage 3D & onde RF 434 MHz, syntaxe registres C), accompagnée de 3 cartes d'accès rapide **Projets clés & académiques** et d'un ruban technologique.
- **Manifeste « Ma démarche d'ingénieur » (`§ 01`) & Cartographie interactive « De la physique au silicium » (`FIG. 00`)** : exploration interactive des 4 maillons couplés (*I. Plasmas & Modélisation* → *II. Analogique, RF & PCB* → *III. Silicium Bare-Metal STM32* → *IV. Automatique, DSP & RL*).
- **Bilingue FR / EN instantané** (`179` clés traduites) avec détection `?lang=en` / `?lang=fr`, préférence `localStorage` et bouton pilule **`TÉLÉCHARGER CV [PDF]`** synchronisé (`FR` ↔ `EN`).
- **Études de cas interactives & mini-galeries** accessibles au clavier (`Tab`, `←`/`→`, `Échap`, `inert` sur l'arrière-plan) et partageables par lien direct (`#projet=<id>`).
- **Canvas HTML5 interactif 60 fps** (surfaces de flux magnétiques) respectant `prefers-reduced-motion`.

## Aperçu local

```bash
python3 -m http.server 8000
# Ouvrir http://localhost:8000
```

## Contact

- **Email** : [bassirima.sanogo@etu.univ-grenoble-alpes.fr](mailto:bassirima.sanogo@etu.univ-grenoble-alpes.fr)
- **LinkedIn** : [linkedin.com/in/sanogo-bassirima-942b122b3](https://www.linkedin.com/in/sanogo-bassirima-942b122b3)
- **GitHub** : [github.com/thestf](https://github.com/thestf)
