import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { aboutSections, accessibility, method, objectives, phases, sources, stack, tradeoffs } from '../content/about';
import { landingCopy } from '../content/landing';
import { useLanguage } from '../hooks/useLanguage';
import { AboutDesignSystem, AboutSchematic } from '../components/about/AboutVisuals';

type SectionId = typeof aboutSections[number]['id'];
type Language = 'es' | 'en';
type TextItem = typeof objectives[number];

function Section({ id, lang, children }: { id: SectionId; lang: Language; children: ReactNode }) {
  const index = aboutSections.findIndex(section => section.id === id);
  return (
    <section className="about-section" id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <header className="about-section-heading">
        <span className="about-mono" aria-hidden="true">{String(index + 1).padStart(2, '0')} /</span>
        <h2 id={`${id}-heading`}>{aboutSections[index].label[lang]}</h2>
      </header>
      {children}
    </section>
  );
}

function ItemGrid({ items, lang }: { items: TextItem[]; lang: Language }) {
  return <div className="about-item-grid">{items.map(({ title, body }) => (
    <div key={title.en}><h3>{title[lang]}</h3><p>{body[lang]}</p></div>
  ))}</div>;
}

function SectionIndex({ lang, active }: { lang: Language; active: SectionId | null }) {
  return <ol className="about-index-list">{aboutSections.map(({ id, label }, index) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
        <span className="about-mono" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        {label[lang]}
      </a>
    </li>
  ))}</ol>;
}

function useAboutMetadata(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.content;
    document.title = title;
    if (meta) meta.content = description;
    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== undefined) meta.content = previousDescription;
    };
  }, [title, description]);
}

export default function About() {
  const { lang } = useLanguage();
  const es = lang === 'es';
  const article = useRef<HTMLElement>(null);
  const [active, setActive] = useState<SectionId | null>(null);
  const title = landingCopy[lang].about;
  const indexTitle = es ? 'Índice del caso de estudio' : 'Case study contents';
  useAboutMetadata(
    `${title} | Tech Academy`,
    es ? 'Caso de estudio académico sobre el diseño, la metodología y la arquitectura de Tech Academy.'
      : 'An academic case study on the design, learning methodology and architecture of Tech Academy.',
  );

  useEffect(() => {
    const sections = Array.from(article.current?.querySelectorAll<HTMLElement>('.about-section') ?? []);
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = Math.max(130, window.innerHeight * .26);
      const reached = sections.findLast(section => section.getBoundingClientRect().top <= marker);
      setActive(reached ? reached.id as SectionId : null);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [lang]);

  return (
    <div className="about-page">
      <header className="about-cover">
        <div className="about-cover-inner">
          <div className="about-cover-copy">
            <p className="about-mono about-kicker">{title} <span aria-hidden="true">/</span> {es ? 'Caso de estudio' : 'Case study'}</p>
            <h1>{es ? 'Construir' : 'Building'} <span>Tech Academy.</span></h1>
            <p>{es
              ? 'Una plataforma de aprendizaje interactivo para explorar la informática, comprender cómo funciona y cuestionar sus efectos.'
              : 'An interactive learning platform for exploring computing, understanding how it works and questioning its effects.'}</p>
          </div>
          <AboutSchematic es={es} />
          <dl className="about-metadata">
            {[
              [es ? 'Proyecto' : 'Project', 'Tech Academy'],
              [es ? 'Formato' : 'Format', es ? 'Plataforma web educativa' : 'Educational web platform'],
              [es ? 'Enfoque' : 'Focus', es ? 'Enseñanza de la informática' : 'Computing education'],
              [es ? 'Idiomas' : 'Languages', 'ES + EN'],
            ].map(([label, value]) => <div key={label}><dt className="about-mono">{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </header>

      <div className="about-layout">
        <aside className="about-sidebar">
          <nav aria-label={indexTitle}>
            <p className="about-mono">{es ? 'En esta página' : 'On this page'}</p>
            <SectionIndex lang={lang} active={active} />
          </nav>
        </aside>
        <article className="about-article" ref={article} aria-label={title}>
          <details className="about-mobile-index">
            <summary>{indexTitle}</summary>
            <nav aria-label={indexTitle}><SectionIndex lang={lang} active={active} /></nav>
          </details>

          <Section id="project" lang={lang}>
            <p className="about-lead">{es
              ? 'Tech Academy es un proyecto académico sobre informática y tecnología digital. Combina explicaciones con cronologías, simulaciones, retos, debates y comprobaciones de aprendizaje.'
              : 'Tech Academy is an academic project about computing and digital technology. It combines explanations with timelines, simulations, challenges, debates and knowledge checks.'}</p>
            <p>{es
              ? 'Los recorridos conectan el funcionamiento de los sistemas con su historia y sus efectos en la sociedad. Los ejemplos invitan a formular preguntas, probar ideas y revisar la evidencia.'
              : 'Its learning paths connect how systems work with their history and effects on society. The examples invite readers to ask questions, test ideas and review evidence.'}</p>
          </Section>

          <Section id="challenge" lang={lang}>
            <p>{es
              ? 'Una explicación técnica puede ser difícil de seguir si acumula teoría antes de mostrar un ejemplo. Simplificar demasiado también tiene un coste: se pierden los matices que permiten razonar con rigor.'
              : 'A technical explanation can be hard to follow when it piles on theory before showing an example. Oversimplification has a cost too: it removes the nuance needed to reason carefully.'}</p>
            <ul className="about-equation" aria-label={es ? 'Enfoque del proyecto' : 'Project approach'}>
              {(es ? ['Rigor académico', 'Aprendizaje interactivo', 'Explicación visual'] : ['Academic rigour', 'Interactive learning', 'Visual explanation']).map(term => <li key={term}>{term}</li>)}
            </ul>
            <h3 className="about-statement">{es ? 'Un lugar para explorar la tecnología.' : 'A place to explore technology.'}</h3>
            <ItemGrid items={objectives} lang={lang} />
          </Section>

          <Section id="process" lang={lang}>
            <p>{es ? 'El proceso se resume en seis áreas de trabajo que se solapan a lo largo del desarrollo.' : 'Six overlapping areas of work describe how the project took shape.'}</p>
            <ol className="about-timeline">
              {phases.map(({ title, body }, index) => <li key={title.en}>
                <span className="about-mono">{es ? 'Fase' : 'Phase'} {String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title[lang]}</h3><p>{body[lang]}</p></div>
              </li>)}
            </ol>
          </Section>

          <Section id="learning" lang={lang}>
            <div className="about-module-pair">
              <div>
                <span className="about-mono">{es ? 'Proteger y verificar' : 'Protect and verify'}</span>
                <h3>{es ? 'Ciberseguridad y OSINT' : 'Cybersecurity & OSINT'}</h3>
                <p>{es ? 'La sala de Ciberseguridad aborda la confidencialidad, integridad y disponibilidad, las amenazas comunes y el reconocimiento del phishing. La sala de OSINT aborda el análisis de información pública, la exposición digital y la privacidad desde un enfoque defensivo.' : 'The Cybersecurity room covers confidentiality, integrity and availability, common threats and phishing awareness. The OSINT room takes a defensive approach to assessing public information, digital exposure and privacy.'}</p>
                <Link to="/learn/cybersecurity">{es ? 'Explorar Ciberseguridad y OSINT' : 'Explore Cybersecurity & OSINT'}</Link>
              </div>
              <div>
                <span className="about-mono">{es ? 'Orígenes y evolución' : 'Origins and evolution'}</span>
                <h3>{es ? 'Historia de la Informática e IA' : 'History of Computing & AI'}</h3>
                <p>{es ? 'Doce lecciones repartidas en dos salas. Informática conecta el cálculo mecánico con la programación, los ordenadores personales, Internet y la Web. Inteligencia Artificial continúa con aprendizaje automático y profundo, transformers, IA generativa y su uso responsable.' : 'Twelve lessons are split across two rooms. Computing connects mechanical calculation with programming, personal computing, the Internet and the Web. Artificial Intelligence continues through machine and deep learning, transformers, generative AI and responsible use.'}</p>
                <Link to="/learn/history-ai">{es ? 'Explorar Historia e IA' : 'Explore History & AI'}</Link>
              </div>
            </div>
            <p className="about-callout">{es ? 'Un módulo sigue cómo evolucionó la informática. El otro examina cómo se usan y protegen los sistemas digitales. Son dos perspectivas complementarias dentro de un currículo acotado.' : 'One module follows how computing evolved. The other examines how digital systems are used and protected. They offer complementary perspectives within a focused curriculum.'}</p>
          </Section>

          <Section id="method" lang={lang}>
            <p className="about-lead">{es ? 'En Aprendizaje, las explicaciones, cronologías y simulaciones ayudan a entender un concepto. En Práctica, los casos, las asociaciones y los ejercicios de ordenación permiten aplicarlo y revisar las respuestas.' : 'In Learn, explanations, timelines and simulations help make sense of a concept. In Practice, cases, matching and ordering exercises let you apply it and review your answers.'}</p>
            <ol className="about-cycle">
              {method.map(({ title, body }) => <li key={title.en}><h3>{title[lang]}</h3><p>{body[lang]}</p></li>)}
            </ol>
            <p>{es ? 'Las comprobaciones de Práctica aportan explicaciones y permiten reintentar. Los debates abren espacio para respuestas razonadas. El progreso marca hitos para retomar el recorrido.' : 'Practice checks give explanations and allow another attempt. Debates make room for reasoned answers. Progress marks milestones so learners know where to resume.'}</p>
          </Section>

          <Section id="design" lang={lang}>
            <p>{es ? 'Midnight Blue usa superficies oscuras, bordes definidos, retículas y acentos azules para ordenar el contenido. Inter guía la lectura, Fira Code identifica etiquetas técnicas y Nunito sigue presente en los estilos base de los encabezados.' : 'Midnight Blue uses dark surfaces, defined borders, grids and blue accents to organise content. Inter guides reading, Fira Code identifies technical labels and Nunito remains in the base heading styles.'}</p>
            <AboutDesignSystem es={es} />
            <h3>{es ? 'Movimiento con propósito' : 'Motion with purpose'}</h3>
            <p>{es ? 'En la portada, las entradas al hacer scroll señalan cambios de sección. Al cambiar una opción, la demostración distingue el nuevo estado. En los cursos, la barra de lectura indica cuánto se ha recorrido.' : 'On the home page, scroll reveals signal section changes. A demo distinguishes its new state when an option changes. In courses, the reading bar shows how far readers have travelled.'}</p>
            <h3>{es ? 'La portada como introducción' : 'The home page as introduction'}</h3>
            <p>{es ? 'El núcleo 3D separa red, cómputo y algoritmo en planos SVG colocados mediante transformaciones CSS. En pantallas amplias con puntero de precisión, las capas se inclinan al mover el cursor y se separan suavemente al desplazarse. Con movimiento reducido, la escultura conserva su posición.' : 'The 3D core separates the network, computation and algorithm into SVG planes positioned with CSS transforms. On wide screens with a fine pointer, the layers tilt with the cursor and gently separate as you scroll. With reduced motion, the sculpture holds its position.'}</p>
          </Section>

          <Section id="stack" lang={lang}>
            <dl className="about-stack">
              {stack.map(({ name, version, role }) => <div key={name}>
                <dt>{name} <span className="about-mono">{version}</span></dt><dd>{role[lang]}</dd>
              </div>)}
            </dl>
            <p className="about-callout">{es ? 'GitHub Actions compila para GitHub Pages con la ruta base del sitio. La publicación incluye una entrada HTML para /about y una página de respaldo 404.html para los demás enlaces directos que resuelve React Router.' : 'GitHub Actions builds for GitHub Pages with the site’s base path. The deployment includes an HTML entry for /about and a 404.html fallback for other direct links resolved by React Router.'}</p>
          </Section>

          <Section id="architecture" lang={lang}>
            <figure className="about-architecture">
              <figcaption className="about-mono">{es ? 'Arquitectura conceptual' : 'Conceptual architecture'}</figcaption>
              <strong>Tech Academy · React Router</strong>
              <ul>
                <li><code>/</code><span>{es ? 'Portada' : 'Home'}</span></li>
                <li><code>/learn</code><span>{es ? 'Catálogo → módulos → temas' : 'Catalogue → modules → topics'}</span></li>
                <li><code>/practice</code><span>{es ? 'Catálogo → retos por módulo' : 'Catalogue → challenges by module'}</span></li>
                <li><code>/about</code><span>{title}</span></li>
                <li><code>/settings</code><span>{es ? 'Ajustes' : 'Settings'}</span></li>
              </ul>
              <p>{es ? 'Las rutas comparten un marco de navegación y un proveedor de idioma. Los cursos y sus actividades acceden al progreso mediante un módulo compartido.' : 'Routes share a navigation shell and language provider. Courses and activities access progress through a shared module.'}</p>
            </figure>
            <h3>{es ? 'Del contenido a la interacción' : 'From content to interaction'}</h3>
            <ol className="about-content-flow" aria-label={es ? 'Flujo de contenido' : 'Content flow'}>
              {(es ? ['Contenido bilingüe', 'Componentes', 'Interacción', 'Respuesta y progreso'] : ['Bilingual content', 'Components', 'Interaction', 'Feedback and progress']).map(step => <li key={step}>{step}</li>)}
            </ol>
            <p>{es ? 'Los archivos de src/content definen temas, textos, actividades y referencias. Los componentes de cursos y práctica leen esos datos y gestionan el estado de cada ejercicio. Algunos diagramas y textos específicos se definen en sus propios componentes.' : 'Files in src/content define topics, copy, activities and references. Course and practice components read that data and manage exercise state. Some diagrams and specialised copy are defined in their own components.'}</p>
            <h3>ES / EN</h3>
            <p>{es ? 'El contexto de idioma comparte la selección con todas las páginas y actualiza el atributo lang del documento. Los temas y ejercicios conservan sus identificadores al traducirse, por lo que completarlos cuenta en los dos idiomas. localStorage conserva la preferencia, los hitos y los borradores.' : 'Language context shares the selection across pages and updates the document’s lang attribute. Topics and exercises retain their IDs in translation, so completion counts in both languages. localStorage retains the preference, milestones and drafts.'}</p>
          </Section>

          <Section id="accessibility" lang={lang}>
            <ItemGrid items={accessibility} lang={lang} />
            <h3>{es ? 'Una composición para cada pantalla' : 'A layout for each screen'}</h3>
            <div className="about-devices">
              {[
                [es ? 'Escritorio' : 'Desktop', es ? 'Navegación en línea. Las cuadrículas muestran contenido en paralelo.' : 'Inline navigation. Grids show content side by side.'],
                [es ? 'Tableta' : 'Tablet', es ? 'Se reducen columnas y espacios. Las demostraciones ganan ancho.' : 'Fewer columns and smaller gaps give demos more room.'],
                [es ? 'Móvil' : 'Mobile', es ? 'Menú plegable, lectura en una columna y controles que pueden pasar a otra línea.' : 'Collapsible menu, single-column reading and controls that can wrap.'],
              ].map(([label, body]) => <figure key={label}>
                <div className="about-device" aria-hidden="true"><span /><i /><i /></div>
                <figcaption><strong>{label}</strong><p>{body}</p></figcaption>
              </figure>)}
            </div>
            <h3>{es ? 'Rendimiento al navegar' : 'Performance while navigating'}</h3>
            <p>{es ? 'Las páginas de módulo y tema se cargan bajo demanda. Los estilos compartidos se cargan desde el inicio para que las rutas tengan su presentación lista al cambiar de vista.' : 'Module and topic pages load on demand. Shared styles load up front so routes have their presentation ready when switching views.'}</p>
          </Section>

          <Section id="tradeoffs" lang={lang}>
            <ItemGrid items={tradeoffs} lang={lang} />
            <h3>{es ? 'Diseñar → construir → comprobar → refinar' : 'Design → build → check → refine'}</h3>
            <p>{es ? 'Las iteraciones recientes del repositorio muestran cómo se pasó de ofrecer la práctica a organizarla por módulos, y después a mejorar la lectura y los accesos entre lecciones y ejercicios.' : 'Recent repository iterations show how practice was organised into modules, followed by improvements to reading and entry points between lessons and exercises.'}</p>
          </Section>

          <Section id="research" lang={lang}>
            <p>{es ? 'Codex se ha usado como apoyo para revisar el código, depurar fallos y ajustar la interfaz.' : 'Codex has helped review code, debug issues and refine the interface.'}</p>
            <h3>{es ? 'Referencias de los módulos' : 'Module references'}</h3>
            <p>{es ? 'Los módulos reúnen referencias institucionales y artículos originales. Esta selección cubre copias de seguridad, el contexto histórico de la Web, el trabajo sobre transformers y la gestión de riesgos en IA.' : 'The modules collect institutional references and original papers. This selection covers backups, the Web’s historical context, work on transformers and AI risk management.'}</p>
            <ul className="about-sources">
              {sources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a><span>{source.note[lang]}</span></li>)}
            </ul>
            <p><Link to="/learn/cybersecurity">{es ? 'Consultar las referencias de Ciberseguridad y OSINT en su módulo' : 'Find Cybersecurity & OSINT references in the module'}</Link></p>
          </Section>

          <Section id="scope" lang={lang}>
            <p className="about-lead">{es ? 'Dos módulos, actividades autocontenidas y progreso en el navegador.' : 'Two modules, self-contained activities and browser-local progress.'}</p>
            <p>{es ? 'La plataforma cubre un conjunto concreto de temas. Funciona sin backend ni cuentas. El progreso depende del navegador y no se sincroniza entre dispositivos. Los modelos interactivos sirven para explicar conceptos y simplifican su comportamiento.' : 'The platform covers a focused set of topics. It runs without a backend or accounts. Progress stays in the browser and does not sync across devices. Interactive models simplify behaviour to explain concepts.'}</p>
            <h3>{es ? 'Posibles líneas de trabajo' : 'Possible future work'}</h3>
            <ul className="about-future">
              {(es ? ['Ampliar módulos y evaluaciones de Práctica.', 'Crear simulaciones para más conceptos.', 'Evaluar la navegación con tecnologías de asistencia.', 'Estudiar perfiles y sincronización opcionales, con criterios de privacidad.'] : ['Expand modules and Practice assessments.', 'Build simulations for more concepts.', 'Evaluate navigation with assistive technology.', 'Explore optional profiles and sync with privacy in mind.']).map(text => <li key={text}>{text}</li>)}
            </ul>
          </Section>

          <div className="about-principles" aria-label={es ? 'Principios del proyecto' : 'Project principles'}>
            <p>{es ? 'Comprender antes de memorizar.' : 'Understand before memorising.'}</p>
            <p>{es ? 'Probar antes de suponer.' : 'Test before assuming.'}</p>
            <p>{es ? 'Cuestionar antes de aceptar.' : 'Question before accepting.'}</p>
          </div>
          <section className="about-close" aria-labelledby="about-close-title">
            <h2 id="about-close-title">{es ? 'Tech Academy sigue evolucionando.' : 'Tech Academy is still evolving.'}</h2>
            <p>{es ? 'Los módulos y la práctica muestran cómo se combinan el rigor, la interacción y la explicación visual en el proyecto.' : 'The modules and practice show how the project combines rigour, interaction and visual explanation.'}</p>
            <nav aria-label={es ? 'Explorar Tech Academy' : 'Explore Tech Academy'}>
              <Link className="about-button" to="/learn">{es ? 'Explorar Aprender' : 'Explore Learn'}</Link>
              <Link to="/practice">{es ? 'Probar Práctica' : 'Try Practice'}</Link>
              <Link to="/">{es ? 'Volver al inicio' : 'Back to Home'}</Link>
            </nav>
          </section>
        </article>
      </div>
    </div>
  );
}
