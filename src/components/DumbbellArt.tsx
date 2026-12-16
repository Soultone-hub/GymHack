import { useId, useEffect, useRef, useState } from 'react';
import { Dumbbell } from 'lucide-react';

export function DumbbellArt({ className = '' }: { className?: string }) {
  const dots = useId();
  const ref = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');

  useEffect(() => {
    let disposed = false;
    let destroy: (() => void) | undefined;
    import('./dumbbellScene').then(({ mountDumbbell }) => {
      if (disposed || !ref.current) return;
      destroy = mountDumbbell(ref.current);
      setStatus('ready');
    }).catch(() => {
      if (!disposed) setStatus('fallback');
    });
    return () => { disposed = true; destroy?.(); };
  }, []);

  return (
    <div aria-hidden="true" className={`relative aspect-[3/2] ${className}`}>
      {status === 'fallback' ? (
        <img src="/kettlebell.webp" alt="" className="size-full object-contain" />
      ) : (
        <>
          <svg viewBox="0 0 450 300" className="absolute inset-0 w-full" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <defs>
              <pattern id={dots} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                <circle cx="4" cy="4" r="1.75" stroke="none" fill="currentColor" />
              </pattern>
            </defs>
            <path stroke="none" fill={`url(#${dots})`} d="M50 154 143 86 129 46 214 79 273 7 298 82 436 95 358 154 409 194 302 192 338 267 241 218 182 294 133 210 53 245Z" />
            <path strokeWidth="3" fill="var(--color-accent)" d="m85 130 52-5-11-33 47 14-19-75 61 66 27-61 11 52 71-47-13 71 115 23-82 34 57 38-90-13 18 42-67-39-5 66-40-53-52 47-5-78Z" />
            <g fill="currentColor" stroke="none">
              <path d="m21 69 72 34-6 4zm48-30 42 48-8 2zm-55 71 47 8-5 4zm312 99 63 51-57-38zm35 4 57 23-50-13z"/>
              <path d="M291 240q2 12 12 14-10 2-12 14-2-12-12-14 10-2 12-14Z" />
            </g>
            <path fill="var(--color-accent)" d="M415 28q3 22 21 25-18 3-21 26-4-22-21-26 18-3 21-25ZM26 188q2 17 16 20-14 2-16 20-3-18-16-20 13-3 16-20Z"/>
            <path fill="white" strokeWidth="3" d="m126 19-34 22 22 5-12 26 40-34-22-2z"/>
          </svg>
          {status === 'loading' && <Dumbbell className="absolute inset-0 m-auto size-1/3 animate-pulse" />}
          <canvas ref={ref} className="absolute inset-0 size-full touch-pan-y motion-safe:cursor-grab active:cursor-grabbing" />
        </>
      )}
    </div>
  );
}
