# Polilibro Digital de Marketing · Escuela Superior de Turismo (EST - IPN)

Polilibro académico interactivo desarrollado para la **Unidad de Aprendizaje de Marketing** de la **Escuela Superior de Turismo (EST)** del **Instituto Politécnico Nacional (IPN)**.

---

## 📚 Estructura General del Polilibro

- **Inicio**: Portal introductorio, presentación institucional, justificación pedagógica y acceso directo a los módulos.
- **Catálogo de Unidades**: Navegación modular por las unidades temáticas de la asignatura.
- **Unidad 1: Encuadre empresarial**:
  - 1.1 Fundamentos de plan de marketing
  - 1.2 Notas de la OMT
  - 1.3 Empresa turística
  - 1.4 Análisis de la oferta y la demanda
  - 1.5 El enfoque industrial del turismo
  - Actividades de aprendizaje por tema (10 reactivos formativos por tema).
  - Actividad final integradora: Diagnóstico Estratégico de Marketing Turístico y Clúster Regional (laboratorio interactivo y 5 retos de decisión gerencial).
  - Acervo y referencias bibliográficas del programa oficial.
- **Unidad 2: Identificación del perfil del consumidor y desarrollo de la mezcla de mercadotecnia**:
  - 2.1 Segmento de mercado meta y perfil del consumidor
  - 2.2 Elementos de la mezcla de mercadotecnia (producto, precio, branding y comunicación)
  - 2.3 Pronósticos de ventas para el primer año de operación
  - 2.4 Canales de distribución directos e indirectos y comercio electrónico
  - Actividades de aprendizaje por tema (5 reactivos formativos por tema basados en el caso didáctico Rutas del Centro).
  - Actividad final integradora: Fijación de Precios, Mezcla de Marketing y Punto de Equilibrio (caso Rutas del Centro y 4 retos de decisión).
  - Referencias APA vinculadas a cada tema.
- **Unidad 3: Elaboración e implementación de estrategias**:
  - 3.1 Análisis del entorno (interno y externo)
  - 3.2 Matriz de Evaluación de Factores Externos (MEFE) y de Factores Internos (MEFI)
  - 3.3 Matriz de Fortalezas, Oportunidades, Debilidades y Amenazas (FODA)
  - 3.4 Matriz BCG (Boston Consulting Group)
  - 3.5 Matriz de Ansoff
  - 3.6 Matriz del perfil competitivo (MPC)
  - Actividades de aprendizaje por tema (5 reactivos formativos por tema).
  - Actividad final integradora: Matrices Estratégicas y Competitividad (laboratorio de diagnóstico matricial y 4 retos de decisión estratégica).
- **Unidad 4: Selección de estrategias y aplicación de tácticas del plan**:
  - 4.1 Investigación de mercados
  - 4.2 Formulación e implementación de estrategias del Plan de Marketing
  - 4.3 Aplicación de tácticas para cada estrategia del Plan de Marketing
  - 4.4 Comunicación integral del marketing
  - 4.5 Plan de medios (4.5.1 Formulación y 4.5.2 Evaluación)
  - Actividades de aprendizaje por tema (10 reactivos formativos por tema con retroalimentación inmediata).
  - Actividad final integradora: Tácticas de Marketing, CIM y Plan de Medios (caso oficial Hotel Boutique de 20 habitaciones, $10,000 MXN de presupuesto en 5 canales y 4 retos de decisión).
  - Apartado centralizado de Referencias Bibliográficas con anclajes directos desde las citas en texto.
- **Unidad 5: Presupuesto, ruta crítica, evaluación y control del plan de marketing**:
  - 5.1 Presupuesto: métodos de asignación y aplicación
  - 5.2 Ruta crítica: método CPM, dependencias, cálculo de tiempos y holguras
  - 5.3 Medidas y mecanismos de evaluación y control del plan de marketing
  - 5.4 Reporte ejecutivo: estructura gerencial y toma de decisiones
  - Actividades de aprendizaje por tema (10 reactivos formativos por tema alineados al contenido).
  - Actividad final integradora: Presupuesto, Ruta Crítica (CPM) y Tablero de Control (caso oficial Campaña Ecoturística $37,400 MXN, ruta crítica CPM de 14 días y 4 retos de decisión).
  - **Proyecto integrador: Plan de marketing** (`unidades/unidad-05/proyecto-integrador/`):
    - Secciones independientes para **Instrucciones del proyecto integrador**, **Ejemplo: Burbuja de Sidra** (fases modulares en JSON con desarrollo completo de **Fase IV: Plan táctico, presupuesto y evaluación**, **Conclusiones** y **Bibliografía**, además de acceso directo a la **Fase III** desde la Unidad III) y **Rúbrica de evaluación**.
  - Apartado centralizado de Referencias Bibliográficas con anclajes directos desde las citas en texto.

---

## 🎯 Revisión Integral de Actividades y Unificación Visual

Se ejecutó una auditoría exhaustiva en las **24 actividades individuales de temas y las 5 actividades finales integradoras** de las cinco unidades del Polilibro:

1. **Alineación y Coherencia Académica (100% de reactivos fundamentados)**:
   - Se auditaron los 190 reactivos individuales de los temas 1.1 al 5.4, corrigiendo y sustituyendo las preguntas que hacían referencia a ejercicios o textos retirados (ejercicios de Unidad 1), garantizando que cada pregunta y respuesta correcta se deduzca directamente del contenido expuesto en la página respectiva.
   - En las actividades finales de las cinco unidades, los 21 retos de decisión estratégica evalúan de forma equilibrada los conocimientos nodales de cada tema.
2. **Unificación del Diseño Visual y Responsividad**:
   - Se homologaron las actividades finales de las unidades 4 y 5 con la plantilla de diseño de las unidades 1, 2 y 3: estructura de encabezado unificada con badges de estado, barra superior de progreso de lectura (`reading-progress`), botón flotante para volver arriba (`scroll-to-top`), contenedor `evaluation-shell` estandarizado, rejilla responsiva `activity-grid`, y pie institucional uniforme.
   - Se garantizó la legibilidad y accesibilidad táctil de botones y opciones en dispositivos móviles, tabletas y ordenadores de escritorio.
3. **Denominación Uniforme: «Actividad final»**:
   - Se sustituyó la denominación visible «Simulador» por **«Actividad final»** en todos los encabezados, títulos de página, botones, tarjetas del catálogo, modales de navegación y metadatos JSON del proyecto, preservando íntegramente las capacidades de interacción y cálculo de los casos prácticos.
4. **Validación Funcional**:
   - Comprobación técnica de todos los bancos de reactivos (opción múltiple, verdadero/falso, completar oración, ordenar fragmentos) con el motor `actividad-plantilla.js`, confirmando carga limpia, opciones completas, asignación de respuestas correctas, retroalimentaciones explicativas y cálculo de resultados.
5. **Actualización de Inicio, Introducciones, Multimedia, Navegación y Footer Unificado**:
   - **Página de inicio y bienvenida**: Texto de bienvenida y modales de introducción/metodología homologados fielmente con el documento oficial `Bienvenida.odt` (propósito, intención educativa, unidad de competencia, orientación didáctica, modalidades individual/colaborativa y canales de comunicación).
   - **Introducciones de Unidades**: Actualización de las introducciones de las Unidades 1, 2 y 3 en sus fuentes de datos JSON con el texto literal de los documentos oficiales validados.
   - **Restauración de referencias multimedia**: Reincorporación y reubicación de fuentes, notas de elaboración propia y créditos al pie de figuras, imágenes, tablas y videos temáticos, tanto en la vista regular como en la ventana de ampliación.
   - **Rediseño del visor interactivo de imágenes**: Interfaz modal moderna (`.t-viewer`) con fondo de cristal esmerilado, lienzo oscuro de alta definición, controles de zoom flotantes (acercar, alejar, restablecer), navegación táctil y por teclado, y panel lateral con ficha de referencia bibliográfica.
   - **Corrección de visibilidad de videos**: Eliminación del desvanecimiento automático por scroll en las secciones introductorias de las unidades, manteniendo los reproductores de video 100% visibles, estables y nítidos en todo momento.
   - **Botón flotante "Volver arriba" (Scroll to top)**: Despliegue global centralizado mediante `componentes.js` y `comun.css`, con activación automática a partir de 300px de scroll, icono accesible, diseño adaptativo y desplazamiento suave respetando `prefers-reduced-motion`.
   - **Footer institucional uniforme**: Estandarización del pie de página con licencia Creative Commons CC BY-NC-ND 4.0 y créditos de autoría en las 65 páginas de la plataforma.

---

## 🎨 Identidad Visual y Tecnologías

- **Paleta de Color**: Verde botella institucional (`#062319`) y blanco, acorde a la identidad gráfica de la Escuela Superior de Turismo.
- **Arquitectura Web**: HTML5 semántico, CSS3 con variables nativas, JavaScript modular, librerías interactivas (jsPDF, FontAwesome).
- **Responsive**: Diseño adaptativo optimizado para dispositivos móviles, tabletas y ordenadores de escritorio.

---

## 🏛️ Créditos Institucionales
- **Institución**: Instituto Politécnico Nacional (IPN)
- **Unidad Académica**: Escuela Superior de Turismo (EST)
- **Materia**: Marketing
