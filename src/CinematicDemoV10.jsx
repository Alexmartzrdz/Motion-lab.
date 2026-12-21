import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
};

const random = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function CinematicDemoV10() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const space = t < 4;

  const impact = Math.max(0, t - 0.65);

  const shake =
    t > 0.65 && t < 1.8
      ? Math.sin(frame * 2.7) *
        25 * Math.exp(-impact * 3)
      : 0;

  const zoom = interpolate(
    t,
    [0, 0.65, 3, 4],
    [1.15, 1.35, 1.6, 4.8],
    clamp
  );

  const cityTime = Math.max(0, t - 4);

  const cityShake =
    Math.sin(frame * 1.8) *
    Math.min(cityTime * 3, 14);

  const flash =
    Math.max(
      0,
      1 - Math.abs(t - 0.65) * 12
    ) * 0.85 +
    Math.max(
      0,
      1 - Math.abs(t - 4) * 5
    ) * 0.8;

  return (
    <AbsoluteFill
      style={{
        background: "#030914",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
      >
        <defs>
          <radialGradient id="space">
            <stop stopColor="#193654" />
            <stop offset="1" stopColor="#02050D" />
          </radialGradient>

          <radialGradient
            id="planet"
            cx="28%"
            cy="24%"
            r="85%"
          >
            <stop stopColor="#80DFFF" />
            <stop offset=".35" stopColor="#267AB2" />
            <stop offset=".7" stopColor="#103C68" />
            <stop offset="1" stopColor="#020C1C" />
          </radialGradient>

          <radialGradient id="shadow" cx="20%" cy="20%">
            <stop stopColor="#000000" stopOpacity="0" />
            <stop offset=".6" stopColor="#000000" stopOpacity=".1" />
            <stop offset="1" stopColor="#000000" stopOpacity=".9" />
          </radialGradient>

          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#263C59" />
            <stop offset=".65" stopColor="#D9A477" />
            <stop offset="1" stopColor="#EBC9A0" />
          </linearGradient>

          <linearGradient id="road" x2="0" y2="1">
            <stop stopColor="#4C535B" />
            <stop offset="1" stopColor="#181D24" />
          </linearGradient>

          <linearGradient id="building" x2="1" y2=".5">
            <stop stopColor="#D5C1A5" />
            <stop offset="1" stopColor="#726C69" />
          </linearGradient>

          <linearGradient id="vignette" x2="0" y2="1">
            <stop stopColor="#000" stopOpacity=".65" />
            <stop offset=".3" stopColor="#000" stopOpacity="0" />
            <stop offset=".65" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".8" />
          </linearGradient>

          <clipPath id="earthClip">
            <circle cx="540" cy="970" r="345" />
          </clipPath>
        </defs>

        {space ? (
          <>
            <rect
              width="1080"
              height="1920"
              fill="url(#space)"
            />

            {Array.from({ length: 180 }, (_, i) => (
              <circle
                key={i}
                cx={random(i + 1) * 1080}
                cy={random(i + 300) * 1920}
                r={1 + random(i + 600) * 2.5}
                fill="#FFFFFF"
                opacity={
                  .25 +
                  .65 *
                  Math.abs(Math.sin(t + i))
                }
              />
            ))}

            <g
              transform={
                `translate(${shake} 0)
                 translate(540 970)
                 scale(${zoom})
                 translate(-540 -970)`
              }
            >
              {[28, 18, 9].map((r, i) => (
                <circle
                  key={i}
                  cx="540"
                  cy="970"
                  r={345 + r}
                  fill="none"
                  stroke="#59CFFF"
                  strokeWidth={r}
                  opacity={.06 + i * .05}
                />
              ))}

              <circle
                cx="540"
                cy="970"
                r="345"
                fill="url(#planet)"
              />

              <g clipPath="url(#earthClip)">
                <g
                  transform={
                    `translate(${Math.min(t, .65) * 55} 0)`
                  }
                >
                  <path
                    d="M240 740 L340 670 470 700 510 790
                       460 850 390 870 350 960 270 920
                       220 820Z"
                    fill="#719A70"
                  />

                  <path
                    d="M420 960 L510 1000 560 1100
                       500 1220 440 1280 410 1170
                       370 1070Z"
                    fill="#54845C"
                  />

                  <path
                    d="M600 690 L760 660 880 770
                       820 870 700 850 650 930
                       590 830Z"
                    fill="#A0A66E"
                  />

                  <path
                    d="M650 910 L780 930 800 1040
                       710 1180 640 1110 610 990Z"
                    fill="#B4A16B"
                  />
                </g>

                {Array.from({ length: 34 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx={
                      180 +
                      (
                        random(i + 40) * 720 +
                        t * 30
                      ) % 720
                    }
                    cy={650 + random(i + 80) * 650}
                    rx={35 + random(i + 90) * 100}
                    ry={5 + random(i + 120) * 20}
                    fill="#E4F5FF"
                    opacity={.07 + random(i) * .22}
                    transform={
                      `rotate(-18 540 970)`
                    }
                  />
                ))}

                <circle
                  cx="540"
                  cy="970"
                  r="345"
                  fill="url(#shadow)"
                />
              </g>

              {t >= .65 && (
                <>
                  {[0, 1, 2].map((i) => {
                    const p = Math.max(
                      0,
                      impact - i * .15
                    );

                    return (
                      <ellipse
                        key={i}
                        cx="540"
                        cy="970"
                        rx={350 + p * 450}
                        ry={90 + p * 180}
                        fill="none"
                        stroke="#8AE7FF"
                        strokeWidth={8}
                        opacity={
                          Math.max(0, .8 - p * .55)
                        }
                        transform="rotate(-24 540 970)"
                      />
                    );
                  })}
                </>
              )}
            </g>
          </>
        ) : (
          <>
            <rect
              width="1080"
              height="1920"
              fill="url(#sky)"
            />

            <circle
              cx="850"
              cy="490"
              r="150"
              fill="#FFE0A3"
              opacity=".65"
            />

            {[0, 1, 2].map((layer) => (
              <g
                key={layer}
                transform={
                  `translate(${-cityTime * (layer + 1) * 12} 0)`
                }
              >
                {Array.from({ length: 22 }, (_, i) => {
                  const h =
                    120 + random(i + layer * 30) * 350;

                  return (
                    <rect
                      key={i}
                      x={i * 80 - 180}
                      y={1100 - h + layer * 65}
                      width={74}
                      height={h}
                      fill={
                        ["#82929E", "#687780", "#4A5966"][layer]
                      }
                    />
                  );
                })}
              </g>
            ))}

            <g
              transform={
                `translate(${cityShake} ${cityShake * .3})`
              }
            >
              <path
                d="M0 1250 L1080 1250
                   1080 1920 0 1920Z"
                fill="url(#road)"
              />

              {Array.from({ length: 9 }, (_, i) => {
                const x = i * 150 - 100;
                const h = 360 + random(i + 70) * 470;
                const y = 1300 - h;

                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y={y}
                      width="125"
                      height={h}
                      fill="url(#building)"
                    />

                    <path
                      d={
                        `M${x + 125} ${y}
                         l30 -22 v${h}
                         l-30 22Z`
                      }
                      fill="#555A60"
                    />

                    {Array.from(
                      { length: Math.floor(h / 55) },
                      (_, row) =>
                        [0, 1, 2].map((col) => (
                          <rect
                            key={`${row}-${col}`}
                            x={x + 12 + col * 37}
                            y={y + 22 + row * 55}
                            width="24"
                            height="34"
                            rx="2"
                            fill={
                              random(row + col + i) > .7
                                ? "#EBCB85"
                                : "#344B60"
                            }
                          />
                        ))
                    )}
                  </g>
                );
              })}

              {Array.from({ length: 8 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 180 - 100}
                  y="1570"
                  width="95"
                  height="9"
                  fill="#E7D4A3"
                  opacity=".7"
                />
              ))}

              {Array.from({ length: 5 }, (_, i) => {
                const x =
                  ((i * 320 +
                    cityTime * (160 + cityTime * 85))
                    % 1600) - 260;

                const y = 1430 + (i % 2) * 210;

                return (
                  <g
                    key={i}
                    transform={`translate(${x} ${y})`}
                  >
                    <ellipse
                      cx="110"
                      cy="80"
                      rx="125"
                      ry="20"
                      fill="#000"
                      opacity=".35"
                    />

                    <rect
                      x="0"
                      y="15"
                      width="220"
                      height="65"
                      rx="23"
                      fill={
                        ["#C94B40", "#D8C7A8", "#367C9B"][i % 3]
                      }
                    />

                    <path
                      d="M35 20 L70 -25
                         150 -25 185 20Z"
                      fill="#344C60"
                    />

                    {[42, 175].map((wheel) => (
                      <g key={wheel}>
                        <circle
                          cx={wheel}
                          cy="78"
                          r="25"
                          fill="#15191E"
                        />
                        <circle
                          cx={wheel}
                          cy="78"
                          r="12"
                          fill="#AAB4BD"
                        />
                      </g>
                    ))}
                  </g>
                );
              })}

              {Array.from({ length: 75 }, (_, i) => {
                const x =
                  ((random(i + 8) * 1500 +
                    cityTime * (160 + random(i) * 500))
                    % 1500) - 200;

                const y =
                  350 + random(i + 30) * 1350 +
                  Math.sin(cityTime * 3 + i) * 80;

                return (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={8 + random(i) * 30}
                    height={3 + random(i + 4) * 9}
                    fill="#E7D5BB"
                    opacity=".65"
                    transform={
                      `rotate(${frame * 6 + i * 30} ${x} ${y})`
                    }
                  />
                );
              })}
            </g>
          </>
        )}

        <rect
          width="1080"
          height="1920"
          fill="url(#vignette)"
        />

        <rect
          width="1080"
          height="1920"
          fill="#FFFFFF"
          opacity={Math.min(1, flash)}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 160,
          left: 65,
          right: 65,
          textAlign: "center",
          color: "#FFFFFF",
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1.05,
          textShadow: "0 8px 25px #000",
          transform:
            `scale(${interpolate(
              t,
              [0, .25],
              [1.12, 1],
              clamp
            )})`
        }}
      >
        {t < 4 ? (
          <>
            ¿Y SI LA TIERRA
            <div style={{ color: "#FFD65A" }}>
              SE DETUVIERA?
            </div>
          </>
        ) : (
          <>
            TODO SE DETIENE...
            <div style={{ color: "#FFD65A" }}>
              MENOS TÚ
            </div>
          </>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 80,
          right: 80,
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 52,
          fontWeight: 700,
          textShadow: "0 4px 12px #000"
        }}
      >
        {t < 4
          ? "Imagina que sucede en un instante."
          : "La inercia mantendría los objetos en movimiento."}
      </div>
    </AbsoluteFill>
  );
}
