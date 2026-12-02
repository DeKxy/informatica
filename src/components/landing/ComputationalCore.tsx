import { useEffect, useRef, type CSSProperties } from 'react';

function CircuitPlane({ network = false }: { network?: boolean }) {
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true">
      <path className="core-rim" d="M24 8H296L312 24V296L296 312H24L8 296V24Z" />
      <path d="M24 68V24H68M252 24H296V68M296 252V296H252M68 296H24V252" fill="none" stroke="currentColor" strokeWidth="2" />
      {network ? <>
        <path d="M48 56H148L264 128V264H160L48 184ZM48 56L160 160 264 128M160 160V264M48 184L160 160M148 56L160 160" fill="none" stroke="currentColor" />
        {[[48,56],[148,56],[264,128],[264,264],[160,264],[48,184],[160,160]].map(([x,y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="9" fill="#0f172a" stroke="currentColor" /><circle cx={x} cy={y} r="3" fill="currentColor" /></g>)}
      </> : <>
        {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 160 160)`}>
          <path d={`M${134 + i % 2 * 8} 112V${62 + i % 3 * 12}L${112 + i % 2 * 8} ${40 + i % 3 * 12}V22`} fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M152 110V48M168 110V76L192 52V24" fill="none" stroke="currentColor" opacity=".45" />
          <circle cx="152" cy="48" r="3" fill="currentColor" /><rect x="108" y="83" width="16" height="8" fill="currentColor" opacity=".6" />
        </g>)}
        <rect x="111" y="111" width="98" height="98" rx="4" fill="#020617" stroke="currentColor" />
        <rect x="123" y="123" width="74" height="74" fill="none" stroke="currentColor" opacity=".5" />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${134 + i * 13} 132V188M132 ${134+i*13}H188`} stroke="currentColor" strokeWidth=".6" opacity=".5" />)}
        {[[38,38],[270,38],[38,270],[270,270]].map(([x,y]) => <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" fill="none" stroke="currentColor" />)}
      </>}
    </svg>
  );
}

export default function ComputationalCore() {
  const root = useRef<HTMLDivElement>(null);
  const orientation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = root.current;
    const artboard = node?.parentElement;
    const plane = orientation.current;
    if (!node || !artboard || !plane) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
    let frame = 0;
    let visible = true;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastFrame: number | null = null;
    let pendingPointer: { x: number; y: number } | null = null;
    let scrollDirty = true;
    let pointerDirty = false;
    let depth = -1;
    const canMove = () => visible && !document.hidden && !reduced.matches && fine.matches;

    const paint = (time: number) => {
      frame = 0;
      if (!canMove()) return;

      if (pendingPointer) {
        const bounds = artboard.getBoundingClientRect();
        targetX = Math.max(-.5, Math.min(.5, (pendingPointer.x - bounds.left) / bounds.width - .5));
        targetY = Math.max(-.5, Math.min(.5, (pendingPointer.y - bounds.top) / bounds.height - .5));
        pendingPointer = null;
      }
      if (scrollDirty) {
        const bounds = artboard.getBoundingClientRect();
        // Peel the layers apart as the reader scrolls past the sculpture.
        const start = Math.min(window.innerHeight * .22, bounds.height * .38);
        const progress = Math.max(0, Math.min(1, (start - bounds.top) / (start + bounds.height * .4)));
        const nextDepth = Math.round(progress * progress * (3 - 2 * progress) * 200);
        if (nextDepth !== depth) {
          node.style.setProperty('--unfold', String(nextDepth / 1000));
          depth = nextDepth;
        }
        scrollDirty = false;
      }

      if (!pointerDirty && lastFrame === null) return;
      pointerDirty = false;
      // Frame-rate-independent damping gives the rigid assembly weight without overshoot.
      const blend = 1 - Math.exp(-Math.min(32, lastFrame === null ? 16 : time - lastFrame) / 65);
      currentX += (targetX - currentX) * blend;
      currentY += (targetY - currentY) * blend;
      const settling = Math.abs(targetX - currentX) > .001 || Math.abs(targetY - currentY) > .001;
      if (!settling) {
        currentX = targetX;
        currentY = targetY;
      }
      plane.style.setProperty('--pointer-x', `${(currentX * 9).toFixed(3)}deg`);
      plane.style.setProperty('--pointer-y', `${(currentY * 7).toFixed(3)}deg`);
      lastFrame = settling ? time : null;
      if (settling) schedule();
    };
    const schedule = () => {
      if (!frame && canMove()) frame = requestAnimationFrame(paint);
    };
    const onScroll = () => { scrollDirty = true; schedule(); };
    const pointer = (event: PointerEvent) => {
      if (!canMove() || event.pointerType === 'touch') return;
      pendingPointer = { x: event.clientX, y: event.clientY };
      pointerDirty = true;
      schedule();
    };
    const reset = () => {
      pendingPointer = null;
      targetX = targetY = 0;
      pointerDirty = true;
      schedule();
    };
    const sync = () => {
      scrollDirty = true;
      if (!canMove()) {
        cancelAnimationFrame(frame);
        frame = 0;
        lastFrame = null;
        pendingPointer = null;
        pointerDirty = false;
        depth = -1;
        targetX = targetY = currentX = currentY = 0;
        node.style.removeProperty('--unfold');
        plane.style.removeProperty('--pointer-x');
        plane.style.removeProperty('--pointer-y');
      } else schedule();
    };
    const observer = typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer?.observe(artboard);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    artboard.addEventListener('pointermove', pointer, { passive: true });
    artboard.addEventListener('pointerleave', reset);
    fine.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame); observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      artboard.removeEventListener('pointermove', pointer);
      artboard.removeEventListener('pointerleave', reset);
      fine.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <div ref={root} className="computational-core" aria-hidden="true">
      <div className="core-ground" />
      <div ref={orientation} className="core-orientation"><div className="core-assembly">
        <div className="core-plane core-base"><CircuitPlane /></div>
        <div className="core-plane core-compute"><CircuitPlane /></div>
        <div className="core-plane core-algorithm"><CircuitPlane /></div>
        <div className="core-plane core-network"><CircuitPlane network /></div>
        <div className="core-heart"><span /><span /><span /></div>
        {[0,1,2,3].map(i => <span key={i} className="core-column" style={{ '--column': i } as CSSProperties} />)}
      </div></div>
    </div>
  );
}
