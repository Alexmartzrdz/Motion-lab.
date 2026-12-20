import React from "react";

export function Person({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
  walk = 1,
  lean = 0,
  emotion = "normal",
  shirt = "#FFB347",
  direction = 1
}) {
  const step = Math.sin(frame * 0.22) * 28 * walk;
  const bounce = Math.abs(Math.sin(frame * 0.22)) * 5 * walk;
  const scared = emotion === "scared";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * direction} ${scale})`}>
      <ellipse cx="0" cy="0" rx="43" ry="10" fill="#182D40" opacity=".2"/>
      <g transform={`translate(0 ${-bounce}) rotate(${lean} 0 -65)`}>

        {[-1, 1].map((side) => (
          <g key={side}
             transform={`translate(${side * 14} -70) rotate(${step * side})`}>
            <rect x="-10" y="0" width="20" height="40"
                  rx="9" fill="#354B68"/>
            <g transform={`translate(0 35) rotate(${Math.max(0, step * side) * .65})`}>
              <rect x="-9" y="0" width="18" height="28"
                    rx="8" fill="#354B68"/>
              <rect x="-11" y="23" width="31" height="13"
                    rx="6" fill="#263244"/>
            </g>
          </g>
        ))}

        <rect x="-32" y="-143" width="64" height="80"
              rx="22" fill={shirt} />

        <path d="M-25 -132 Q-31 -95 -22 -74"
              fill="none" stroke="#000" opacity=".08" strokeWidth="8"/>

        {[-1, 1].map((side) => (
          <g key={side}
             transform={`translate(${side * 28} -130) rotate(${scared ? side * -115 : -step * side})`}>
            <rect x="-10" y="0" width="20" height="35"
                  rx="9" fill={shirt}/>
            <g transform="translate(0 30) rotate(-18)">
              <rect x="-8" y="0" width="16" height="27"
                    rx="8" fill="#E9AD83"/>
              <circle cy="26" r="10" fill="#E9AD83"/>
            </g>
          </g>
        ))}

        <rect x="-10" y="-158" width="20" height="25"
              rx="8" fill="#D99771"/>

        <circle cy="-183" r="35" fill="#F1BD94"/>
        <circle cx="-33" cy="-182" r="7" fill="#E9AD83"/>
        <circle cx="33" cy="-182" r="7" fill="#E9AD83"/>

        <path d="M-35 -182 Q-44 -224 0 -225 Q43 -225 35 -180 L22 -204 Q0 -193 -25 -207 Z"
              fill="#40312D"/>

        {[-1, 1].map(side => (
          <g key={side} transform={`translate(${side * 12} -185)`}>
            <ellipse rx="8" ry={scared ? 11 : 7} fill="white"/>
            <circle cx="2" cy="1" r="4" fill="#27323C"/>
            <path d={scared ? "M-8 -16 L8 -12" : "M-8 -12 Q0 -16 8 -12"}
                  fill="none" stroke="#40312D" strokeWidth="3"
                  strokeLinecap="round"/>
          </g>
        ))}

        {scared ? (
          <ellipse cy="-165" rx="8" ry="10" fill="#703E39"/>
        ) : (
          <path d="M-9 -166 Q0 -156 9 -166"
                fill="none" stroke="#A75D50"
                strokeWidth="3" strokeLinecap="round"/>
        )}
      </g>
    </g>
  );
}

export function Tree({
  x = 0,
  y = 0,
  scale = 1,
  wind = 0,
  frame = 0
}) {
  const bend = wind * 65 + Math.sin(frame * .13) * 6;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse rx="58" ry="13" fill="#183B30" opacity=".2"/>

      <path
        d={`M-12 0 Q-8 -90 ${bend - 10} -165
            L${bend + 10} -165 Q15 -80 14 0 Z`}
        fill="#91603D"
      />

      <g transform={`translate(${bend} -170) rotate(${wind * 22})`}>
        <ellipse cx="-37" cy="8" rx="48" ry="45" fill="#27865C"/>
        <ellipse cx="38" cy="8" rx="48" ry="45" fill="#27865C"/>
        <ellipse cy="-33" rx="62" ry="60" fill="#36A66C"/>
        <ellipse cx="-22" cy="-46" rx="32" ry="30" fill="#66C786"/>
        <ellipse cx="35" cy="-15" rx="30" ry="28" fill="#4DB77B"/>
      </g>
    </g>
  );
}

export function Car({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
  speed = 1,
  color = "#E85C50",
  direction = 1,
  tilt = 0
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * direction} ${scale})`}>
      <ellipse rx="105" ry="15" fill="#152536" opacity=".25"/>

      <g transform={`rotate(${tilt})`}>
        <path d="M-105 -30 L-100 -65 L-55 -76
                 L-30 -112 L45 -112 L80 -75
                 L110 -60 L115 -30 Z"
              fill={color} stroke="#273748" strokeWidth="3"/>

        <path d="M-42 -77 L-21 -101 L10 -101 L10 -77 Z"
              fill="#B8E4F3"/>
        <path d="M20 -101 L40 -101 L66 -77 L20 -77 Z"
              fill="#92C7DF"/>

        <path d="M-91 -48 L102 -48"
              stroke="white" strokeWidth="4" opacity=".3"/>

        <rect x="97" y="-62" width="16" height="13"
              rx="5" fill="#FFF2B1"/>
        <rect x="-105" y="-60" width="12" height="13"
              rx="4" fill="#FF3232"/>

        {[-65, 70].map((wheel) => (
          <g key={wheel}
             transform={`translate(${wheel} -26) rotate(${frame * speed * 12})`}>
            <circle r="25" fill="#27313D"/>
            <circle r="15" fill="#A7B7C4"/>
            {[0, 90, 180, 270].map(angle => (
              <rect key={angle}
                    x="-3" y="-13" width="6" height="12"
                    rx="2" fill="#566675"
                    transform={`rotate(${angle})`}/>
            ))}
            <circle r="5" fill="#DCE5EA"/>
          </g>
        ))}
      </g>
    </g>
  );
}

export function Building({
  x = 0,
  y = 0,
  width = 160,
  height = 300,
  depth = 40,
  color = "#E7C8A3",
  sideColor = "#B99B80",
  roofColor = "#F2DCC0"
}) {
  const floors = Math.max(1, Math.floor((height - 35) / 65));
  const columns = Math.max(1, Math.floor(width / 48));

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 L${width + depth + 35} 0
                L${width + depth + 70} 20 L35 20 Z`}
            fill="#223B4B" opacity=".12"/>

      <rect y={-height} width={width} height={height}
            fill={color}/>

      <path d={`M${width} 0 L${width + depth} -25
                L${width + depth} ${-height - 25}
                L${width} ${-height} Z`}
            fill={sideColor}/>

      <path d={`M0 ${-height} L${depth} ${-height - 25}
                L${width + depth} ${-height - 25}
                L${width} ${-height} Z`}
            fill={roofColor}/>

      {Array.from({ length: floors }, (_, row) =>
        Array.from({ length: columns }, (_, col) => {
          const wx = (col + .5) * width / columns - 14;
          const wy = -height + 22 + row * 65;

          return (
            <g key={`${row}-${col}`} transform={`translate(${wx} ${wy})`}>
              <rect x="-3" y="-3" width="34" height="43"
                    rx="3" fill="#FFFFFF" opacity=".65"/>
              <rect width="28" height="37" rx="2" fill="#6596AE"/>
              <path d="M0 0 L28 0 L0 29 Z" fill="#C5E8F5" opacity=".6"/>
              <path d="M14 0 V37 M0 18 H28"
                    stroke="#E2EAF0" strokeWidth="2"/>
            </g>
          );
        })
      )}

      <rect x={width / 2 - 18} y="-45" width="36"
            height="45" rx="3" fill="#526878"/>
    </g>
  );
}

export function FlyingObject({
  x = 0,
  y = 0,
  frame = 0,
  speed = 1,
  type = "paper"
}) {
  return (
    <g transform={`translate(${x + frame * speed} ${y + Math.sin(frame * .15) * 25}) rotate(${frame * 5})`}>
      {type === "paper" ? (
        <g>
          <path d="M-18 -23 L18 -20 L15 23 L-20 18 Z"
                fill="#FFF9E9" stroke="#A9B4B9" strokeWidth="2"/>
          {[0, 1, 2].map(i => (
            <path key={i} d={`M-11 ${-10 + i * 8} H10`}
                  stroke="#98A9B3" strokeWidth="2"/>
          ))}
        </g>
      ) : (
        <g>
          <path d="M-13 -23 H13 L9 23 H-9 Z"
                fill="#E9B963"/>
          <rect x="-16" y="-26" width="32" height="7"
                rx="3" fill="#FAF5E7"/>
          <rect x="-11" y="-5" width="22" height="17"
                rx="2" fill="#8D6344"/>
        </g>
      )}
    </g>
  );
}

export function Impact({
  x = 0,
  y = 0,
  progress = 0,
  color = "#FFE18A"
}) {
  const p = Math.max(0, Math.min(1, progress));

  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - p}>
      <circle r={20 + p * 170}
              fill="none" stroke={color} strokeWidth={12 * (1 - p)}/>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i}
              d={`M0 ${-25 - p * 100} L0 ${-65 - p * 180}`}
              stroke={color} strokeWidth="8"
              strokeLinecap="round"
              transform={`rotate(${i * 30})`}/>
      ))}
    </g>
  );
}
