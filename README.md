# Bassirima Sanogo — Portfolio Ingénieur (Systèmes Embarqués & Instrumentation)

Portfolio bilingue (**FR / EN**) présentant mes projets d'ingénierie, mon socle technique et mon parcours à **Polytech Grenoble (Grenoble INP - UGA — filière IESE)**.

- **Site en ligne (FR)** : [https://thestf.github.io/portfolio/](https://thestf.github.io/portfolio/)
- **Live Site (EN)** : [https://thestf.github.io/portfolio/?lang=en](https://thestf.github.io/portfolio/?lang=en)

![Aperçu du portfolio](assets/og-preview.png)

## Domaines couverts

- **Systèmes Embarqués & CAO PCB** : C Bare-Metal & Assembleur ARM Cortex-M sur STM32 (`NUCLEO-F446RE`), développement embarqué C/C++ multi-capteurs sous Arduino IDE (ADC 12 bits, bus I2C), CAO PCB 2 couches sous KiCad 10 (`0 ERC / 0 DRC`, Gerber/Excellon, BOM).
- **Électronique Analogique & Puissance** : conditionnement multi-capteurs (double AOP `LM358` : préampli $G = 101$ & suiveur, micro électret, LDR, `LM335`), amplificateurs MOSFET (`BS170/BS250` push-pull), hacheur DC-DC Boost & suivi MPPT photovoltaïque, simulation LTspice.
- **Automatique & Traitement du Signal** : filtrage numérique IIR Butterworth & analyse spectrale FFT sous GNU Octave (`+16,28 dB` SNR), régulation PID, pendule inversé, API Siemens `S7-1500` (`TIA Portal`, GRAFCET/Ladder).
- **Simulation Scientifique, IA & Logiciel** : solveur modulaire en C de transport dans un Tokamak (CI GitHub Actions), agent autonome Double DQN from scratch sous PyTorch (`98,5 %` de succès déterministe, `pytest`), jeu de plateau C11 / SDL2 à rendu vectoriel procédural.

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

### Fonctionnalités clés
- **Bilingue FR / EN instantané** avec détection `?lang=en` / `?lang=fr`, préférence `localStorage` et bascule automatique du CV PDF (`FR` ↔ `EN`).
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
