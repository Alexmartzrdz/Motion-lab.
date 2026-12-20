
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig
} from "remotion";

import SceneWorld from "./SceneWorld";
import { Earth } from "./VisualElements";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
};

function KineticText({
  children,
  frame,
  start = 0,
  color = "white",
  size = 85,
  top = 220
}) {
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - start),
    fps,
    config: {
      damping: 12,
      stiffness: 160
    }
  });

  if (frame < start) return null;

  return (
    <div style={{
      position: "absolute",
      top,
      left: 35,
      right: 35,
      textAlign: "center",
      fontFamily: "Arial, sans-serif",
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.05,
      color,
      WebkitTextStroke: "2px #172333",
      paintOrder: "stroke fill",
      textShadow: "0 6px 0 #172333, 0 10px 15px #0005",
      transform: `scale(${progress})`
    }}>
      {children}
    </div>
  );
}

function SpaceScene({ frame }) {
  const rotationFrame = Math.min(frame * 4, 32);

  const zoom = interpolate(
    frame,
    [32, 60],
    [1, 4.5],
    clamp
  );

  const shake = frame > 8 && frame < 22
    ? Math.sin(frame * 2.5) * 18
    : 0;

  return (
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at center, #193f65, #040c1c)"
    }}>
      <svg viewBox="0 0 1080 1920"
        width="100%"
        height="100%">

        {Array.from({ length: 80 }).map((_, i) => (
          <circle
            key={i}
            cx={(i * 137) % 1080}
            cy={(i * 263) % 1920}
            r={2 + i % 4}
            fill="white"
            opacity={.35 + (i % 5) * .12}
          />
        ))}

        <g transform={`translate(${shake} 0) translate(540 1080) scale(${zoom}) translate(-540 -1080)`}>

          <ellipse
            cx="540"
            cy="1080"
            rx="445"
            ry="140"
            transform="rotate(-18 540 1080)"
            fill="none"
            stroke="#78d9ff"
            strokeWidth="10"
            strokeDasharray="30 22"
            opacity={frame < 9 ? .9 : .15}
          />

          <Earth
            frame={rotationFrame}
            x={540}
            y={1080}
            scale={1.9}
          />
        </g>
      </svg>

      <KineticText
        frame={frame}
        size={94}
        top={230}
      >
        ¿Y SI LA TIERRA
      </KineticText>

      <KineticText
        frame={frame}
        start={9}
        size={110}
        color="#ffdf45"
        top={450}
      >
        SE DETUVIERA?
      </KineticText>
    </AbsoluteFill>
  );
}

function SpeedCounter({ frame }) {
  const count = Math.round(
    interpolate(frame, [240, 282], [0, 1670], clamp)
  );

  const angle = interpolate(
    count,
    [0, 1670],
    [-125, 125]
  );

  return (
    <div style={{
      position: "absolute",
      top: 170,
      left: 110,
      right: 110,
      textAlign: "center",
      color: "white",
      fontFamily: "Arial, sans-serif"
    }}>
      <svg viewBox="0 0 600 400" width="100%">
        <path
          d="M85 320 A240 240 0 1 1 515 320"
          stroke="#203746"
          strokeWidth="55"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M85 320 A240 240 0 1 1 515 320"
          stroke="#ffca36"
          strokeWidth="34"
          fill="none"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${count / 1670 * 100} 100`}
        />

        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={i}
            x1="300"
            y1="25"
            x2="300"
            y2="58"
            stroke="white"
            strokeWidth="5"
            transform={`rotate(${-125 + i * 25} 300 255)`}
          />
        ))}

        <g transform={`rotate(${angle} 300 255)`}>
          <path
            d="M285 265 L300 75 L315 265Z"
            fill="#ef5143"
            stroke="#742c2b"
            strokeWidth="4"
          />
        </g>

        <circle cx="300" cy="255" r="24" fill="#243746" />
      </svg>

      <div style={{
        fontSize: 150,
        fontWeight: 900,
        color: "#ffdc36",
        textShadow: "0 7px 0 #263746"
      }}>
        {count.toLocaleString("es-MX")}
      </div>

      <div style={{
        fontSize: 70,
        fontWeight: 900,
        textShadow: "0 5px 0 #263746"
      }}>
        KM/H
      </div>

      <div style={{
        fontSize: 38,
        fontWeight: 800,
        marginTop: 25,
        background: "#243746",
        borderRadius: 20,
        padding: 18
      }}>
        VELOCIDAD EN EL ECUADOR
      </div>
    </div>
  );
}

export default function MotionDemoV7() {
  const frame = useCurrentFrame();

  const cityFrame = Math.max(0, frame - 60);

  const wind = interpolate(
    frame,
    [145, 175, 210, 240],
    [0, .65, 1, .8],
    clamp
  );

  const camera = interpolate(
    frame,
    [60, 100, 145, 180, 240, 299],
    [1.05, 1.15, 1.18, 1.32, 1.18, 1.08],
    clamp
  );

  const shake = frame >= 145 && frame < 165
    ? Math.sin(frame * 2) * 12
    : 0;

  if (frame < 60) {
    return <SpaceScene frame={frame} />;
  }

  return (
    <AbsoluteFill style={{
      background: "#87cbe8",
      overflow: "hidden"
    }}>

      <AbsoluteFill style={{
        transform: `translateX(${shake}px)`
      }}>
        <SceneWorld
          frame={cityFrame}
          wind={wind}
          camera={camera}
        />
      </AbsoluteFill>

      {frame < 145 && (
        <>
          <KineticText
            frame={frame}
            start={60}
            top={200}
            size={88}
          >
            TODO PARECE
          </KineticText>

          <KineticText
            frame={frame}
            start={78}
            top={310}
            color="#ffdf45"
            size={110}
          >
            NORMAL...
          </KineticText>
        </>
      )}

      {frame >= 145 && frame < 240 && (
        <>
          <KineticText
            frame={frame}
            start={145}
            top={170}
            size={86}
          >
            PERO EL AIRE
          </KineticText>

          <KineticText
            frame={frame}
            start={160}
            top={285}
            color="#ffdf45"
            size={100}
          >
            SIGUE MOVIÉNDOSE
          </KineticText>

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{
              position: "absolute",
              inset: 0
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => {
              const x =
                ((frame * 23 + i * 290) % 1500) - 300;

              return (
                <path
                  key={i}
                  d={`M${x} ${650 + i * 130}
                  q120 -45 240 0`}
                  stroke="white"
                  strokeWidth="9"
                  fill="none"
                  opacity=".65"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </>
      )}

      {frame >= 240 && (
        <>
          <AbsoluteFill style={{
            background: "#132b4566"
          }} />
          <SpeedCounter frame={frame} />
        </>
      )}

    </AbsoluteFill>
  );
}
