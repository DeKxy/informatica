import { useState } from 'react';

export function AboutSchematic({ es }: { es: boolean }) {
  return (
    <figure className="about-schematic">
      <figcaption className="about-mono">{es ? 'Capas del proyecto' : 'Project layers'}</figcaption>
      <svg viewBox="0 0 400 216" role="img" aria-label={es ? 'Contenido, interacción e interfaz como tres capas conectadas' : 'Content, interaction and interface as three connected layers'}>
        <g fill="#0f172a" stroke="#334155">
          <path d="M56 133 166 75 276 133 166 191Z" />
          <path d="M56 102 166 44 276 102 166 160Z" fill="#111e36" />
          <path d="M56 71 166 13 276 71 166 129Z" fill="#172554" stroke="#38bdf8" />
        </g>
        <path d="M92 71 166 32 240 71 166 110ZM129 52l74 38m-74 0 74-38M166 32v78M92 71h148" fill="none" stroke="#40618b" />
        <path d="M153 71 166 64 179 71 166 78Z" fill="#7dd3fc" />
        <path d="M276 71h23m-23 31h23m-23 31h23M166 129v62" stroke="#7dd3fc" strokeDasharray="3 4" opacity=".8" />
        <g className="about-schematic-label" fill="#cbd5e1">
          <text x="306" y="75">{es ? 'Interfaz' : 'Interface'}</text>
          <text x="306" y="106">{es ? 'Interacción' : 'Interaction'}</text>
          <text x="306" y="137">{es ? 'Contenido' : 'Content'}</text>
        </g>
      </svg>
    </figure>
  );
}

const tokens = [
  ['Fondo', 'Background', '#0F172A'],
  ['Superficie', 'Surface', '#111E36'],
  ['Acento', 'Accent', '#38BDF8'],
  ['Acento secundario', 'Secondary accent', '#7DD3FC'],
  ['Texto', 'Text', '#F8FAFC'],
  ['Texto secundario', 'Muted text', '#94A3B8'],
  ['Éxito', 'Success', '#22C55E'],
] as const;

export function AboutDesignSystem({ es }: { es: boolean }) {
  const [checked, setChecked] = useState(false);
  return (
    <div className="about-specimen">
      <div className="about-specimen-title about-mono">{es ? 'Muestrario de diseño' : 'Design specimens'}</div>
      <div className="about-specimen-grid">
        <div className="about-type">
          <h3>{es ? 'Tipografía' : 'Typography'}</h3>
          <p className="about-type-title">{es ? 'Explorar ideas' : 'Explore ideas'}</p>
          <p className="about-type-subtitle">{es ? 'De la pregunta al ejemplo' : 'From question to example'}</p>
          <p>{es ? 'Inter para lectura y titulares editoriales.' : 'Inter for reading and editorial headings.'}</p>
          <p className="about-type-nunito">{es ? 'Nunito en encabezados base' : 'Nunito in base headings'}</p>
          <p className="about-mono">{es ? 'Fira Code · etiqueta técnica' : 'Fira Code · technical label'}</p>
        </div>
        <div className="about-palette">
          <h3>{es ? 'Paleta' : 'Palette'}</h3>
          <dl>{tokens.map(([labelEs, labelEn, color]) => (
            <div key={color}>
              <span className="about-swatch" aria-hidden="true" style={{ backgroundColor: color }} />
              <dt>{es ? labelEs : labelEn}</dt><dd className="about-mono">{color}</dd>
            </div>
          ))}</dl>
        </div>
      </div>
      <div className="about-control-example">
        <div>
          <p className="about-mono">{es ? 'Ejemplo de componente' : 'Component example'}</p>
          <h3>{es ? 'Una actividad, dos estados' : 'One activity, two states'}</h3>
          <progress max={1} value={Number(checked)} aria-label={es ? 'Progreso de ejemplo' : 'Sample progress'} />
          <p role="status">{checked
            ? (es ? '✓ Actividad completada · 1 de 1' : '✓ Activity complete · 1 of 1')
            : (es ? 'Pendiente · 0 de 1' : 'Pending · 0 of 1')}</p>
        </div>
        <button type="button" className="about-button" aria-pressed={checked} onClick={() => setChecked(value => !value)}>
          {es ? 'Marcar como completada' : 'Mark as complete'}
        </button>
      </div>
      <p className="about-specimen-note">{es ? 'La muestra ilustra el botón, la tarjeta y el progreso. El estado del ejemplo dura mientras se visita esta página.' : 'The sample demonstrates the button, card and progress. Its state lasts for this page visit.'}</p>
    </div>
  );
}
