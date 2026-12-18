import React, { useId } from 'react';

const ink = 'currentColor';
const paper = '#fffef3';
const gold = '#ffce40';
const leaf = '#64df85';
const blue = '#508cff';
const red = '#ff6149';

function Rupiah() {
  return (
    <g className="art-coin">
      <circle cx="108" cy="35" r="18" fill={ink}/>
      <circle cx="106" cy="33" r="18" fill={gold}/>
      <circle cx="106" cy="33" r="14" fill="none" strokeWidth="1.2"/>
      <path fill="none" strokeWidth="2.6" d="M98 38V26h4a3.5 3.5 0 0 1 0 7h-4m4 0 3.5 5m3.5-8v11m0-7a3.5 4 0 1 0 7 0 3.5 4 0 1 0-7 0Z"/>
    </g>
  );
}

function Wallet({ shade, full }) {
  return (
    <>
      <g transform="rotate(-9 70 62)">
        <path fill={ink} d="M24 47q0-8 9-10l66-6q7 0 7 7v53q0 10-10 10H34q-10 0-10-10Z"/>
        <g transform="rotate(-20 53 43)">
          <path d="M35 59V18h38v41Z"/>
          <path fill={leaf} d="M40 55V29l6-6h16l6 6v26"/>
          <circle cx="54" cy="39" r="7" fill={ink}/>
        </g>
        <g transform="rotate(15 73 42)">
          <path d="M55 62V12h39v50Z"/>
          <path fill={leaf} d="M60 58V23l6-6h17l6 6v35"/>
          <circle cx="74.5" cy="37" r="9" fill={ink}/>
          <path d="M73 23h3" strokeWidth="2"/>
        </g>
        <path fill={blue} d="M24 43q1 6 10 6h66q7 0 7 7v31q0 9-9 9H34q-10 0-10-10Z"/>
        <path fill={shade} stroke="none" d="M26 72q36 18 79-15v29q0 8-7 8H34q-8 0-8-8Z"/>
        {full && <path d="M96 55H36q-6 0-6-3v33q0 5 5 5h61" stroke={paper} fill="none" strokeDasharray="3 4" strokeWidth="1.6"/>}
        <path d="M88 61h25v22H88a11 11 0 1 1 0-22Z"/>
        <circle cx="89" cy="72" r="5.2" fill={gold} strokeWidth="2.5"/>
      </g>
      <Rupiah/>
    </>
  );
}

function Goal({ shade, full }) {
  return (
    <g transform="translate(-1 2)">
      <circle cx="65" cy="65" r="42" fill={ink}/>
      <circle cx="61" cy="61" r="42" fill={red}/>
      <circle cx="61" cy="61" r="32"/>
      <circle cx="61" cy="61" r="23" fill={red}/>
      <circle cx="61" cy="61" r="14"/>
      <circle cx="61" cy="61" r="6" fill={ink}/>
      <path fill={shade} stroke="none" d="M21 61q37 41 80-8a40 40 0 0 1-80 8Z"/>
      <g className="art-dart">
        {full && <path d="m87 25 12-9m12 31 11-8" fill="none" strokeWidth="2.3"/>}
        <path d="m62 60 48-33" strokeWidth="8"/>
        <path d="m62 60 48-33" stroke={paper} strokeWidth="2.6"/>
        <path d="m96 36 2-13 20-14-2 13 13 3-21 14Z" fill={gold}/>
        <path d="m97 36 19-14" strokeWidth="2.5"/>
      </g>
    </g>
  );
}

function Risk({ shade, full }) {
  return (
    <>
      {full && <path d="m6 70 14-20 11 13 12-18m56 20 12-16 9 10 17-23m-13 2 13-2-1 13" fill="none" strokeWidth="3.3"/>}
      <g transform="rotate(8 72 60)">
        <path fill={ink} d="M76 17Q57 30 36 30v25q0 34 40 51 40-17 40-51V30Q95 30 76 17Z"/>
        <path d="M71 14Q52 27 31 27v25q0 34 40 51 40-17 40-51V27Q90 27 71 14Z"/>
        <path fill={blue} d="M71 23q-14 9-32 11v18q0 27 32 42 32-15 32-42V34q-18-2-32-11Z"/>
        <path fill={shade} stroke="none" d="M71 25v67q30-14 30-40V36q-17-2-30-11Z"/>
        <g className="art-bolt">
          <path fill={ink} d="M79 34 55 63h15l-4 21 24-31H75Z"/>
          <path fill={gold} d="M77 30 52 60h15l-4 21 24-31H72Z"/>
        </g>
      </g>
    </>
  );
}

function Coins({ x, y, count, shade }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i % 2 * 2} ${-i * 11})`}>
          <path fill={gold} d="M-31 0v10a31 7 0 0 0 62 0V0Z"/>
          <path fill="#ef8627" d="M6 7v10q25-1 25-7V0Z" strokeWidth="2"/>
          <path d="M-24 5v8m6-7v8m6-7v8m6-7v8m6-8v8" strokeWidth="1.7"/>
          <ellipse rx="31" ry="7"/>
          {i === count - 1 && <ellipse rx="23" ry="4" fill={shade} stroke="none"/>}
        </g>
      ))}
    </g>
  );
}

function Growth({ shade, full }) {
  return (
    <g transform={full ? undefined : 'translate(15 0)'}>
      <Coins x={54} y={84} count={3} shade={shade}/>
      <g className="art-sprout">
        <path fill={leaf} d="M54 45Q21 49 15 19q35-2 39 26Z"/>
        <path fill={leaf} d="M57 44q4-34 47-33-7 34-47 33Z"/>
        <path fill={shade} stroke="none" d="M61 42q21-18 40-29-6 26-40 29Z"/>
        <path fill="none" d="M54 62q1-26 32-40M54 54Q52 39 30 29" strokeWidth="3.6"/>
      </g>
      {full && <g transform="translate(98 92) scale(.83)">
        <Coins x={0} y={0} count={2} shade={shade}/>
      </g>}
    </g>
  );
}

function Basket({ shade, full }) {
  return (
    <g transform="rotate(6 72 60)">
      <g transform="rotate(-23 44 55)">
        <rect x="31" y="14" width="23" height="60" rx="12" fill={gold}/>
        <path d="m32 29 11-4m-11 14 11-4m-11 14 11-4"/>
      </g>
      <g transform="rotate(-6 70 35)">
        <path d="M53 54V29l7-11v-6h19v6l8 11v25Z"/>
        <path fill={blue} d="M53 29h34v23H53Z"/>
        <path d="M60 18h19m-9 11 8-11m-8 11v20" fill="none" strokeWidth="2"/>
      </g>
      <path fill={leaf} d="M94 54Q73 36 88 16q13 6 12 20 6-11 22-11 2 18-22 29Z"/>
      {full && <path fill="none" d="m93 48 19-15" strokeWidth="2.4"/>}
      <path fill={red} d="M26 55h92l-13 38q-1 6-7 6H46q-6 0-7-6Z"/>
      <path fill={shade} stroke="none" d="M39 85q45-1 76-28l-13 39H43Z"/>
      <path d="M27 49h90q5 0 5 5v7H22v-7q0-5 5-5Z"/>
      <path d="m46 71 4 17m9-17 2 17m11-17v17m13-17-2 17m15-17-4 17" strokeWidth="5"/>
      <path d="m72 55 34-37" strokeWidth="10"/>
      <path d="m72 55 34-37" strokeWidth="4" stroke={paper}/>
      <circle cx="72" cy="55" r="5" fill={ink}/>
    </g>
  );
}

// Key by topic, since the order depends on the chosen learner profile.
const topics = {
  1: ['wallet', Wallet], 2: ['target', Goal], 3: ['shield', Risk],
  4: ['compound', Growth], 5: ['basket', Basket],
};

export function LessonArt({ id, cover = false }) {
  const pattern = useId();
  const [name, Drawing] = topics[id];
  return (
    <span className={cover ? 'cover' : 'lesson-art'} data-art={id} aria-hidden="true">
      <svg data-icon={name} viewBox="0 0 144 120" fill={paper} stroke={ink}
        strokeWidth={cover ? 3.2 : 4.2} strokeLinecap="round" strokeLinejoin="round">
        {cover && <defs>
          <pattern id={pattern} patternUnits="userSpaceOnUse" width="3.8" height="3.8" patternTransform="rotate(30)">
            <circle cx="1.9" cy="1.9" r=".91" fill={ink} stroke="none"/>
          </pattern>
        </defs>}
        <Drawing full={cover} shade={cover ? `url(#${pattern})` : 'none'} />
      </svg>
    </span>
  );
}
