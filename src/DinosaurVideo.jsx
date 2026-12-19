
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export default function DinosaurVideo() {
  const frame = useCurrentFrame();
  const time = frame / 30;

  const meteorX = interpolate(
    time, [3, 6], [1000, 540],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const meteorY = interpolate(
    time, [3, 6], [-200, 1100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const blast = interpolate(
    time, [6, 8], [20, 1600],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const darkness = interpolate(
    time, [8, 10], [0.3, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const caption =
    time < 3 ? "Hace 66 millones de años..." :
    time < 6 ? "Un asteroide se acercaba a la Tierra" :
    time < 8 ? "El impacto cambió el planeta" :
    "El fin de una era";

  return (
    <AbsoluteFill style={{
      backgroundColor: "#10252d",
      fontFamily: "Arial, sans-serif",
      overflow: "hidden"
    }}>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop offset="0%" stopColor="#123b52"/>
            <stop offset="100%" stopColor="#f5b76b"/>
          </linearGradient>
          <radialGradient id="explosion">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="35%" stopColor="#ffe164"/>
            <stop offset="75%" stopColor="#ff591c"/>
            <stop offset="100%" stopColor="#a52600" stopOpacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#sky)"/>

        <circle cx="820" cy="340" r="130" fill="#ffd994"/>

        <path
          d="M0 1100 L260 650 L520 1120 L800 720 L1080 1120 V1920 H0Z"
          fill="#345b59"
        />

        <path
          d="M0 1320 Q280 1050 550 1300 T1080 1200 V1920 H0Z"
          fill="#487b4c"
        />

        <rect y="1450" width="1080" height="470" fill="#264d35"/>

        {time < 8 && [0, 1, 2].map((i) => (
          <g
            key={i}
            transform={`translate(${180 + i * 300 + Math.sin(time * 2 + i) * 25},${1390 - i * 55}) scale(${1 - i * 0.16})`}
            fill="#183c2b"
          >
            <ellipse cx="0" cy="0" rx="110" ry="55"/>
            <path d="M65 0 Q110 -65 115 -160 L145 -160 Q150 -40 85 25Z"/>
            <ellipse cx="145" cy="-160" rx="38" ry="22"/>
            <path d="M-80 -10 Q-160 -45 -210 -100 Q-170 0 -80 30Z"/>
            <rect x="-65" y="25" width="25" height="100" rx="10"/>
            <rect x="45" y="25" width="25" height="100" rx="10"/>
          </g>
        ))}

        {time >= 3 && time < 6 && (
          <g transform={`translate(${meteorX},${meteorY}) rotate(22)`}>
            <path
              d="M-65 0 L0 -480 L65 0Z"
              fill="#ff8124"
              opacity="0.85"
            />
            <path
              d="M-30 0 L0 -300 L30 0Z"
              fill="#ffdf69"
            />
            <circle r="55" fill="#713d30"/>
            <circle cx="-15" cy="-10" r="20" fill="#a15a38"/>
          </g>
        )}

        {time >= 6 && time < 8 && (
          <circle
            cx="540"
            cy="1100"
            r={blast}
            fill="url(#explosion)"
          />
        )}

        {time >= 8 && (
          <>
            <rect
              width="1080"
              height="1920"
              fill="#171b22"
              opacity={darkness}
            />
            {Array.from({ length: 35 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 137 + frame * 2) % 1080}
                cy={(i * 89 + frame * 3) % 1920}
                r={4 + i % 8}
                fill="#a39b91"
                opacity="0.35"
              />
            ))}
          </>
        )}
      </svg>

      <div style={{
        position: "absolute",
        top: 80,
        left: 60,
        color: "white",
        fontSize: 32,
        fontWeight: "bold",
        letterSpacing: 6
      }}>
        MOTION LAB
      </div>

      <div style={{
        position: "absolute",
        bottom: 160,
        left: 60,
        right: 60,
        color: "white",
        fontSize: 64,
        fontWeight: "bold",
        textAlign: "center",
        textShadow: "0 4px 16px black"
      }}>
        {caption}
      </div>
    </AbsoluteFill>
  );
}
