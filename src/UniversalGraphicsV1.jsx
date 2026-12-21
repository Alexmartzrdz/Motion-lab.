
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring
} from "remotion";

const num = (value, fallback = 0) =>
  Number.isFinite(Number(value))
    ? Number(value)
    : fallback;

function Graphic({ item, frame, fps, length }) {
  const motion = item.motion || {};
  const delay = num(motion.delay) * fps;
  const time = Math.max(0, frame - delay);

  const progress = Math.min(
    1,
    time / Math.max(1, length - delay)
  );

  const entrance = spring({
    frame: time,
    fps,
    config: {
      damping: 18,
      stiffness: 90
    }
  });

  let x = num(item.x);
  let y = num(item.y);
  let scale = num(item.scale, 1);
  let rotation = num(item.rotation);
  let opacity = num(item.opacity, 1);

  switch (motion.type) {
    case "float":
      y += Math.sin(time / 12) *
        num(motion.amplitude, 20);
      break;

    case "pulse":
      scale *= 1 + Math.sin(time / 8) * 0.08;
      break;

    case "rotate":
      rotation += progress *
        num(motion.degrees, 360);
      break;

    case "move":
      x += progress * num(motion.dx);
      y += progress * num(motion.dy);
      break;

    case "zoom":
      scale *= interpolate(
        progress,
        [0, 1],
        [1, num(motion.to, 1.3)]
      );
      break;

    case "pop":
      scale *= entrance;
      break;

    case "fade":
      opacity *= Math.min(1, time / 15);
      break;

    default:
      break;
  }

  if (frame < delay) opacity = 0;

  const style = {
    fill: item.fill || "none",
    stroke: item.stroke || "none",
    strokeWidth: num(item.strokeWidth, 0),
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  let shape = null;

  switch (item.type) {
    case "circle":
      shape = (
        <circle
          r={num(item.r, 50)}
          {...style}
        />
      );
      break;

    case "ellipse":
      shape = (
        <ellipse
          rx={num(item.rx, 80)}
          ry={num(item.ry, 40)}
          {...style}
        />
      );
      break;

    case "rect":
      shape = (
        <rect
          x={-num(item.width, 100) / 2}
          y={-num(item.height, 100) / 2}
          width={num(item.width, 100)}
          height={num(item.height, 100)}
          rx={num(item.radius)}
          {...style}
        />
      );
      break;

    case "path":
      shape = (
        <path
          d={String(item.d || "")}
          {...style}
        />
      );
      break;

    case "polygon":
      shape = (
        <polygon
          points={String(item.points || "")}
          {...style}
        />
      );
      break;

    case "line":
      shape = (
        <line
          x1={num(item.x1)}
          y1={num(item.y1)}
          x2={num(item.x2)}
          y2={num(item.y2)}
          {...style}
        />
      );
      break;

    case "text":
      shape = (
        <text
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={num(item.fontSize, 48)}
          fontWeight={item.fontWeight || 700}
          fill={item.fill || "#FFFFFF"}
          fontFamily="Arial, sans-serif"
        >
          {String(item.text || "")}
        </text>
      );
      break;

    case "group":
      shape = (
        <>
          {(Array.isArray(item.children)
            ? item.children
            : []
          ).slice(0, 150).map((child, index) => (
            <Graphic
              key={index}
              item={child}
              frame={frame}
              fps={fps}
              length={length}
            />
          ))}
        </>
      );
      break;

    default:
      return null;
  }

  return (
    <g
      opacity={opacity}
      transform={
        `translate(${x} ${y}) ` +
        `rotate(${rotation}) scale(${scale})`
      }
    >
      {shape}
    </g>
  );
}

export default function UniversalGraphicsV1({
  scenes = [],
  title = ""
}) {
  const frame = useCurrentFrame();

  const {
    fps,
    durationInFrames
  } = useVideoConfig();

  const total = scenes.reduce(
    (sum, scene) =>
      sum + Math.max(1, num(scene.duration, 8)),
    0
  );

  let selected = scenes[0] || {};
  let start = 0;
  let end = durationInFrames;
  let accumulated = 0;
  let sceneIndex = 0;

  for (let i = 0; i < scenes.length; i++) {
    const weight = Math.max(
      1,
      num(scenes[i].duration, 8)
    );

    const next = Math.round(
      ((accumulated + weight) /
        Math.max(1, total)) *
        durationInFrames
    );

    if (frame < next || i === scenes.length - 1) {
      selected = scenes[i];
      sceneIndex = i;

      start = Math.round(
        (accumulated / Math.max(1, total)) *
          durationInFrames
      );

      end = next;
      break;
    }

    accumulated += weight;
  }

  const localFrame = Math.max(0, frame - start);
  const length = Math.max(1, end - start);
  const progress = Math.min(1, localFrame / length);

  const graphics = selected.graphics || {};
  const elements = Array.isArray(graphics.elements)
    ? graphics.elements
    : [];

  const camera = graphics.camera || {};

  const zoom = interpolate(
    progress,
    [0, 1],
    [
      num(camera.startZoom, 1),
      num(camera.endZoom, 1.08)
    ]
  );

  const panX = progress * num(camera.panX);
  const panY = progress * num(camera.panY);

  return (
    <AbsoluteFill
      style={{
        background: "#091322",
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
          <linearGradient
            id="sceneBackground"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor={
                graphics.background || "#14263E"
              }
            />
            <stop
              offset="100%"
              stopColor={
                graphics.backgroundEnd || "#050912"
              }
            />
          </linearGradient>
        </defs>

        <rect
          width="1080"
          height="1920"
          fill="url(#sceneBackground)"
        />

        <g
          transform={
            `translate(${540 + panX} ${960 + panY}) ` +
            `scale(${zoom}) translate(-540 -960)`
          }
        >
          {elements.slice(0, 200).map((item, index) => (
            <Graphic
              key={`${sceneIndex}-${index}`}
              item={item}
              frame={localFrame}
              fps={fps}
              length={length}
            />
          ))}
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          top: 95,
          left: 65,
          right: 65,
          color: "#FFFFFF",
          fontSize: 25,
          letterSpacing: 5,
          fontWeight: 700,
          opacity: 0.7
        }}
      >
        MOTION LAB
      </div>

      <div
        style={{
          position: "absolute",
          top: 165,
          left: 65,
          right: 65,
          color: "white",
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.05,
          textShadow: "0 5px 20px #00000088"
        }}
      >
        {selected.onScreenText || title}
      </div>

      {elements.length === 0 && (
        <div
          style={{
            position: "absolute",
            top: "48%",
            width: "100%",
            textAlign: "center",
            color: "#FFFFFF88",
            fontSize: 30
          }}
        >
          Escena sin gráficos generados
        </div>
      )}

      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 65,
          right: 65,
          color: "#FFFFFF",
          fontSize: 37,
          lineHeight: 1.3,
          textAlign: "center",
          textShadow: "0 3px 12px #000000"
        }}
      >
        {selected.narration || ""}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 95,
          left: 65,
          right: 65,
          height: 8,
          background: "#FFFFFF25",
          borderRadius: 20,
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${
              (frame / Math.max(1, durationInFrames - 1)) * 100
            }%`,
            height: "100%",
            background: "#FFE45C",
            borderRadius: 20
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
