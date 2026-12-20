
import React from "react";

export function Building({ x, y, w, h, color }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon
        points={`0,0 42,-28 ${w + 42},-28 ${w},0`}
        fill="#dbe4eb"
      />
      <polygon
        points={`${w},0 ${w + 42},-28 ${w + 42},${h - 28} ${w},${h}`}
        fill="#526678"
      />
      <rect
        width={w}
        height={h}
        fill={color}
        stroke="#34495e"
        strokeWidth="4"
      />

      {Array.from({
        length: Math.floor(h / 65)
      }).map((_, row) =>
        Array.from({
          length: Math.floor(w / 48)
        }).map((_, col) => (
          <g key={`${row}-${col}`}>
            <rect
              x={12 + col * 48}
              y={18 + row * 65}
              width="30"
              height="42"
              rx="3"
              fill="#38566d"
            />
            <rect
              x={16 + col * 48}
              y={22 + row * 65}
              width="22"
              height="34"
              fill="#a9dced"
            />
            <path
              d={`M${18 + col * 48} ${48 + row * 65}
              l17 -22`}
              stroke="white"
              strokeWidth="4"
              opacity=".4"
            />
          </g>
        ))
      )}

      <rect
        x={w / 2 - 25}
        y={h - 65}
        width="50"
        height="65"
        rx="3"
        fill="#354b5c"
      />
    </g>
  );
}

export function Tree({ x, y, frame, wind = 0, scale = 1 }) {
  const bend =
    Math.sin(frame * 0.16 + x) * 4 + wind * 38;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cx="15"
        cy="8"
        rx="62"
        ry="16"
        fill="#203b28"
        opacity=".2"
      />

      <g transform={`rotate(${bend} 0 0)`}>
        <path
          d="M-13 0 Q-8 -65 -5 -135 L12 -135 Q8 -60 15 0Z"
          fill="#87583a"
          stroke="#65422e"
          strokeWidth="4"
        />

        <path
          d="M0 -80 L-42 -125 M4 -90 L43 -148"
          stroke="#87583a"
          strokeWidth="12"
          strokeLinecap="round"
        />

        <circle cx="-38" cy="-145" r="49" fill="#43894b" />
        <circle cx="38" cy="-150" r="48" fill="#43894b" />
        <circle cx="0" cy="-185" r="62" fill="#57a85a" />
        <circle cx="-20" cy="-202" r="34" fill="#79bf65" />
      </g>
    </g>
  );
}

export function Car({
  x,
  y,
  frame,
  color = "#e85542",
  scale = 1,
  speed = 1
}) {
  const wheelRotation = frame * 14 * speed;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cx="0"
        cy="34"
        rx="116"
        ry="20"
        fill="#18212b"
        opacity=".28"
      />

      <path
        d="M-110 0 L-85 -22 L-55 -25
        L-25 -70 L53 -70 L90 -24
        L112 -12 L112 25 L-110 25Z"
        fill={color}
        stroke="#493d40"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <path
        d="M-43 -27 L-17 -61 H13 V-27Z"
        fill="#a9dfef"
        stroke="#455d6b"
        strokeWidth="3"
      />

      <path
        d="M23 -61 H48 L76 -27 H23Z"
        fill="#a9dfef"
        stroke="#455d6b"
        strokeWidth="3"
      />

      <path
        d="M18 -22 V22"
        stroke="#000"
        strokeOpacity=".2"
        strokeWidth="3"
      />

      <rect
        x="28"
        y="-12"
        width="16"
        height="5"
        rx="2"
        fill="#454545"
      />

      <rect
        x="93"
        y="-5"
        width="18"
        height="12"
        rx="4"
        fill="#fff3a1"
      />

      <rect
        x="-109"
        y="-4"
        width="14"
        height="12"
        rx="3"
        fill="#a82929"
      />

      {[-65, 67].map((wx, i) => (
        <g
          key={i}
          transform={`translate(${wx} 25) rotate(${wheelRotation})`}
        >
          <circle r="23" fill="#29323a" />
          <circle r="14" fill="#aab4bd" />
          {[0, 60, 120].map(a => (
            <line
              key={a}
              x1="-12"
              y1="0"
              x2="12"
              y2="0"
              stroke="#596570"
              strokeWidth="4"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="4" fill="#dce1e6" />
        </g>
      ))}
    </g>
  );
}

export function Person({
  x,
  y,
  frame,
  scale = 1,
  wind = 0,
  shirt = "#e6a23b"
}) {
  const stride = Math.sin(frame * 0.22) * 26;
  const bounce = Math.abs(Math.sin(frame * 0.22)) * 5;
  const lean = wind * 27;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cx="0"
        cy="4"
        rx="34"
        ry="9"
        fill="#24303a"
        opacity=".23"
      />

      <g transform={`translate(0 ${-bounce}) rotate(${lean} 0 0)`}>
        <g transform={`rotate(${stride} -12 -62)`}>
          <path
            d="M-12 -62 L-12 -32 L-14 -5"
            fill="none"
            stroke="#354b65"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <rect
            x="-23"
            y="-12"
            width="28"
            height="13"
            rx="6"
            fill="#26313a"
          />
        </g>

        <g transform={`rotate(${-stride} 12 -62)`}>
          <path
            d="M12 -62 L12 -32 L14 -5"
            fill="none"
            stroke="#435b75"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <rect
            x="5"
            y="-12"
            width="28"
            height="13"
            rx="6"
            fill="#26313a"
          />
        </g>

        <rect
          x="-25"
          y="-122"
          width="50"
          height="67"
          rx="16"
          fill={shirt}
          stroke="#544c43"
          strokeWidth="3"
        />

        <g transform={`rotate(${-stride - wind * 50} -23 -111)`}>
          <path
            d="M-23 -111 L-34 -82 L-30 -65"
            fill="none"
            stroke="#edb88b"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        <g transform={`rotate(${stride + wind * 65} 23 -111)`}>
          <path
            d="M23 -111 L34 -82 L30 -65"
            fill="none"
            stroke="#edb88b"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        <rect
          x="-9"
          y="-137"
          width="18"
          height="20"
          rx="6"
          fill="#d99e74"
        />

        <circle
          cx="0"
          cy="-158"
          r="30"
          fill="#edb88b"
          stroke="#8c6046"
          strokeWidth="3"
        />

        <path
          d="M-29 -159 Q-39 -198 4 -190
          Q38 -187 29 -153
          L18 -171 Q-4 -160 -29 -159Z"
          fill="#45332e"
        />

        <ellipse cx="-10" cy="-155" rx="3.5" ry="5" fill="#292d32" />
        <ellipse cx="12" cy="-155" rx="3.5" ry="5" fill="#292d32" />

        {wind > 0.25 ? (
          <ellipse
            cx="2"
            cy="-139"
            rx="7"
            ry="9"
            fill="#663b35"
          />
        ) : (
          <path
            d="M-8 -140 Q2 -130 12 -140"
            fill="none"
            stroke="#663b35"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
}

export function StreetLamp({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse rx="23" ry="7" fill="#26313a" opacity=".2" />
      <path
        d="M0 0 V-240 Q0 -265 30 -265 H55"
        stroke="#52636c"
        strokeWidth="10"
        fill="none"
      />
      <rect
        x="35"
        y="-274"
        width="54"
        height="18"
        rx="9"
        fill="#455a64"
      />
      <rect
        x="42"
        y="-259"
        width="39"
        height="6"
        rx="3"
        fill="#fff4b3"
      />
    </g>
  );
}

export default function SceneWorld({
  frame = 0,
  wind = 0,
  camera = 1
}) {
  const carX = ((frame * 6 + 300) % 1550) - 220;
  const personX = 180 + frame * 1.4 + wind * 85;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="worldSky" x2="0" y2="1">
          <stop offset="0%" stopColor="#65b8e6" />
          <stop offset="100%" stopColor="#e1f5ff" />
        </linearGradient>
      </defs>

      <rect
        width="1080"
        height="1920"
        fill="url(#worldSky)"
      />

      <g transform={`translate(540 960) scale(${camera}) translate(-540 -960)`}>

        {/* Nubes y fondo distante */}
        {[0, 1, 2, 3].map(i => (
          <g
            key={i}
            transform={`translate(${((i * 340 + frame * .6) % 1450) - 180} ${320 + i * 65})`}
            fill="white"
            opacity=".8"
          >
            <ellipse rx="100" ry="30" />
            <circle cx="-30" cy="-22" r="42" />
            <circle cx="35" cy="-15" r="35" />
          </g>
        ))}

        <path
          d="M-300 950 Q100 520 430 880
          Q700 550 1400 950 V1920 H-300Z"
          fill="#94b9a4"
        />

        <g opacity=".55">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={i * 135 - 100}
              y={680 - (i % 4) * 75}
              width="110"
              height={430 + (i % 4) * 75}
              fill="#7798ac"
            />
          ))}
        </g>

        {/* Suelo y edificios */}
        <rect
          x="-500"
          y="1080"
          width="2080"
          height="1000"
          fill="#8bb96b"
        />

        <Building x={-100} y={700} w={260} h={470} color="#e2aa72" />
        <Building x={190} y={570} w={235} h={600} color="#a9c5d7" />
        <Building x={465} y={770} w={250} h={400} color="#ead1a2" />
        <Building x={765} y={630} w={280} h={540} color="#d58e77" />

        {/* Banqueta posterior */}
        <rect x="-500" y="1165" width="2080" height="125" fill="#c8c5bb" />
        <rect x="-500" y="1280" width="2080" height="18" fill="#e9e4d9" />

        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1={i * 115 - 450}
            y1="1165"
            x2={i * 115 - 450}
            y2="1280"
            stroke="#a9a79f"
            strokeWidth="3"
          />
        ))}

        <Tree x={105} y={1230} frame={frame} wind={wind} scale={1.3} />
        <Tree x={740} y={1230} frame={frame} wind={wind} scale={1.15} />

        <StreetLamp x={420} y={1260} />
        <StreetLamp x={970} y={1260} />

        <Person
          x={personX}
          y={1255}
          frame={frame}
          scale={.95}
          wind={wind}
        />

        <Person
          x={850 - frame * .8 + wind * 65}
          y={1260}
          frame={frame + 12}
          scale={.9}
          wind={wind}
          shirt="#4285b5"
        />

        {/* Calle */}
        <rect x="-500" y="1298" width="2080" height="340" fill="#626c76" />

        <path
          d="M-500 1460 H1580"
          stroke="#f7d777"
          strokeWidth="9"
          strokeDasharray="95 60"
        />

        <Car
          x={carX}
          y={1385}
          frame={frame}
          scale={.85}
          color="#428bc7"
        />

        <Car
          x={1250 - ((frame * 8) % 1550)}
          y={1540}
          frame={frame}
          scale={1.2}
          speed={-1}
          color="#e85542"
        />

        {/* Primer plano */}
        <rect x="-500" y="1638" width="2080" height="145" fill="#d4d0c5" />
        <rect x="-500" y="1783" width="2080" height="400" fill="#75a65b" />

        <Tree
          x={90}
          y={1840}
          frame={frame}
          wind={wind}
          scale={2.15}
        />

        <Tree
          x={1040}
          y={1840}
          frame={frame}
          wind={wind}
          scale={2.1}
        />

        <Person
          x={490 + wind * 180}
          y={1740}
          frame={frame}
          scale={1.6}
          wind={wind}
          shirt="#dd6650"
        />

        {/* Hojas desplazadas por el viento */}
        {wind > 0 && Array.from({ length: 35 }).map((_, i) => {
          const lx =
            ((i * 173 + frame * (3 + wind * 19)) % 1400) - 160;

          const ly =
            800 + ((i * 93) % 950)
            + Math.sin(frame * .12 + i) * 45;

          return (
            <g
              key={i}
              transform={`translate(${lx} ${ly}) rotate(${frame * 7 + i * 30})`}
              opacity={Math.min(1, wind * 1.5)}
            >
              <path
                d="M-12 0 Q0 -16 12 0 Q0 13 -12 0Z"
                fill={i % 2 ? "#79a44b" : "#bd944d"}
              />
              <path
                d="M-10 0 H10"
                stroke="#657a38"
                strokeWidth="2"
              />
            </g>
          );
        })}

      </g>
    </svg>
  );
}
