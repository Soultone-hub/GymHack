import type { ReactNode } from 'react';

interface AnatomicalIconProps {
  icon: string;
  className?: string;
  isCardio?: boolean;
}

const yellow = 'var(--color-accent)';

function Symmetric({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="translate(100 0) scale(-1 1)">{children}</g>
    </>
  );
}

function Torso({ zone }: { zone: string }) {
  const fill = (muscle: string) => zone === muscle ? yellow : 'white';
  return (
    <>
      <path fill="white" strokeWidth="3.5" d="M41 6v6l-14 6Q10 18 10 37L6 52l-4 15 10 4 11-14 6-12 5 14-1 14q17 6 34 0l-1-14 5-14 6 12 11 14 10-4-4-15-4-15q0-19-17-19L59 12V6" />
      <Symmetric>
        <path fill={fill('forearms')} d="M7 50 2 67l10 4 11-14-7-4Z" />
        <path fill={fill('arms')} d="M12 33Q9 39 7 50l9 4 7 3 6-13-5-13Z" />
        <path fill={fill('shoulders')} d="M28 18Q11 17 10 38q10-1 15-8l7-9Z" />
        <path strokeWidth="1.6" d="m17 42-1 7m4-3-2 5m-6 6-4 8M17 29q0-4 6-6" />
        <path fill="currentColor" d="m25 31 4 13-8 10 4-12-4-7Z" />
        {zone === 'back' ? (
          <>
            <path fill={yellow} d="M41 12 26 18l-5 11 8 15 5 16 16 9V20Z" />
            <path d="m28 20 13 8 9 20m-23-9 12 6 7 13m-13-9 8 7" />
            <path strokeWidth="1.5" d="m33 27 5 4m-6 0 5 4m-4 2 5 3" />
          </>
        ) : (
          <>
            <path fill={fill('neck')} d="M41 6v6L26 19l11 3 13 2V9Z" stroke="none"/>
            <path d="M41 6v6L26 19l11 3 9 2M41 12l5 8" />
            <path fill={fill('abs')} d="M29 39Q31 49 34 59l-1 14 17 3V41Z" />
            <path fill={fill('chest')} d="M49 25q-10-5-20-4l-6 10 6 11q10 4 20-1Z"/>
            <path d="M50 46v24m-8-17 8-1m-8 10 8-1M33 48l5 3m-4 4 4 3m-4 5 5 3" />
            <path strokeWidth="1.4" d="m30 35 4 4m0-3 4 4m1 30 3 2" />
          </>
        )}
      </Symmetric>
      <path d="M41 6q9 6 18 0" />
    </>
  );
}

function Legs({ calves }: { calves: boolean }) {
  return (
    <g>
      <Symmetric>
        <path strokeWidth="3.5" fill="white" d="M33 6q-7 13-5 21l2 14-4 12-1 15-7 5q0 5 15 3l2-9q9-14 8-23l1-5q6-10 6-18V6Z" />
        <path fill={calves ? 'white' : yellow} d="M30 15q-6 11 1 25l6 4 6-4 7-20Z"/>
        <path fill={calves ? yellow : 'white'} d="M31 44q-7 7-6 23l10 1q10-14 7-22l-5 2Z" />
        <path d="M33 6h17v15l-21-6zm-3 35 5 3m3-24-4 12m9-7-5 13m-5 13-4 13m6-7-2 5" />
        <path d="m27 71 5 1m1-62h13" strokeWidth="1.4" />
      </Symmetric>
    </g>
  );
}

export function AnatomicalIcon({ icon, isCardio, className = 'size-6' }: AnatomicalIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 82" className={className} stroke="currentColor"
      fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {isCardio || icon === 'pulse' ? (
        <>
          <path fill={yellow} strokeWidth="4" d="M50 72 18 40C0 17 31-4 50 20 68-4 100 17 82 40Z" />
          <path strokeWidth="4" d="M7 39h27l6-10 10 24 9-20 4 6h30" />
          <path stroke="white" strokeWidth="5" d="M23 27q1-7 9-8" />
          <path d="m54 60 10-10m-3 0-5 5M10 12l6 5m-1-11 6 6m69 0-6 5m1-11-6 6" />
        </>
      ) : icon === 'calves' || icon === 'quads' ? (
        <Legs calves={icon === 'calves'} />
      ) : (
        <Torso zone={icon} />
      )}
    </svg>
  );
}
