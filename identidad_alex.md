# Identidad Personal & Dirección de Arte — Alex Gaibor Játiva

Documento vivo de referencia para `alexgaibor.es` y futuros proyectos digitales, visuales y de producto de Alex Gaibor.

---

## 1. Posicionamiento Real (Hilo Conductor)

Perfil híbrido que une tres mundos:
1. **IA Generativa, Cloud & Operaciones:** adopción real de GenAI y sistemas multi-agente en equipos multidisciplinares e internacionales, operativa en GCP (Vertex AI, BigQuery, Cloud Storage, cuentas de servicio) y validación técnica / APIs (Konecta).
2. **Sistemas → Producto:** años construyendo sistemas operativos en Excel / Google Sheets interconectados y WFM/Power BI que hoy evolucionan a aplicaciones funcionales con IA (Antigravity).
3. **Dirección Visual, Web & Eventos 360°:** diseño de webs reales (comunidad, e-commerce, funnels, arte), contenido gráfico, vídeo y puesta en escena completa (digital + física).

---

## 2. Personalidad Traducida a Diseño (sin clichés)

* **Mentalidad RTS / Táctica:** claridad bajo presión, lectura instantánea, cero ruido cosmético, microinteracciones rápidas y secas (`150–200ms`). Visión de mapa + ejecución en el terreno.
* **Músico (guitarra española, bajo, eléctrica):** calidez orgánica y mate (nunca neón sintético), ritmo visual con pausas claras (espacio en blanco) y estructura sólida que sostiene el conjunto sin estorbar.
* **Estilo de comunicación:** **pocas palabras**, frases cortas y directas, primera persona cuando aporta claridad, cero relleno de consultora y cero muletillas de IA.

---

## 3. Sistema Visual — "Papel + Cobre" (Opción 2)

### Paleta de Color

| Token | Modo Oscuro (Carbón Mate — por defecto) | Modo Claro (Papel) | Uso |
| :--- | :--- | :--- | :--- |
| `--bg` | `#141311` | `#F7F4EE` | Lienzo principal |
| `--surface` | `#1C1A17` | `#EFEAE0` | Superficies secundarias / botones alt |
| `--card` | `#191714` | `#FBF9F5` | Tarjetas principales |
| `--border` | `rgba(244, 238, 228, 0.11)` | `rgba(28, 25, 23, 0.12)` | Filetes capilares (`1px`) |
| `--ink` | `#F2ECE4` | `#1C1917` | Tinta principal |
| `--muted` | `#A39A8E` | `#5E574F` | Texto secundario / metadatos |
| `--copper-1` | `#E29572` | `#C86D4B` | Acento cobre principal |
| `--copper-2` | `#B85A3E` | `#8F3E28` | Cobre profundo (extremo degradado) |
| `--gold` | `#D6AF72` | `#C49A5C` | Oro viejo (punto medio metálico) |

### Reglas de Degradados y Destaque (Camino Intermedio)
* **SÍ:** degradado tonal metálico (`cobre → oro viejo → terracota profunda`) dosificado en puntos concretos de foco: botón primario (cobre bruñido), filo/borde de tarjetas destacadas y una luz rasante cálida muy sutil en el hero (`10–15%` opacidad).
* **NO:** degradados índigo/violeta/teal, partículas `<canvas>`, orbes `blur(110px)` flotantes, objetos parallax decorativos, glassmorphism pesado ni estrellas de 4 puntas de IA.

### Tipografía (0% Serif — Legibilidad Primero)
* **Familia:** `'Montserrat'`, `'Avenir Next'`, sans-serif (nunca serif).
* **Versatilidad de pesos:** del `300` al `800` según jerarquía, priorizando siempre **legibilidad real** (cuerpo en `400`, subtítulos legibles en `400–500`, titulares rotundos en `700–800`).
* **Acento tipográfico:** uso de **itálica** (`font-style: italic`) en la misma sans-serif para destacar palabras clave, matices o énfasis editorial (en lugar de recurrir a serif).

---

## 4. Criterios de Calidad y Copy

* **Pocas palabras:** eliminar párrafos largos y adjetivos vacíos (*"de forma orgánica"*, *"mitigando la resistencia al cambio"*, *"toma de decisiones estratégicas"*).
* **Hechos concretos:** mostrar tanto el bloque corporativo (GenAI / GCP / Operaciones) como proyectos personales reales (webs construidas y sistemas llevados a apps).
* **Higiene técnica:** arquitectura modular en `src/`, compilado a `alexgaibor.es/index.html`, sin `src=""` vacíos, `aria-expanded` y `aria-label` completos en ES y EN, y respeto estricto a `prefers-reduced-motion`.
