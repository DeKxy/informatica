import { historySources } from './historyExtras';

const t = (es: string, en: string) => ({ es, en });
const item = (es: string, en: string, bodyEs: string, bodyEn: string) => ({
  title: t(es, en),
  body: t(bodyEs, bodyEn),
});

export const aboutSections = [
  { id: 'project', label: t('El proyecto', 'The project') },
  { id: 'challenge', label: t('El reto', 'The challenge') },
  { id: 'process', label: t('De la idea a la plataforma', 'From idea to platform') },
  { id: 'learning', label: t('Los dos módulos', 'The two modules') },
  { id: 'method', label: t('Aprendizaje y Práctica', 'Learn and Practice') },
  { id: 'design', label: t('Diseñar Tech Academy', 'Designing Tech Academy') },
  { id: 'stack', label: t('Tecnologías', 'Built with') },
  { id: 'architecture', label: t('Bajo la interfaz', 'Under the interface') },
  { id: 'accessibility', label: t('Accesibilidad y adaptación', 'Accessibility and adaptation') },
  { id: 'tradeoffs', label: t('Retos de desarrollo', 'Development challenges') },
  { id: 'research', label: t('IA y fuentes', 'AI and sources') },
  { id: 'scope', label: t('Límites y próximos pasos', 'Limits and future work') },
] as const;

export const objectives = [
  item('Comprender', 'Understand', 'Explicar conceptos complejos con contexto y ejemplos.', 'Explain complex concepts with context and examples.'),
  item('Explorar', 'Explore', 'Cambiar una variable y observar qué ocurre.', 'Change a variable and observe what happens.'),
  item('Practicar', 'Practice', 'Aplicar lo aprendido a casos, asociaciones y cronologías.', 'Apply what you learn to cases, matching tasks and timelines.'),
  item('Cuestionar', 'Question', 'Contrastar fuentes y examinar las consecuencias de una decisión.', 'Compare sources and examine the consequences of a decision.'),
];

export const phases = [
  item('Concepto', 'Concept', 'Acotar el proyecto a la comprensión crítica de la informática y sus efectos.', 'Focus the project on understanding computing and thinking critically about its effects.'),
  item('Navegación', 'Navigation', 'Separar la presentación, las rutas de aprendizaje y la práctica. Esta página añade la documentación del proyecto.', 'Separate the introduction, learning paths and practice. This page adds project documentation.'),
  item('Estructura didáctica', 'Learning structure', 'Organizar los temas en dos módulos con objetivos, actividades y referencias.', 'Organise topics into two modules with objectives, activities and references.'),
  item('Identidad visual', 'Visual identity', 'Unificar superficies Midnight Blue, jerarquía tipográfica y controles de alto contraste.', 'Unify Midnight Blue surfaces, typographic hierarchy and controls with strong contrast.'),
  item('Interacción', 'Interaction', 'Añadir cronologías, simulaciones, retos bilingües y seguimiento local de hitos.', 'Add timelines, simulations, bilingual challenges and local milestone tracking.'),
  item('Refinamiento', 'Refinement', 'Mejorar la lectura en cursos, facilitar el acceso a la práctica y reducir el movimiento de la portada.', 'Improve course reading, make practice easier to reach and reduce motion on the home page.'),
];

export const method = [
  item('Descubrir', 'Discover', 'Empezar con una pregunta, un caso o un hito histórico.', 'Start with a question, a case or a historical milestone.'),
  item('Comprender', 'Understand', 'Usar diagramas, comparaciones y explicaciones para construir un modelo mental.', 'Use diagrams, comparisons and explanations to build a mental model.'),
  item('Interactuar', 'Interact', 'Explorar una cronología, comparar modelos o alterar una ruta en un diagrama.', 'Explore a timeline, compare models or alter a route in a diagram.'),
  item('Practicar', 'Practice', 'Resolver casos y revisar las pistas y explicaciones que ofrece la actividad.', 'Solve cases and review the hints and explanations offered by the activity.'),
  item('Reflexionar', 'Reflect', 'Argumentar en un debate, revisar las fuentes y localizar el siguiente paso con el progreso.', 'Make a case in a debate, review the sources and use progress to find the next step.'),
];

export const stack = [
  { name: 'React', version: '19.3.1', role: t('Compone páginas, controles y actividades como piezas reutilizables.', 'Composes pages, controls and activities from reusable components.') },
  { name: 'TypeScript', version: '6.0.3', role: t('Tipa los datos bilingües, las actividades y el estado de cada interacción.', 'Types bilingual data, activities and interaction state.') },
  { name: 'Vite', version: '8.3.5', role: t('Sirve el proyecto en desarrollo y genera el sitio estático con una base configurable.', 'Serves the project during development and builds a static site with a configurable base path.') },
  { name: 'Tailwind CSS', version: '4.3.3', role: t('Aporta utilidades y variables de tema, junto a hojas CSS para cada área.', 'Provides utilities and theme variables alongside stylesheets for individual areas.') },
  { name: 'React Router', version: '8.5.1', role: t('Gestiona las rutas, sus parámetros y el marco de navegación compartido.', 'Handles routes, their parameters and the shared navigation shell.') },
  { name: 'CSS + SVG', version: 'Web', role: t('Construyen diagramas, iconos y la escena 3D de la portada.', 'Build diagrams, icons and the 3D scene on the home page.') },
];

export const accessibility = [
  item('Lectura y foco', 'Reading and focus', 'El marco común permite saltar al contenido. Los enlaces y botones nativos muestran un contorno al navegar con teclado.', 'The shared shell lets readers skip to content. Native links and buttons show an outline during keyboard navigation.'),
  item('Controles y respuestas', 'Controls and feedback', 'Práctica usa grupos con leyenda, controles nativos y botones para ordenar. Los mensajes de estado explican el resultado con texto.', 'Practice uses labelled groups, native controls and buttons for ordering. Status messages explain the result in text.'),
  item('Movimiento y diagramas', 'Motion and diagrams', 'La portada respeta la preferencia de movimiento reducido. Algunos diagramas incluyen un nombre accesible y texto explicativo junto a la actividad.', 'The home page respects reduced motion. Some diagrams provide an accessible name and explanatory text alongside the activity.'),
];

export const tradeoffs = [
  item('Guiar sin saturar', 'Guide without overload', 'Los recorridos separan objetivos, conceptos y actividades. Las pistas bajo demanda permiten explorar antes de consultar una ayuda.', 'Learning paths separate objectives, concepts and activities. On-demand hints let learners try a task before asking for help.'),
  item('Hacer visible un proceso', 'Make a process visible', 'Las cronologías y los modelos de redes permiten observar relaciones. Sus representaciones son simplificaciones didácticas.', 'Timelines and network models make relationships visible. They are simplified teaching models.'),
  item('Mantener la coherencia', 'Keep the experience consistent', 'Los cursos comparten navegación, acciones de lectura y estilos. Los retos mantienen patrones similares para comprobar y reintentar.', 'Courses share navigation, reading actions and styles. Challenges use consistent checking and retry patterns.'),
  item('Abrir enlaces directos', 'Support direct links', 'La página del proyecto tiene una entrada propia en la compilación de GitHub Pages. Los enlaces a temas y retos usan la página de respaldo y el enrutador.', 'The project page has its own entry in the GitHub Pages build. Links to topics and challenges use the fallback page and the router.'),
  item('Ajustar la ambición visual', 'Balance visual ambition', 'CSS y SVG mantienen la portada ligera. La interacción se reduce cuando la escena sale de pantalla o el usuario solicita menos movimiento.', 'CSS and SVG keep the home page lightweight. Interaction is reduced when the scene leaves the viewport or the user requests less motion.'),
];

export const sources = [
  {
    label: 'INCIBE',
    url: 'https://www.incibe.es/sites/default/files/contenidos/guias/guia-copias-de-seguridad.pdf#page=16',
    note: t('Estrategia de copias de seguridad 3-2-1 (PDF)', '3-2-1 backup strategy (PDF, in Spanish)'),
  },
  { ...historySources['cern-web'], note: t('Historia de la Web', 'History of the Web') },
  { ...historySources['transformer-paper'], note: t('Artículo original del Transformer', 'Original Transformer paper') },
  { ...historySources['nist-rmf'], note: t('Gestión de riesgos en IA', 'AI risk management') },
];
