import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring
} from "remotion";

import {
  Earth,
  Sun,
  Ocean,
  Character,
  ImpactBurst
} from "./VisualElements";

const scenesInfo = [
  {
    kicker: "UNA PREGUNTA IMPOSIBLE",
    title: "¿Y SI LA TIERRA SE DETUVIERA?",
    subtitle: "Nuestro planeta gira a una velocidad impresionante.",
    background: ["#07152e", "#173f69"]
  },
  {
    kicker: "EL PRIMER INSTANTE",
    title: "TODO SE DETENDRÍA... MENOS TÚ",
    subtitle: "Tu cuerpo conservaría el movimiento que ya llevaba.",
    background: ["#24102d", "#752e45"]
  },
  {
    kicker: "LA INERCIA",
    title: "EL AIRE TAMBIÉN SEGUIRÍA MOVIÉNDOSE",
    subtitle: "La atmósfera no frenaría de golpe junto con el suelo.",
    background: ["#092b42", "#16728a"]
  },
  {
    kicker: "LOS OCÉANOS",
    title: "EL AGUA TAMBIÉN SEGUIRÍA EN MOVIMIENTO",
    subtitle: "Los océanos conservarían parte de su movimiento.",
    background: ["#031b38", "#075b8b"]
  },
  {
    kicker: "UN PLANETA DIFERENTE",
    title: "EL DÍA Y LA NOCHE CAMBIARÍAN",
    subtitle: "La luz solar se distribuiría de una forma radicalmente distinta.",
    background: ["#3b1c35", "#b65b36"]
  },
  {
    kicker: "LA GRAN CONSECUENCIA",
    title: "LA TIERRA YA NO SERÍA LA MISMA",
    subtitle: "Y todo comenzaría con una sola cosa: detener su rotación.",
    background: ["#07152e", "#293d70"]
  }
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

function SceneText({ info, frame }) {
  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 15, stiffness: 90 }
  });

  const opacity = interpolate(frame, [0, 12], [0, 1], clamp);
  const translate = interpolate(entrance, [0, 1], [55, 0]);

  return (
    <div style={{
      position: "absolute",
      top: 125,
      left: 55,
      right: 55,
      color: "white",
      opacity,
      transform: `translateY(${translate}px)`,
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        display: "inline-block",
        background: "#ffffff22",
        border: "1px solid #ffffff55",
        borderRadius: 30,
        padding: "12px 20px",
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: 3
      }}>
        {info.kicker}
      </div>

      <div style={{
        marginTop: 30,
        fontSize: 65,
        lineHeight: 1.05,
        fontWeight: 900,
        letterSpacing: -2,
        textShadow: "0 5px 20px #0008"
      }}>
        {info.title}
      </div>

      <div style={{
        marginTop: 22,
        fontSize: 29,
        lineHeight: 1.35,
        color: "#e5f4ff",
        maxWidth: 900
      }}>
        {info.subtitle}
      </div>
    </div>
  );
}

function MotionLines({ frame, color = "#ffffff" }) {
  const offset = (frame * 13) % 500;

  return (
    <g opacity="0.65" stroke={color} strokeWidth="5" strokeLinecap="round">
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={i}
          x1={-300 + i * 150 + offset}
          y1={650 + i * 65}
          x2={-100 + i * 150 + offset}
          y2={610 + i * 65}
        />
      ))}
    </g>
  );
}

function FloatingParticles({ frame }) {
  return (
    <g fill="#ffffff">
      {Array.from({ length: 24 }).map((_, i) => {
        const x = (i * 173 + frame * (1 + (i % 3))) % 1080;
        const y = (i * 97 + frame * (2 + (i % 4))) % 1920;
        const radius = 3 + (i % 5);

        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={radius}
            opacity={0.25 + (i % 5) * 0.12}
          />
        );
      })}
    </g>
  );
}

function SceneArtwork({ id, frame }) {
  const pulse = 1 + Math.sin(frame / 9) * 0.035;
  const shake = Math.sin(frame * 1.8) * 8;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <FloatingParticles frame={frame} />

      {id === 0 && (
        <>
          <circle cx="540" cy="1050" r="440" fill="url(#glow)" />
          <Sun frame={frame} x={850} y={690} scale={1.1} />
          <g transform={`translate(${shake},0)`}>
            <Earth frame={frame} x={540} y={1120} scale={1.65 * pulse} />
          </g>
          <ImpactBurst
            frame={frame}
            x={540}
            y={1120}
            scale={1.8}
          />
          <MotionLines frame={frame} />
        </>
      )}

      {id === 1 && (
        <>
          <MotionLines frame={frame} color="#ffb2a3" />
          <g transform={`translate(${shake},0)`}>
            <Earth frame={frame} x={540} y={1080} scale={1.55} />
          </g>
          <ImpactBurst
            frame={frame}
            x={540}
            y={1080}
            scale={2.2}
          />
          <g
            transform={`translate(540 1640) scale(${1 + Math.sin(frame / 5) * 0.08}) translate(-540 -1640)`}
          >
            <Character
              frame={frame}
              x={540}
              y={1640}
              scale={1.45}
              emotion="surprised"
            />
          </g>
        </>
      )}

      {id === 2 && (
        <>
          <Earth frame={frame} x={540} y={1110} scale={1.35} />
          <MotionLines frame={frame} color="#8cecff" />
          <g fill="none" stroke="#8cecff" strokeWidth="12" opacity="0.8">
            {[0, 1, 2, 3].map(i => (
              <path
                key={i}
                d={`M ${-100 + ((frame * 15 + i * 330) % 1200)} ${720 + i * 100}
                    q 180 -100 360 0`}
              />
            ))}
          </g>
          <ImpactBurst
            frame={frame}
            x={540}
            y={1110}
            scale={0.8}
          />
        </>
      )}

      {id === 3 && (
        <>
          <Earth frame={frame} x={540} y={650} scale={0.9} />
          <Ocean frame={frame} y={1250} />
          <g fill="#ffffff" opacity="0.8">
            {[0, 1, 2, 3, 4].map(i => (
              <circle
                key={i}
                cx={(i * 250 + frame * 8) % 1100}
                cy={1190 + Math.sin(frame / 8 + i) * 35}
                r={12 + (i % 3) * 5}
              />
            ))}
          </g>
          <ImpactBurst
            frame={frame}
            x={540}
            y={1290}
            scale={1.2}
          />
        </>
      )}

      {id === 4 && (
        <>
          <Sun frame={frame} x={830} y={850} scale={1.6} />
          <Earth frame={frame} x={420} y={1300} scale={1.35} />
          <circle
            cx="420"
            cy="1300"
            r="270"
            fill="#07152e"
            opacity={0.38 + Math.sin(frame / 20) * 0.12}
          />
          <g stroke="#ffd78a" strokeWidth="12" opacity="0.7">
            <path d="M 650 1050 L 900 920" />
            <path d="M 680 1120 L 960 1060" />
            <path d="M 650 1190 L 900 1200" />
          </g>
        </>
      )}

      {id === 5 && (
        <>
          <circle cx="540" cy="1020" r="480" fill="url(#glow)" />
          <Earth frame={frame} x={540} y={1040} scale={1.45} />
          <Sun frame={frame} x={900} y={600} scale={0.85} />
          <Character
            frame={frame}
            x={540}
            y={1630}
            scale={1.45}
            emotion="surprised"
          />
          <ImpactBurst
            frame={frame}
            x={540}
            y={1040}
            scale={0.75}
          />
        </>
      )}
    </svg>
  );
}

function AnimatedScene({ scene, index }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const info = scenesInfo[index] || scenesInfo[0];
  const fadeIn = interpolate(frame, [0, 15], [0, 1], clamp);
  const zoom = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 65 }
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${info.background[0]}, ${info.background[1]})`,
        overflow: "hidden",
        opacity: fadeIn
      }}
    >
      <SceneArtwork id={index} frame={frame} />

      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #00000033 0%, transparent 35%, transparent 65%, #00000066 100%)"
      }} />

      <SceneText info={info} frame={frame} />

      <div style={{
        position: "absolute",
        bottom: 115,
        left: 55,
        right: 55,
        height: 7,
        borderRadius: 20,
        background: "#ffffff33"
      }}>
        <div style={{
          height: "100%",
          width: `${Math.min(100, (frame / (scene.duration * fps)) * 100)}%`,
          background: "#ffffff",
          borderRadius: 20
        }} />
      </div>
    </AbsoluteFill>
  );
}

export default function TimelineEngine({ scenes = [] }) {
  let cursor = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#07152e" }}>
      {scenes.map((scene, index) => {
        const durationInFrames = Math.max(
          1,
          Math.round(scene.duration * 30)
        );

        const from = cursor;
        cursor += durationInFrames;

        return (
          <Sequence
            key={scene.id ?? index}
            from={from}
            durationInFrames={durationInFrames}
          >
            <AnimatedScene scene={scene} index={index} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
