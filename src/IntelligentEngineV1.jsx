
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring
} from "remotion";

function Egg({ x = 540, y = 950, scale = 1, cracked = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cy="210"
        rx="210"
        ry="42"
        fill="#000"
        opacity=".25"
      />

      <path
        d="M0 -290 C-110 -290 -220 -90 -220 80
        C-220 245 220 245 220 80
        C220 -90 110 -290 0 -290Z"
        fill="url(#eggGradient)"
      />

      {cracked && (
        <path
          d="M-215 15 L-130 -20 L-70 50 L0 -35
          L65 35 L125 -30 L215 15"
          fill="none"
          stroke="#785038"
          strokeWidth="9"
        />
      )}
    </g>
  );
}

function Chick({ x = 540, y = 950, scale = 1, frame = 0 }) {
  const bounce = Math.sin(frame / 7) * 8;

  return (
    <g transform={`translate(${x} ${y + bounce}) scale(${scale})`}>
      <ellipse cy="235" rx="180" ry="35" fill="#000" opacity=".2"/>

      <path
        d="M-75 150 L-80 225 L-125 235
        M75 150 L80 225 L125 235"
        stroke="#E89A32"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />

      <ellipse
        cy="65"
        rx="175"
        ry="160"
        fill="url(#chickGradient)"
      />

      <ellipse
        cx="-105"
        cy="80"
        rx="75"
        ry="105"
        fill="#E9AC36"
        transform="rotate(25 -105 80)"
      />

      <circle
        cy="-120"
        r="140"
        fill="url(#chickGradient)"
      />

      <path
        d="M-30 -245 Q-60 -320 -5 -270
        Q30 -325 45 -240"
        fill="#FFD65C"
      />

      <circle cx="-48" cy="-145" r="15" fill="#292016"/>
      <circle cx="55" cy="-145" r="15" fill="#292016"/>

      <circle cx="-43" cy="-150" r="5" fill="white"/>
      <circle cx="60" cy="-150" r="5" fill="white"/>

      <path
        d="M-30 -100 L85 -78 L-20 -55Z"
        fill="#F29432"
      />
    </g>
  );
}

function Embryo({ frame }) {
  const pulse = 1 + Math.sin(frame / 5) * .035;

  return (
    <g transform={`translate(540 920) scale(${pulse})`}>
      <ellipse
        rx="300"
        ry="390"
        fill="#F8D49A"
        stroke="#FFF0CB"
        strokeWidth="16"
      />

      <ellipse
        cy="120"
        rx="205"
        ry="195"
        fill="#E9A735"
        opacity=".8"
      />

      {Array.from({ length: 14 }, (_, i) => {
        const angle = i * Math.PI * 2 / 14;

        return (
          <path
            key={i}
            d={`M0 0 Q${Math.cos(angle) * 80}
            ${Math.sin(angle) * 120}
            ${Math.cos(angle) * 260}
            ${Math.sin(angle) * 320}`}
            fill="none"
            stroke="#B64D43"
            strokeWidth="5"
            opacity=".45"
          />
        );
      })}

      <path
        d="M65 -145 C-120 -225 -195 -30 -100 95
        C-20 205 145 130 130 10
        C120 -60 40 -50 15 10"
        fill="none"
        stroke="#C98269"
        strokeWidth="100"
        strokeLinecap="round"
      />

      <circle cx="60" cy="-150" r="76" fill="#D99B80"/>
      <circle cx="82" cy="-163" r="19" fill="#553B35"/>
    </g>
  );
}

function classifyScene(scene) {
  const text = [
    scene.visual,
    scene.action,
    scene.onScreenText,
    ...(Array.isArray(scene.objects) ? scene.objects : [])
  ].join(" ").toLowerCase();

  if (/eclosi[oó]n|grieta|romper|cascar[oó]n/.test(text)) {
    return "hatching";
  }

  if (/embri[oó]n|embrionario|membrana|yema|venas/.test(text)) {
    return "embryo";
  }

  if (/pollito|plumas|pico/.test(text)) {
    return "chick";
  }

  if (/huevo|c[aá]scara|nido/.test(text)) {
    return "egg";
  }

  return "generic";
}

export default function IntelligentEngineV1({
  scenes = [],
  title = ""
}) {
  const frame = useCurrentFrame();

  const {
    fps,
    durationInFrames
  } = useVideoConfig();

  const totalWeight = scenes.reduce(
    (sum, scene) => sum + Math.max(1, Number(scene.duration) || 8),
    0
  );

  let sceneIndex = 0;
  let start = 0;
  let end = durationInFrames;
  let accumulated = 0;

  for (let i = 0; i < scenes.length; i++) {
    const weight = Math.max(1, Number(scenes[i].duration) || 8);

    const next = Math.round(
      (accumulated + weight) /
      Math.max(1, totalWeight) *
      durationInFrames
    );

    if (frame < next || i === scenes.length - 1) {
      sceneIndex = i;
      start = Math.round(
        accumulated /
        Math.max(1, totalWeight) *
        durationInFrames
      );
      end = next;
      break;
    }

    accumulated += weight;
  }

  const scene = scenes[sceneIndex] || {};
  const localFrame = Math.max(0, frame - start);
  const sceneLength = Math.max(1, end - start);

  const progress = Math.min(
    1,
    localFrame / sceneLength
  );

  const type = classifyScene(scene);

  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 18,
      stiffness: 90
    }
  });

  const zoom = interpolate(
    progress,
    [0, 1],
    [1, 1.12]
  );

  const hatching = progress > .48;

  return (
    <AbsoluteFill
      style={{
        background: "#121C24",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 1920"
      >
        <defs>
          <radialGradient id="background">
            <stop offset="0%" stopColor="#96744C"/>
            <stop offset="55%" stopColor="#403A32"/>
            <stop offset="100%" stopColor="#101820"/>
          </radialGradient>

          <linearGradient id="eggGradient" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5D9"/>
            <stop offset="55%" stopColor="#D9AF82"/>
            <stop offset="100%" stopColor="#936848"/>
          </linearGradient>

          <radialGradient id="chickGradient" cx=".35" cy=".25">
            <stop offset="0%" stopColor="#FFF4AC"/>
            <stop offset="55%" stopColor="#FFD45A"/>
            <stop offset="100%" stopColor="#D99B28"/>
          </radialGradient>
        </defs>

        <rect
          width="1080"
          height="1920"
          fill="url(#background)"
        />

        {Array.from({ length: 35 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 137 + frame * .3) % 1080}
            cy={(i * 211 - frame * .7 + 19200) % 1920}
            r={2 + i % 5}
            fill="#FFE2A5"
            opacity=".13"
          />
        ))}

        <g transform={`translate(540 960)
          scale(${zoom})
          translate(-540 -960)`}>

          <g opacity={entrance}>

            {type === "egg" && (
              <>
                <ellipse
                  cx="540"
                  cy="1170"
                  rx="390"
                  ry="110"
                  fill="#715030"
                />

                {Array.from({ length: 30 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${170 + i * 24} 1170
                    Q540 ${1050 + i % 6 * 22}
                    ${910 - i * 24} 1240`}
                    stroke="#B48A50"
                    strokeWidth="9"
                    fill="none"
                    opacity=".7"
                  />
                ))}

                <Egg scale={1.15}/>
              </>
            )}

            {type === "embryo" && (
              <Embryo frame={localFrame}/>
            )}

            {type === "chick" && (
              <Chick
                scale={1.3}
                frame={localFrame}
              />
            )}

            {type === "hatching" && (
              <>
                {!hatching ? (
                  <Egg
                    scale={1.2}
                    cracked={progress > .15}
                    x={540 + Math.sin(localFrame * .8) * 7}
                  />
                ) : (
                  <>
                    <Chick
                      y={950}
                      scale={1.1}
                      frame={localFrame}
                    />

                    <path
                      d="M285 1110 L350 1050 L420 1120
                      L490 1060 L560 1130 L640 1055
                      L710 1110 L795 1070
                      Q780 1330 540 1330
                      Q300 1330 285 1110Z"
                      fill="url(#eggGradient)"
                    />
                  </>
                )}
              </>
            )}

            {type === "generic" && (
              <g>
                <circle
                  cx="540"
                  cy="900"
                  r={240 + Math.sin(localFrame / 20) * 20}
                  fill="none"
                  stroke="#FFD878"
                  strokeWidth="3"
                  opacity=".4"
                />

                <circle
                  cx="540"
                  cy="900"
                  r="175"
                  fill="#FFD878"
                  opacity=".08"
                />
              </g>
            )}
          </g>
        </g>
      </svg>

      <div style={{
        position: "absolute",
        top: 100,
        left: 65,
        right: 65,
        color: "#FFE0A0",
        fontSize: 27,
        fontWeight: 700,
        letterSpacing: 5
      }}>
        MOTION LAB • CIENCIA
      </div>

      <div style={{
        position: "absolute",
        top: 185,
        left: 65,
        right: 65,
        color: "#FFFFFF",
        fontSize: 64,
        fontWeight: 900,
        lineHeight: 1.05,
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 35}px)`
      }}>
        {scene.onScreenText || title}
      </div>

      <div style={{
        position: "absolute",
        bottom: 175,
        left: 65,
        right: 65,
        color: "#FFFFFF",
        fontSize: 32,
        lineHeight: 1.35,
        textAlign: "center",
        textShadow: "0 3px 12px #000"
      }}>
        {scene.narration || ""}
      </div>

      <div style={{
        position: "absolute",
        bottom: 95,
        left: 65,
        right: 65,
        height: 8,
        borderRadius: 20,
        background: "#FFFFFF25",
        overflow: "hidden"
      }}>
        <div style={{
          height: "100%",
          width: `${frame / Math.max(1, durationInFrames - 1) * 100}%`,
          background: "#FFE45C"
        }}/>
      </div>
    </AbsoluteFill>
  );
}
