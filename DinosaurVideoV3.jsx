
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
};

const range = n => Array.from({ length: n }, (_, i) => i);

const random = n => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function Dino({ x, y, scale = 1, time = 0, color = "#568d57" }) {
  const walk = Math.sin(time * 7) * 18;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="112" rx="165" ry="15"
        fill="#153e35" opacity=".2"/>

      <path d="M-100 0 Q-220 -5 -290 -90
        Q-250 30 -90 35Z" fill={color}/>

      <g transform={`rotate(${walk} -65 20)`}>
        <rect x="-90" y="15" width="40" height="100"
          rx="16" fill="#365f45"/>
      </g>

      <g transform={`rotate(${-walk} 70 20)`}>
        <rect x="50" y="15" width="40" height="100"
          rx="16" fill="#365f45"/>
      </g>

      <ellipse rx="130" ry="73" fill={color}/>

      <path d="M55 -25 Q110 -100 110 -205
        Q135 -240 160 -210
        Q170 -90 115 20Z" fill={color}/>

      <rect x="112" y="-235" width="105" height="56"
        rx="26" fill={color}/>

      <circle cx="188" cy="-216" r="12" fill="#fff"/>
      <circle cx="192" cy="-216" r="6" fill="#152c28"/>

      <path d="M184 -192 Q198 -187 211 -196"
        stroke="#284b37" strokeWidth="4"
        fill="none" strokeLinecap="round"/>

      <ellipse cy="23" rx="93" ry="37"
        fill="#d0d99a" opacity=".55"/>

      {range(6).map(i => (
        <circle key={i}
          cx={-85 + i * 29}
          cy={-40 + Math.sin(i) * 10}
          r="11" fill="#305e42" opacity=".4"/>
      ))}

      <g transform={`rotate(${-walk} -40 20)`}>
        <rect x="-65" y="15" width="43" height="100"
          rx="16" fill={color}/>
      </g>

      <g transform={`rotate(${walk} 85 20)`}>
        <rect x="65" y="15" width="43" height="100"
          rx="16" fill={color}/>
      </g>
    </g>
  );
}

function Rock({ x, y, size, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y})
      rotate(${angle}) scale(${size / 100})`}>
      <polygon
        points="-95,-30 -60,-90 20,-100 85,-55
                100,25 45,95 -45,85 -100,30"
        fill="#ad8067" stroke="#513e3a" strokeWidth="5"/>
      <polygon points="-60,-90 20,-100 0,-10 -95,-30"
        fill="#d4a68a"/>
      <polygon points="0,-10 85,-55 100,25 45,95"
        fill="#785747"/>
      <polygon points="-95,-30 0,-10 45,95 -45,85"
        fill="#99705b"/>
      <ellipse cx="-40" cy="20" rx="19" ry="13"
        fill="#634c43"/>
      <ellipse cx="38" cy="-42" rx="22" ry="15"
        fill="#8b6250"/>
    </g>
  );
}

function Earth({ x, y, size, dark = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 300})`}>
      <circle r="320" fill="#83d8e4" opacity=".25"/>
      <circle r="300" fill={dark ? "#425965" : "#329ecb"}/>
      <clipPath id="earthV3Clip">
        <circle r="300"/>
      </clipPath>

      <g clipPath="url(#earthV3Clip)"
        fill={dark ? "#59675a" : "#79bc78"}>
        <path d="M-320 -200 L-180 -230 -90 -160
          -130 -70 -60 10 -100 110 -180 60
          -220 -40 -320 -60Z"/>
        <path d="M-80 70 L30 100 70 180
          -10 300 -90 220Z"/>
        <path d="M40 -210 L180 -250 320 -140
          270 -10 160 30 80 -50 20 -90Z"/>
        <path d="M70 30 L190 65 150 210
          70 250 15 140Z"/>
        <path d="M200 180 L310 150 330 260
          230 280Z"/>
      </g>

      <ellipse cx="-85" cy="-110" rx="140" ry="35"
        fill="white" opacity=".13"/>
    </g>
  );
}

export default function DinosaurVideoV3() {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const scene = t < 3 ? 0 : t < 5 ? 1 : t < 8 ? 2 : 3;
  const start = [0, 90, 150, 240][scene];
  const local = frame - start;

  const pop = spring({
    frame: local,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  const title = [
    "Hace 66 millones de años",
    "Una roca gigantesca",
    "Un impacto devastador",
    "El mundo cambió para siempre"
  ][scene];

  const subtitle = [
    "La Tierra era el hogar de los dinosaurios.",
    "El asteroide medía unos 10 km.",
    "Chicxulub, en el actual México.",
    "Desapareció cerca del 75% de las especies."
  ][scene];

  const colors = ["#e7efd8", "#e9e5f4", "#14283f", "#e8e0d3"];

  const hit = interpolate(t, [5, 6.4], [0, 1], clamp);
  const shock = interpolate(t, [6.4, 8], [0, 850], clamp);

  return (
    <AbsoluteFill style={{
      background: colors[scene],
      fontFamily: "Arial, sans-serif",
      overflow: "hidden",
    }}>
      <svg viewBox="0 0 1080 1920"
        width="100%" height="100%">

        <defs>
          <pattern id="dotsV3" width="48" height="48"
            patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2"
              fill="#34536a" opacity=".13"/>
          </pattern>

          <radialGradient id="impactV3">
            <stop stopColor="#fff9c5"/>
            <stop offset=".35" stopColor="#ffd05d"/>
            <stop offset=".7" stopColor="#ff773d"/>
            <stop offset="1" stopColor="#ff773d" stopOpacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1080" height="1920"
          fill={colors[scene]}/>
        <rect width="1080" height="1920"
          fill="url(#dotsV3)"/>

        {scene === 0 && (
          <>
            <circle cx="835" cy="670" r="110"
              fill="#f6c65f"/>

            {range(4).map(i => (
              <g key={i}
                transform={`translate(${i * 320 - 80 + t * 20}
                  ${600 + i % 2 * 100})`}>
                <rect width="210" height="50" rx="25"
                  fill="white" opacity=".7"/>
                <circle cx="90" cy="-15" r="48"
                  fill="white" opacity=".7"/>
              </g>
            ))}

            <path d="M0 1150 L250 820 520 1150
              800 800 1080 1150 V1600 H0Z"
              fill="#b2cfa5"/>

            <path d="M0 1240 Q300 1000 600 1230
              T1080 1170 V1600 H0Z"
              fill="#8bb47d"/>

            <rect y="1400" width="1080" height="250"
              fill="#6c9c66"/>

            {range(8).map(i => (
              <g key={i}
                transform={`translate(${i * 155 - 30} 1400)
                rotate(${Math.sin(t * 2 + i) * 3})`}>
                <rect x="-13" y="-220" width="26"
                  height="230" rx="12" fill="#765d46"/>
                <ellipse cy="-220" rx="95" ry="60"
                  fill="#4d875c"/>
                <ellipse cx="-35" cy="-260" rx="60"
                  ry="55" fill="#609b68"/>
              </g>
            ))}

            <Dino x={220 + t * 35} y={1240}
              scale={.7} time={t + 1} color="#65965f"/>

            <Dino x={570 + t * 45} y={1430}
              scale={1.25} time={t} color="#467c54"/>

            <g transform={`translate(540 470) scale(${pop})`}>
              <rect x="-330" y="-95" width="660"
                height="190" rx="40" fill="#244b40"/>
              <text y="25" textAnchor="middle"
                fontSize="105" fontWeight="900" fill="#fff">
                66 MILLONES
              </text>
              <text y="65" textAnchor="middle"
                fontSize="30" letterSpacing="5" fill="#b9e3bd">
                DE AÑOS ATRÁS
              </text>
            </g>
          </>
        )}

        {scene === 1 && (
          <>
            <g transform={`translate(540 760) scale(${pop})`}>
              <Rock x={0} y={0} size={260} angle={local * .7}/>
            </g>

            <line x1="260" y1="1080" x2="820" y2="1080"
              stroke="#443b62" strokeWidth="6"/>
            <path d="M260 1050 V1110 M820 1050 V1110"
              stroke="#443b62" strokeWidth="6"/>

            <rect x="335" y="1035" width="410" height="95"
              rx="45" fill="#443b62"/>

            <text x="540" y="1100" textAnchor="middle"
              fontSize="66" fontWeight="900" fill="white">
              10 KM
            </text>

            <path d="M150 1460 L480 980 L830 1460Z"
              fill="#9a98ad" opacity=".5"/>

            <path d="M480 980 L385 1120 470 1090
              540 1130Z" fill="white" opacity=".8"/>

            <line x1="150" y1="1460" x2="930" y2="1460"
              stroke="#443b62" strokeWidth="4"
              strokeDasharray="14 12"/>

            <rect x="230" y="1485" width="620" height="70"
              rx="35" fill="#fff"/>

            <text x="540" y="1532" textAnchor="middle"
              fontSize="35" fontWeight="700" fill="#443b62">
              Comparable a una gran montaña
            </text>
          </>
        )}

        {scene === 2 && (
          <>
            {range(65).map(i => (
              <circle key={i}
                cx={random(i + 10) * 1080}
                cy={random(i + 100) * 1920}
                r={2 + random(i + 200) * 3}
                fill="#fff" opacity=".6"/>
            ))}

            <Earth x={500} y={1160} size={390}/>

            {t < 6.4 && (
              <g transform={`translate(${1050 - hit * 280}
                ${350 + hit * 520})`}>
                <path d="M-40 40 L180 -240 40 -40Z"
                  fill="#ff9c43"/>
                <path d="M-20 20 L100 -140 20 -20Z"
                  fill="#ffdb7a"/>
                <Rock x={0} y={0} size={70} angle={local * 2}/>
              </g>
            )}

            {t >= 6.4 && (
              <>
                <circle cx="770" cy="870"
                  r={90 + shock * .7}
                  fill="url(#impactV3)"/>

                {range(3).map(i => (
                  <circle key={i}
                    cx="770" cy="870"
                    r={Math.max(0, shock - i * 140)}
                    fill="none"
                    stroke="#ffbc68"
                    strokeWidth="12"
                    opacity={Math.max(0, 1 - shock / 900)}/>
                ))}

                {range(35).map(i => {
                  const angle = random(i + 3) * Math.PI * 2;
                  const distance = shock * random(i + 90);
                  return (
                    <circle key={i}
                      cx={770 + Math.cos(angle) * distance}
                      cy={870 + Math.sin(angle) * distance}
                      r={4 + random(i + 150) * 10}
                      fill="#ffbd69"/>
                  );
                })}

                <rect x="130" y="460" width="430" height="100"
                  rx="24" fill="#f6c56d"/>

                <text x="345" y="525" textAnchor="middle"
                  fontSize="43" fontWeight="900" fill="#14283f">
                  ¡IMPACTO!
                </text>

                <path d="M560 510 L770 870"
                  stroke="#f6c56d" strokeWidth="5"
                  strokeDasharray="12 10"/>
              </>
            )}
          </>
        )}

        {scene === 3 && (
          <>
            <Earth x={540} y={850} size={320} dark/>

            {range(35).map(i => (
              <ellipse key={i}
                cx={(random(i + 10) * 1080 + local * 3) % 1080}
                cy={570 + random(i + 60) * 600}
                rx={40 + random(i + 100) * 80}
                ry="18" fill="#b0a89c" opacity=".17"/>
            ))}

            <g transform={`translate(540 1320) scale(${pop})`}>
              <text textAnchor="middle"
                fontSize="240" fontWeight="900" fill="#a64e3e">
                {Math.round(interpolate(
                  local, [0, 40], [0, 75], clamp
                ))}%
              </text>
              <text y="70" textAnchor="middle"
                fontSize="39" fontWeight="800" fill="#51473d">
                DE LAS ESPECIES
              </text>
            </g>

            {range(20).map(i => (
              <rect key={i}
                x={165 + i % 10 * 77}
                y={1440 + Math.floor(i / 10) * 65}
                width="60" height="48" rx="12"
                fill={i < 15 ? "#a64e3e" : "#77916c"}
                opacity={local > i * 2 ? 1 : .15}/>
            ))}
          </>
        )}
      </svg>

      <div style={{
        position: "absolute",
        top: 85,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "space-between",
        color: scene === 2 ? "#fff" : "#263e39",
        fontSize: 28,
        fontWeight: 800,
        letterSpacing: 4,
      }}>
        <span>MOTION LAB</span>
        <span>0{scene + 1}/04</span>
      </div>

      <div style={{
        position: "absolute",
        top: 200,
        left: 55,
        right: 55,
        textAlign: "center",
        color: scene === 2 ? "#fff" : "#203b37",
        fontSize: 72,
        lineHeight: 1.08,
        fontWeight: 900,
        transform: `translateY(${(1 - pop) * 65}px)`,
      }}>
        {title}
      </div>

      <div style={{
        position: "absolute",
        bottom: 150,
        left: 60,
        right: 60,
        padding: "26px 35px",
        background: scene === 2 ? "#ffffff" : "#203b37",
        color: scene === 2 ? "#14283f" : "#fff",
        borderRadius: 30,
        textAlign: "center",
        fontSize: 39,
        fontWeight: 700,
        lineHeight: 1.3,
        opacity: interpolate(local, [0, 8], [0, 1], clamp),
      }}>
        {subtitle}
      </div>

      <div style={{
        position: "absolute",
        bottom: 75,
        left: 60,
        right: 60,
        display: "flex",
        gap: 12,
      }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{
            flex: 1,
            height: 9,
            borderRadius: 10,
            background: i <= scene ? "#e7ad52" : "#88888840",
          }}/>
        ))}
      </div>

      <AbsoluteFill style={{
        background: colors[scene],
        opacity: interpolate(local, [0, 5], [1, 0], clamp),
        pointerEvents: "none",
      }}/>
    </AbsoluteFill>
  );
}
