
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
};

const range = (n) => Array.from({ length: n }, (_, i) => i);

const random = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function Fern({ x, y, scale = 1, color = "#173f32" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {range(9).map((i) => (
        <g key={i} transform={`rotate(${(i - 4) * 19})`}>
          <path
            d="M0 0 Q-35 -85 0 -190 Q35 -85 0 0"
            fill={color}
          />
          <path
            d="M0 0 L0 -175"
            stroke="#668b58"
            strokeWidth="2"
            opacity=".45"
          />
        </g>
      ))}
    </g>
  );
}

function Dinosaur({ x, y, scale, time, color }) {
  const walk = Math.sin(time * 4) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="115" rx="210" ry="20"
        fill="#071a17" opacity=".25"/>

      <g transform={`rotate(${walk} -85 15)`}>
        <path d="M-110 0 L-65 0 L-72 110 L-125 110Z"
          fill="#254637"/>
      </g>

      <g transform={`rotate(${-walk} 90 10)`}>
        <path d="M65 0 L110 0 L125 110 L70 110Z"
          fill="#254637"/>
      </g>

      <path
        d="M-130 -15 Q-260 -15 -360 -110
           Q-310 20 -125 45Z"
        fill={color}
      />

      <ellipse cx="0" cy="-20" rx="160" ry="85"
        fill={color}/>

      <path
        d="M65 -45 Q130 -115 135 -250
           Q160 -280 185 -245
           Q180 -100 135 15Z"
        fill={color}
      />

      <path
        d="M140 -245 Q150 -285 205 -270
           L238 -250 Q245 -230 195 -225
           L155 -230Z"
        fill={color}
      />

      <circle cx="197" cy="-253" r="6" fill="#efc77b"/>
      <circle cx="199" cy="-253" r="3" fill="#10251e"/>

      <path d="M202 -235 L231 -239"
        stroke="#243e2b" strokeWidth="3"/>

      <path
        d="M-140 -20 Q0 75 140 0
           Q90 90 -80 60Z"
        fill="#c1b27a" opacity=".45"
      />

      {range(16).map((i) => (
        <ellipse
          key={i}
          cx={-120 + random(i + 1) * 240}
          cy={-65 + random(i + 20) * 85}
          rx={8 + random(i + 40) * 12}
          ry="5"
          fill="#243e2b"
          opacity=".25"
        />
      ))}

      <g transform={`rotate(${-walk} -65 15)`}>
        <path d="M-95 10 Q-55 0 -45 30
                 L-65 115 L-115 115Z"
          fill={color}/>
      </g>

      <g transform={`rotate(${walk} 100 10)`}>
        <path d="M75 0 Q115 -5 130 25
                 L120 115 L65 115Z"
          fill={color}/>
      </g>
    </g>
  );
}

export default function DinosaurVideoV2() {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const zoom = interpolate(t, [0, 3], [1, 1.13], clamp);

  const meteorX = interpolate(t, [3, 6], [1200, 590], clamp);
  const meteorY = interpolate(t, [3, 6], [-200, 960], clamp);

  const explosion = interpolate(t, [6, 7.6], [30, 1100], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  const flash = interpolate(
    t, [6, 6.08, 6.5], [0, 1, 0], clamp
  );

  const caption =
    t < 3 ? "Hace 66 millones de años" :
    t < 6 ? "Una amenaza llegó del espacio" :
    t < 8 ? "El impacto cambió la Tierra" :
    "El fin de una era";

  const subtitle =
    t < 3 ? "Los dinosaurios dominaban el planeta" :
    t < 6 ? "Un asteroide de unos 10 km de diámetro" :
    t < 8 ? "Chicxulub · Península de Yucatán" :
    "Comenzó una extinción masiva";

  return (
    <AbsoluteFill style={{
      background: "#07141d",
      overflow: "hidden",
      fontFamily: "Arial, sans-serif",
    }}>
      <svg viewBox="0 0 1080 1920"
        width="100%" height="100%">

        <defs>
          <linearGradient id="sky2" x2="0" y2="1">
            <stop stopColor="#326b86"/>
            <stop offset=".6" stopColor="#a7c6b2"/>
            <stop offset="1" stopColor="#f4d3a0"/>
          </linearGradient>

          <linearGradient id="land2" x2="0" y2="1">
            <stop stopColor="#648e59"/>
            <stop offset="1" stopColor="#183c31"/>
          </linearGradient>

          <radialGradient id="planet2" cx=".28" cy=".25">
            <stop stopColor="#66d9e4"/>
            <stop offset=".55" stopColor="#216aa0"/>
            <stop offset="1" stopColor="#081d39"/>
          </radialGradient>

          <radialGradient id="fire2">
            <stop stopColor="#ffffff"/>
            <stop offset=".2" stopColor="#fff4b0"/>
            <stop offset=".5" stopColor="#ffb239"/>
            <stop offset=".8" stopColor="#d94212"/>
            <stop offset="1" stopColor="#b71d00" stopOpacity="0"/>
          </radialGradient>

          <radialGradient id="vignette2">
            <stop offset=".45" stopColor="#000" stopOpacity="0"/>
            <stop offset="1" stopColor="#000" stopOpacity=".55"/>
          </radialGradient>

          <clipPath id="earthClip2">
            <circle cx="410" cy="1120" r="570"/>
          </clipPath>
        </defs>

        {t < 3 && (
          <g transform={`translate(540 960)
            scale(${zoom}) translate(-540 -960)`}>

            <rect width="1080" height="1920"
              fill="url(#sky2)"/>

            <circle cx="800" cy="380" r="180"
              fill="#fff2c4" opacity=".25"/>
            <circle cx="800" cy="380" r="100"
              fill="#fff0c6"/>

            {range(8).map(i => (
              <g key={i}
                transform={`translate(${random(i + 10) * 1080 + t * 8}
                  ${200 + random(i + 40) * 500})`}
                opacity=".3">
                <ellipse rx="140" ry="28" fill="white"/>
                <ellipse cx="60" cy="-20" rx="95" ry="38"
                  fill="white"/>
              </g>
            ))}

            <path
              d="M-100 1100 L120 720 L250 920 L420 590
                 L620 960 L850 670 L1200 1150 V1920 H-100Z"
              fill="#739998"
            />

            <path
              d="M-100 1230 L200 880 L380 1130 L650 850
                 L870 1100 L1200 950 V1920 H-100Z"
              fill="#426f68"
            />

            <path
              d="M-100 1320 Q300 1000 620 1250
                 T1200 1150 V1920 H-100Z"
              fill="url(#land2)"
            />

            {range(18).map(i => (
              <Fern key={i}
                x={random(i + 90) * 1200 - 60}
                y={1220 + random(i + 110) * 170}
                scale={.3 + random(i + 130) * .5}
                color="#386b49"/>
            ))}

            <path
              d="M-100 1490 Q300 1330 600 1460
                 T1200 1400 V1920 H-100Z"
              fill="#41674a"
            />

            <Dinosaur x={260 + t * 12} y={1330}
              scale={.65} time={t + 1} color="#66845c"/>

            <Dinosaur x={620 + t * 20} y={1500}
              scale={1.15} time={t} color="#78915a"/>

            {range(10).map(i => (
              <Fern key={i}
                x={i * 125 - 40}
                y={1850 + random(i + 60) * 100}
                scale={1.1 + random(i + 70)}
                color="#123b2c"/>
            ))}

          </g>
        )}

        {t >= 3 && t < 6 && (
          <>
            <rect width="1080" height="1920" fill="#060e20"/>

            {range(110).map(i => (
              <circle key={i}
                cx={random(i + 1) * 1080}
                cy={random(i + 200) * 1920}
                r={1 + random(i + 400) * 3}
                fill="white"
                opacity={.2 + random(i + 600) * .7}/>
            ))}

            <circle cx="410" cy="1120" r="595"
              fill="#69c9ff" opacity=".13"/>
            <circle cx="410" cy="1120" r="580"
              fill="#69c9ff" opacity=".45"/>
            <circle cx="410" cy="1120" r="570"
              fill="url(#planet2)"/>

            <g clipPath="url(#earthClip2)">
              <g transform={`translate(${(t - 3) * 18} 0)`}>
                <path
                  d="M-100 720 L130 680 L240 760 L390 740
                     L490 900 L350 980 L290 1110
                     L150 1070 L80 920 L-100 900Z"
                  fill="#658b65"/>
                <path
                  d="M470 1080 L650 980 L850 1090 L900 1280
                     L740 1400 L620 1320 L570 1470 L460 1320Z"
                  fill="#82905b"/>
                <path
                  d="M50 1200 Q220 1110 380 1210
                     T800 1190"
                  stroke="#d7e9e8" strokeWidth="35"
                  fill="none" opacity=".4"/>
                <path
                  d="M-100 840 Q160 790 300 860 T800 840"
                  stroke="white" strokeWidth="24"
                  fill="none" opacity=".3"/>
              </g>
            </g>

            <g transform={`translate(${meteorX} ${meteorY}) rotate(35)`}>
              <path
                d="M-105 10 Q-150 -180 0 -650
                   Q150 -180 105 10Z"
                fill="#ff5722" opacity=".35"/>
              <path
                d="M-75 0 Q-100 -180 0 -450
                   Q100 -180 75 0Z"
                fill="#ff9e36" opacity=".8"/>
              <path d="M-35 0 L0 -300 L35 0Z"
                fill="#fff1b8"/>

              <polygon
                points="-70,-20 -30,-75 35,-65 80,-10
                        60,60 -15,80 -75,35"
                fill="#81513e"/>
              <polygon
                points="-30,-75 35,-65 10,5 -70,-20"
                fill="#b4815b"/>
              <polygon
                points="10,5 80,-10 60,60 -15,80"
                fill="#55352f"/>
            </g>

            <path
              d={`M1050 100 Q850 400 ${meteorX} ${meteorY}`}
              fill="none" stroke="#f7a74e"
              strokeDasharray="12 20" strokeWidth="3"
              opacity=".45"/>
          </>
        )}

        {t >= 6 && t < 8 && (
          <>
            <rect width="1080" height="1920" fill="#572c24"/>

            <path
              d="M-100 1250 Q250 1000 540 1170
                 T1200 1100 V1920 H-100Z"
              fill="#553c30"/>

            <ellipse cx="540" cy="1280"
              rx={explosion * 1.3}
              ry={explosion * .22}
              fill="none" stroke="#ffcc83"
              strokeWidth="18"
              opacity={interpolate(t, [6, 8], [.9, 0], clamp)}/>

            <circle cx="540" cy="1150"
              r={explosion} fill="url(#fire2)"/>

            {range(65).map(i => {
              const a = random(i + 2) * Math.PI * 2;
              const d = (t - 6) * (150 + random(i + 90) * 600);
              return (
                <circle key={i}
                  cx={540 + Math.cos(a) * d}
                  cy={1150 + Math.sin(a) * d}
                  r={3 + random(i + 30) * 13}
                  fill={i % 2 ? "#ffb445" : "#ff6b28"}
                  opacity={interpolate(t, [6, 8], [1, .1], clamp)}/>
              );
            })}

            <rect width="1080" height="1920"
              fill="#fff9dd" opacity={flash}/>
          </>
        )}

        {t >= 8 && (
          <>
            <rect width="1080" height="1920" fill="#353c40"/>

            <circle cx="790" cy="420" r="95"
              fill="#bfa58b" opacity=".18"/>

            <path
              d="M0 1200 L220 870 L430 1200
                 L730 930 L1080 1210 V1920 H0Z"
              fill="#414746"/>

            <path
              d="M0 1470 Q400 1180 720 1410
                 T1080 1320 V1920 H0Z"
              fill="#292f2d"/>

            {range(8).map(i => (
              <g key={i}
                transform={`translate(${i * 160} ${1530 + random(i) * 140})`}
                stroke="#1b2221" strokeWidth="17"
                strokeLinecap="round">
                <path d="M0 0 L-20 -240 L10 -320"
                  fill="none"/>
                <path d="M-15 -160 L-90 -240 M-20 -210 L60 -270"
                  fill="none"/>
              </g>
            ))}

            {range(95).map(i => (
              <circle key={i}
                cx={(random(i + 1) * 1080 + frame * 3) % 1080}
                cy={(random(i + 200) * 1920 + frame * 1.5) % 1920}
                r={2 + random(i + 500) * 8}
                fill="#c4b6a3"
                opacity=".2"/>
            ))}
          </>
        )}

        <rect width="1080" height="1920"
          fill="url(#vignette2)"/>
      </svg>

      <div style={{
        position: "absolute",
        top: 90,
        left: 65,
        color: "#ffffff",
        fontSize: 28,
        letterSpacing: 7,
        fontWeight: 700,
      }}>
        MOTION LAB
      </div>

      <div style={{
        position: "absolute",
        bottom: 180,
        left: 60,
        right: 60,
        color: "white",
        background: "rgba(5,15,20,.78)",
        borderRadius: 22,
        padding: 35,
        borderLeft: "8px solid #e6bd73",
        opacity: interpolate(
          t < 3 ? t : t < 6 ? t - 3 : t < 8 ? t - 6 : t - 8,
          [0, .2], [0, 1], clamp
        ),
      }}>
        <div style={{
          fontSize: 57,
          fontWeight: 800,
          lineHeight: 1.1,
        }}>
          {caption}
        </div>

        <div style={{
          marginTop: 22,
          fontSize: 34,
          color: "#e4d8bf",
          lineHeight: 1.3,
        }}>
          {subtitle}
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 65,
        left: 65,
        right: 65,
        height: 6,
        background: "#ffffff30",
        borderRadius: 6,
      }}>
        <div style={{
          height: "100%",
          width: `${t * 10}%`,
          background: "#e6bd73",
          borderRadius: 6,
        }}/>
      </div>
    </AbsoluteFill>
  );
}
