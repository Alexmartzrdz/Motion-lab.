
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig
} from "remotion";

const COLORS = {
  background: "#101827",
  accent: "#FFD166",
  text: "#FFFFFF",
  muted: "#AAB6C8"
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
};

function SceneBackground({ index, frame }) {
  const palettes = [
    ["#123B50", "#267C83"],
    ["#35224D", "#A34D72"],
    ["#183B35", "#5C936B"],
    ["#49321F", "#C17A43"]
  ];

  const palette = palettes[index % palettes.length];
  const movement = Math.sin(frame * 0.025) * 35;

  return (
    <>
      <rect width="1080" height="1920"
        fill={palette[0]} />

      <circle
        cx={780 + movement}
        cy={620}
        r={260 + Math.sin(frame * 0.04) * 18}
        fill={palette[1]}
        opacity=".75"
      />

      <circle
        cx={180 - movement}
        cy={1350}
        r="330"
        fill={palette[1]}
        opacity=".35"
      />

      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 173 + frame * (1 + i % 3)) % 1080}
          cy={(i * 257 + frame * 0.7) % 1920}
          r={8 + i % 5 * 7}
          fill="#FFFFFF"
          opacity=".12"
        />
      ))}
    </>
  );
}

function SceneContent({ scene, localFrame }) {
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 14,
      stiffness: 90
    }
  });

  const offset = interpolate(
    entrance,
    [0, 1],
    [100, 0],
    clamp
  );

  const scale = interpolate(
    entrance,
    [0, 1],
    [.75, 1],
    clamp
  );

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
      >
        <SceneBackground
          index={scene.id}
          frame={localFrame}
        />

        <g transform={`translate(0 ${offset}) scale(${scale})`}
          style={{ transformOrigin: "540px 900px" }}>

          <rect
            x="75"
            y="570"
            width="930"
            height="650"
            rx="55"
            fill="#FFFFFF"
            opacity=".10"
          />

          <text
            x="540"
            y="800"
            textAnchor="middle"
            fontSize="65"
            fontWeight="900"
            fill={COLORS.accent}
            fontFamily="Arial"
          >
            {scene.label}
          </text>

          <text
            x="540"
            y="950"
            textAnchor="middle"
            fontSize="48"
            fontWeight="bold"
            fill={COLORS.text}
            fontFamily="Arial"
          >
            {scene.title}
          </text>

          <text
            x="540"
            y="1040"
            textAnchor="middle"
            fontSize="30"
            fill={COLORS.muted}
            fontFamily="Arial"
          >
            {scene.subtitle}
          </text>
        </g>

        <text
          x="540"
          y="1790"
          textAnchor="middle"
          fill="#FFFFFF"
          opacity=".65"
          fontSize="26"
          letterSpacing="7"
          fontFamily="Arial"
        >
          MOTION LAB
        </text>
      </svg>
    </AbsoluteFill>
  );
}

function TimelineScene({ scene, duration, index }) {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(
    frame,
    [duration - 12, duration],
    [1, 0],
    clamp
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SceneContent
        scene={scene}
        localFrame={frame}
      />
    </AbsoluteFill>
  );
}

export default function TimelineEngine({
  scenes,
  fps = 30
}) {
  let cursor = 0;

  return (
    <AbsoluteFill style={{
      background: COLORS.background
    }}>
      {scenes.map((scene, index) => {
        const duration = Math.max(
          1,
          Math.round(scene.duration * fps)
        );

        const from = cursor;
        cursor += duration;

        return (
          <Sequence
            key={`${scene.id}-${index}`}
            from={from}
            durationInFrames={duration}
          >
            <TimelineScene
              scene={scene}
              duration={duration}
              index={index}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
