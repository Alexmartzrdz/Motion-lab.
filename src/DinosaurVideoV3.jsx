
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

const Dino = ({ x, y, size = 1, frame, color = "#557B48" }) => {
  const walk = Math.sin(frame * 0.18) * 18;

  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="0" cy="90" rx="150" ry="18" fill="#000" opacity=".15" />
      <path d="M-40 -30 Q-170 -10 -260 -100 Q-200 40 -40 40" fill={color} />
      <g transform={`rotate(${walk} -55 20)`}>
        <path d="M-80 10 L-85 85 L-25 85 L-35 10" fill="#385738" />
      </g>
      <g transform={`rotate(${-walk} 55 20)`}>
        <path d="M30 10 L40 85 L100 85 L80 10" fill={color} />
      </g>
      <ellipse rx="125" ry="70" fill={color} />
      <path d="M65 -20 Q85 -140 145 -155 L185 -100 L115 20" fill={color} />
      <rect x="115" y="-170" width="140" height="85" rx="30" fill={color} />
      <path d="M160 -110 L250 -110" stroke="#263B29" strokeWidth="6" />
      <circle cx="210" cy="-145" r="12" fill="white" />
      <circle cx="214" cy="-145" r="6" fill="#172019" />
      <path d="M100 -5 L145 25 L165 10" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="20" cy="20" rx="75" ry="35" fill="#A6B978" opacity=".45" />
    </g>
  );
};

const Rock = ({ x, y, size = 1, rotation = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size}) rotate(${rotation})`}>
    <path d="M-90 -50 L-40 -105 L40 -95 L100 -30 L80 65 L0 105 L-80 60 Z" fill="#786B65" />
    <path d="M-40 -105 L40 -95 L100 -30 L10 -20 Z" fill="#B2A198" />
    <path d="M10 -20 L100 -30 L80 65 L0 105 Z" fill="#514745" />
    <circle cx="-35" cy="20" r="23" fill="#514745" />
    <circle cx="35" cy="-55" r="13" fill="#786B65" />
  </g>
);

const Earth = ({ x, y, size = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle r="310" fill="#2867A5" opacity=".18" />
    <circle r="285" fill="#428BCB" />
    <path d="M-200 -150 L-100 -230 L20 -170 L-15 -90 L-100 -40 L-145 70 L-220 10 Z" fill="#79AD65" />
    <path d="M-75 50 L20 75 L70 155 L10 250 L-65 175 Z" fill="#79AD65" />
    <path d="M75 -190 L205 -140 L255 -40 L145 0 L80 -75 L20 -100 Z" fill="#79AD65" />
    <path d="M125 70 L235 95 L195 170 L100 140 Z" fill="#79AD65" />
    <path d="M-220 -160 Q0 -300 220 -120" fill="none" stroke="white" strokeWidth="20" opacity=".15" />
  </g>
);

export default function DinosaurVideoV3() {
  const frame = useCurrentFrame();

  const scene =
    frame < 90 ? 0 :
    frame < 150 ? 1 :
    frame < 240 ? 2 : 3;

  const local =
    scene === 0 ? frame :
    scene === 1 ? frame - 90 :
    scene === 2 ? frame - 150 :
    frame - 240;

  const move = (a, b, from, to) =>
    interpolate(local, [a, b], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const captions = [
    "Hace 66 millones de años...",
    "Un asteroide de 10 km se acercaba.",
    "El impacto cambió nuestro planeta.",
    "El 75% de las especies desapareció.",
  ];

  const backgrounds = [
    "#F0D9A5",
    "#141D35",
    "#17263D",
    "#252A32",
  ];

  return (
    <AbsoluteFill style={{
      backgroundColor: backgrounds[scene],
      fontFamily: "Arial, sans-serif",
      overflow: "hidden",
    }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
      >
        {scene === 0 && (
          <g>
            <circle cx="820" cy="370" r="145" fill="#F5B65C" />

            <path
              d="M0 1050 L250 650 L500 1050 L750 730 L1080 1100 Z"
              fill="#B2BA91"
            />

            <path
              d="M0 1200 Q250 1000 550 1170 T1080 1120 V1920 H0 Z"
              fill="#9DAA6E"
            />

            <path
              d="M0 1400 Q400 1250 1080 1370 V1920 H0 Z"
              fill="#718A50"
            />

            {Array.from({ length: 9 }, (_, i) => (
              <g
                key={i}
                transform={`translate(${i * 145 - 40} ${1250 + (i % 3) * 90})`}
              >
                <path d="M0 0 Q-80 -100 -100 -150 Q0 -130 0 0" fill="#46653F" />
                <path d="M0 0 Q80 -100 100 -150 Q0 -130 0 0" fill="#557A45" />
                <path d="M0 0 L0 -160" stroke="#46653F" strokeWidth="8" />
              </g>
            ))}

            <Dino
              x={move(0, 90, 100, 440)}
              y={1240}
              size={1.65}
              frame={frame}
            />

            <Dino
              x={move(0, 90, 650, 950)}
              y={1110}
              size={0.85}
              frame={frame + 20}
              color="#82925A"
            />

            <g opacity={move(35, 65, 0, 1)}>
              <path
                d={`M${move(35, 90, 1100, 620)} ${move(35, 90, 220, 550)} l200 -170`}
                stroke="#F18C42"
                strokeWidth="35"
                strokeLinecap="round"
              />
              <circle
                cx={move(35, 90, 1100, 620)}
                cy={move(35, 90, 220, 550)}
                r="25"
                fill="#FFF0B0"
              />
            </g>

            <text x="540" y="240" textAnchor="middle" fontSize="145" fontWeight="900" fill="#344632">
              66
            </text>
            <text x="540" y="320" textAnchor="middle" fontSize="65" fontWeight="bold" fill="#344632">
              MILLONES DE AÑOS
            </text>
          </g>
        )}

        {scene === 1 && (
          <g>
            {Array.from({ length: 45 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 173) % 1080}
                cy={(i * 283) % 1920}
                r={2 + i % 4}
                fill="white"
                opacity=".55"
              />
            ))}

            <Rock
              x={540}
              y={move(0, 20, 430, 700)}
              size={2.5}
              rotation={local * 1.2}
            />

            <g opacity={move(10, 25, 0, 1)}>
              <path d="M280 1020 H800 M280 990 V1050 M800 990 V1050"
                stroke="#F4C66A" strokeWidth="8" fill="none" />
              <text x="540" y="1140" textAnchor="middle" fill="#F4C66A" fontSize="110" fontWeight="bold">
                10 KM
              </text>
            </g>

            <g transform={`translate(0 ${move(15, 35, 300, 0)})`}>
              <path d="M240 1480 L540 1190 L840 1480 Z" fill="#687C91" />
              <path d="M420 1305 L540 1190 L660 1305 L540 1270 Z" fill="#E5EAF0" />
              <text x="540" y="1540" textAnchor="middle" fill="white" fontSize="42">
                MONTE EVEREST · 8.85 KM
              </text>
            </g>
          </g>
        )}

        {scene === 2 && (
          <g>
            {Array.from({ length: 35 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 211) % 1080}
                cy={(i * 137) % 1920}
                r="3"
                fill="white"
                opacity=".5"
              />
            ))}

            <Earth x={540} y={1000} size={1.3} />

            {local < 35 && (
              <g transform={`translate(${move(0, 35, 1150, 735)} ${move(0, 35, 200, 685)})`}>
                <path d="M0 0 L220 -290 L80 -20 Z" fill="#F58A43" />
                <path d="M0 0 L120 -150 L40 0 Z" fill="#FFD36A" />
                <Rock x={0} y={0} size={0.5} rotation={local * 4} />
              </g>
            )}

            {local >= 35 && (
              <g>
                <circle
                  cx="735"
                  cy="685"
                  r={move(35, 60, 25, 230)}
                  fill="#FFAE45"
                  opacity={move(35, 85, 1, 0.2)}
                />

                {[0, 1, 2].map((i) => (
                  <circle
                    key={i}
                    cx="735"
                    cy="685"
                    r={Math.max(0, (local - 35 - i * 8) * 14)}
                    fill="none"
                    stroke="#FFD37A"
                    strokeWidth="12"
                    opacity={move(35, 90, 1, 0)}
                  />
                ))}

                <circle
                  cx="735"
                  cy="685"
                  r={move(35, 45, 10, 95)}
                  fill="#FFF1B7"
                />
              </g>
            )}

            <text x="540" y="300" textAnchor="middle" fontSize="78" fontWeight="bold" fill="white">
              CHICXULUB
            </text>
            <text x="540" y="380" textAnchor="middle" fontSize="45" fill="#9CB6D2">
              MÉXICO
            </text>
          </g>
        )}

        {scene === 3 && (
          <g>
            <text
              x="540"
              y="460"
              textAnchor="middle"
              fontSize="240"
              fontWeight="900"
              fill="#F4C66A"
            >
              {Math.round(move(0, 40, 0, 75))}%
            </text>

            <text x="540" y="560" textAnchor="middle" fontSize="58" fontWeight="bold" fill="white">
              DE LAS ESPECIES
            </text>

            {Array.from({ length: 20 }, (_, i) => {
              const gone = i < 15 && local > i * 2;
              return (
                <g key={i} transform={`translate(${190 + (i % 5) * 175} ${730 + Math.floor(i / 5) * 175})`}>
                  <rect
                    x="-65"
                    y="-65"
                    width="130"
                    height="130"
                    rx="24"
                    fill={gone ? "#64484B" : "#456C56"}
                  />
                  <g opacity={gone ? 0.25 : 1}>
                    <Dino x={-10} y={15} size={0.21} frame={0} color="#C2D0AD" />
                  </g>
                  {gone && (
                    <path d="M-30 -30 L30 30 M30 -30 L-30 30"
                      stroke="#E98A80" strokeWidth="12" strokeLinecap="round" />
                  )}
                </g>
              );
            })}

            <text x="540" y="1450" textAnchor="middle" fontSize="64" fontWeight="bold" fill="white">
              DESAPARECIERON
            </text>
          </g>
        )}
      </svg>

      <div style={{
        position: "absolute",
        top: 65,
        left: 65,
        right: 65,
        display: "flex",
        gap: 12,
      }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            height: 9,
            flex: 1,
            borderRadius: 8,
            background: i <= scene ? "#F4C66A" : "#FFFFFF44",
          }} />
        ))}
      </div>

      <div style={{
        position: "absolute",
        bottom: 175,
        left: 65,
        right: 65,
        padding: 30,
        background: "#101820DD",
        borderRadius: 28,
        color: "white",
        textAlign: "center",
        fontSize: 54,
        fontWeight: 800,
        lineHeight: 1.2,
      }}>
        {captions[scene]}
      </div>

      <div style={{
        position: "absolute",
        bottom: 75,
        width: "100%",
        textAlign: "center",
        color: "white",
        fontSize: 26,
        letterSpacing: 8,
        opacity: 0.65,
      }}>
        MOTION LAB
      </div>

      <AbsoluteFill style={{
        background: "black",
        opacity: move(0, 5, 0.8, 0),
        pointerEvents: "none",
      }} />
    </AbsoluteFill>
  );
}
