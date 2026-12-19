
import React from "react";

const outline = "#183746";

export function Earth({ frame = 0, x = 540, y = 850, scale = 1 }) {
  const rotation = Math.sin(frame * 0.025) * 12;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="205" rx="205" ry="34"
        fill="#061B2B" opacity=".22"/>

      <circle r="190" fill="#164E86"/>
      <circle r="181" fill="#258FD0"/>

      <g transform={`rotate(${rotation})`}>
        <path d="M-115 -110 Q-70 -160 -20 -125
          L-5 -85 -50 -55 -65 -10 -115 5
          -145 -35Z"
          fill="#63B96D" stroke="#287C58" strokeWidth="7"/>

        <path d="M-45 5 Q15 -30 70 -5
          L100 45 70 100 35 145
          -10 105 -25 65Z"
          fill="#63B96D" stroke="#287C58" strokeWidth="7"/>

        <path d="M65 -145 Q125 -155 145 -105
          L120 -65 80 -75 45 -105Z"
          fill="#80C878" stroke="#287C58" strokeWidth="7"/>

        <path d="M-170 55 Q-110 30 -80 70
          L-100 125 -150 130Z"
          fill="#80C878"/>

        <path d="M-160 -15 Q-95 -55 -30 -35
          M-100 150 Q0 170 95 125"
          fill="none" stroke="#A8E6EF"
          strokeWidth="9" opacity=".5"/>
      </g>

      <path d="M-115 -135 Q-55 -185 30 -175"
        stroke="white" strokeWidth="13"
        opacity=".35" fill="none"
        strokeLinecap="round"/>

      <circle cx="-60" cy="-65" r="15"
        fill="white" opacity=".25"/>
    </g>
  );
}

export function Sun({ frame = 0, x = 540, y = 400, scale = 1 }) {
  const pulse = 1 + Math.sin(frame * 0.07) * 0.035;
  const rotation = frame * 0.12;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`rotate(${rotation})`}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i}
            x="-13" y="-145"
            width="26" height="48"
            rx="13" fill="#FFB52E"
            transform={`rotate(${i * 30})`}/>
        ))}
      </g>

      <circle r={105 * pulse}
        fill="#FFB52E"/>

      <circle r={88 * pulse}
        fill="#FFD65A"/>

      <path d="M-48 -15 Q-25 -35 -8 -15
        M15 -15 Q38 -35 55 -15"
        stroke="#A85A24" strokeWidth="10"
        fill="none" strokeLinecap="round"/>

      <path d="M-35 30 Q0 65 38 28"
        stroke="#A85A24" strokeWidth="10"
        fill="none" strokeLinecap="round"/>
    </g>
  );
}

export function Ocean({ frame = 0, y = 1250 }) {
  return (
    <g>
      <path d={`M0 ${y}
        Q180 ${y - 35 + Math.sin(frame*.06)*15} 360 ${y}
        T720 ${y}
        T1080 ${y} V1920 H0Z`}
        fill="#167FA5"/>

      <path d={`M0 ${y+100}
        Q200 ${y+50+Math.sin(frame*.05)*20} 420 ${y+100}
        T850 ${y+100} T1080 ${y+100}
        V1920 H0Z`}
        fill="#096184"/>

      {Array.from({ length: 8 }, (_, i) => {
        const waveX = (i * 190 + frame * (2 + i % 3)) % 1300 - 100;

        return (
          <path key={i}
            d={`M${waveX} ${y+40+i*65}
              q45 -25 90 0 t90 0`}
            fill="none"
            stroke="#9DE8F1"
            strokeWidth="10"
            strokeLinecap="round"
            opacity=".65"/>
        );
      })}
    </g>
  );
}

export function Character({
  frame = 0,
  x = 540,
  y = 1100,
  scale = 1,
  emotion = "happy"
}) {
  const bounce = Math.abs(Math.sin(frame * .09)) * 12;
  const arm = Math.sin(frame * .1) * 20;

  const mouth = emotion === "surprised"
    ? <ellipse cx="0" cy="42" rx="13" ry="19" fill={outline}/>
    : <path d="M-24 30 Q0 65 24 30"
        stroke={outline} strokeWidth="8"
        fill="none" strokeLinecap="round"/>;

  return (
    <g transform={`translate(${x} ${y-bounce}) scale(${scale})`}>
      <ellipse cy="270" rx="85" ry="18"
        fill="#102E40" opacity=".2"/>

      <g transform={`rotate(${arm} -55 105)`}>
        <path d="M-55 105 Q-115 150 -105 220"
          stroke="#F2B18B" strokeWidth="28"
          strokeLinecap="round" fill="none"/>
      </g>

      <g transform={`rotate(${-arm} 55 105)`}>
        <path d="M55 105 Q115 150 105 220"
          stroke="#F2B18B" strokeWidth="28"
          strokeLinecap="round" fill="none"/>
      </g>

      <path d="M-55 125 L-70 255
        Q0 285 70 255 L55 125Z"
        fill="#4D79D8" stroke={outline}
        strokeWidth="8"/>

      <path d="M-40 250 L-45 315
        M40 250 L45 315"
        stroke="#283D55" strokeWidth="25"
        strokeLinecap="round"/>

      <path d="M-70 315 L-25 315
        M25 315 L70 315"
        stroke="#F0F3F5" strokeWidth="23"
        strokeLinecap="round"/>

      <circle cy="30" r="91"
        fill="#F2B18B"
        stroke={outline} strokeWidth="8"/>

      <path d="M-83 0 Q-75 -100 5 -83
        Q75 -100 88 -10
        Q35 -45 -83 0Z"
        fill="#47332B"/>

      <circle cx="-31" cy="22" r="9" fill={outline}/>
      <circle cx="31" cy="22" r="9" fill={outline}/>

      {mouth}
    </g>
  );
}

export function ImpactBurst({
  frame = 0,
  x = 540,
  y = 850,
  scale = 1
}) {
  const progress = (frame % 50) / 50;
  const size = 80 + progress * 180;
  const opacity = 1 - progress;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={opacity}>
      <path
        d={`M0 ${-size}
        L${size*.2} ${-size*.2}
        L${size} 0
        L${size*.2} ${size*.2}
        L0 ${size}
        L${-size*.2} ${size*.2}
        L${-size} 0
        L${-size*.2} ${-size*.2}Z`}
        fill="#FFD166"
        stroke="#FFF1B8"
        strokeWidth="12"
        strokeLinejoin="round"/>
    </g>
  );
}
