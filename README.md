# A&A Business Consulting — Sitio web (demo)

Demo navegable del rediseño del sitio web de **A&A Business Consulting SAPI de CV**, pensado para producción final sobre WordPress + Elementor Pro.

> Inteligencia financiera de negocio · SOLVER CPM + Copilot AI · FP&A · Consolidación · Forecasting

## Ver el sitio

Abrí `site/index.html` en cualquier navegador moderno o, mejor, publicalo con **GitHub Pages**:

1. Settings → Pages
2. Source: `Deploy from a branch`
3. Branch: `main` · Folder: `/site`
4. Save → URL queda en `https://<usuario>.github.io/<repo>/`

## Estructura

```
.
├── site/                                       # Sitio web (demo navegable)
│   ├── index.html                              # Home (slider + AI Copilot card)
│   ├── nosotros.html                           # Nosotros + story timeline
│   ├── servicios.html                          # Hub de servicios
│   ├── solver-cpm.html                         # SOLVER CPM + Copilot AI
│   ├── consultoria-financiera.html
│   ├── auditorias.html
│   ├── gestion-humana.html
│   ├── faq.html
│   ├── contacto.html
│   └── assets/
│       ├── css/styles.css                      # Estilos globales (Montserrat + paleta corporativa)
│       ├── js/main.js                          # Parallax, scroll reveal, slider
│       └── img/                                # Logos azul / blanco
├── AA_Rediseno_Web_Arquitectura_y_Copy.docx    # Documento de arquitectura y copy editorial
├── AA_Handoff_Elementor.docx                   # Handoff técnico para implementador
├── AA_Sitio_Demo.zip                           # Mismo /site empaquetado
└── README.md
```

## Stack del demo

- HTML5 semántico
- CSS3 con variables, gradientes, animaciones keyframe, dot grid pattern
- JavaScript vanilla (IntersectionObserver para scroll reveal, requestAnimationFrame para parallax)
- Swiper 11 (CDN) para el hero slider del Home
- Montserrat desde Google Fonts (pesos 400, 500, 600, 700)
- Iconografía outline SVG inline (cero emojis, cero dependencias de librerías de íconos)
- 4 animaciones SVG estilo Lottie (dataflow, pipeline, AI brain, paper plane)

## Identidad de marca

| Token | Hex | Uso |
|---|---|---|
| Navy | `#003A65` | Títulos, footer, secciones oscuras |
| Blue (primary) | `#176FB7` | Botones primarios, links, iconos |
| Blue 2 | `#376EB5` | Acentos, gradientes |
| Sky | `#74B1EA` | Eyebrows on dark, decoraciones |
| Sky soft | `#E8F1F9` | Fondos suaves, badges |
| Ink | `#0F1B2A` | Texto cuerpo |

Tipografía: **Montserrat** (Bold 700 para H1–H2, SemiBold 600 para H3–H4 y botones, Medium 500 para H5 y leads, Regular 400 para cuerpo).

## Páginas

| URL | Descripción |
|---|---|
| `/` | Hero slider (3 slides) + carrusel infinito de clientes + el problema + la solución + metodología + servicios + trust grid + CTA |
| `/nosotros` | Historia en formato story timeline (zigzag), misión/visión/valores, liderazgo |
| `/servicios` | Hub de servicios + metodología en 5 pasos + prueba de concepto |
| `/solver-cpm` | Plataforma + Copilot AI + 6 módulos + seguridad e integraciones + modelo comercial |
| `/consultoria-financiera`, `/auditorias`, `/gestion-humana` | Subpáginas de servicio |
| `/faq` | Acordeón con preguntas frecuentes en 3 grupos |
| `/contacto` | Formulario + canales + agenda de demo |

## Migración a WordPress + Elementor Pro

Ver `AA_Handoff_Elementor.docx` para la guía completa de migración (≈30 páginas con mapeo widget por widget, snippets HTML/CSS para Custom HTML widgets y checklist de QA).

## Próximos pasos

- [ ] Reemplazar wordmarks SVG del carrusel por logos PNG oficiales licenciados
- [ ] Producir fotografías profesionales del equipo y oficina
- [ ] Grabar 3–5 testimonios cortos en video
- [ ] Comprar dominio + correo `@aabc.mx` + número WhatsApp dedicado
- [ ] Implementación final en WordPress siguiendo el handoff

---

© 2026 A&A Business Consulting SAPI de CV. Todos los derechos reservados.
