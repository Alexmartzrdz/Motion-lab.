
import React from "react";

export const V8_SCRIPT = [
  {
    start: 0,
    end: 5,
    title: "¿Y SI LA TIERRA SE DETUVIERA?",
    text: "¿Y si la Tierra se detuviera de golpe? Tú seguirías en movimiento."
  },
  {
    start: 5,
    end: 12,
    title: "TODO ESTÁ GIRANDO",
    text: "Aunque no lo notes, todo lo que está sobre el planeta se mueve junto con él."
  },
  {
    start: 12,
    end: 20,
    title: "INERCIA",
    text: "Si el suelo frenara de repente, el aire y los objetos conservarían su movimiento por inercia."
  },
  {
    start: 20,
    end: 28,
    title: "1,670 KM/H",
    text: "En el ecuador, la superficie gira a unos mil seiscientos setenta kilómetros por hora. Cerca de los polos, mucho menos."
  },
  {
    start: 28,
    end: 36,
    title: "VIENTOS EXTREMOS",
    text: "Los vientos extremos y los objetos arrastrados podrían devastar ciudades enteras."
  },
  {
    start: 36,
    end: 44,
    title: "OCÉANOS EN MOVIMIENTO",
    text: "Los océanos también conservarían su movimiento, provocando enormes desplazamientos de agua e inundaciones costeras."
  },
  {
    start: 44,
    end: 52,
    title: "UN DÍA DE UN AÑO",
    text: "Si la Tierra siguiera orbitando el Sol sin rotar, un ciclo de día y noche duraría aproximadamente un año."
  },
  {
    start: 52,
    end: 60,
    title: "NUESTRO PLANETA",
    text: "Por suerte, no conocemos ningún mecanismo que pueda detener la Tierra así de repente."
  }
];

const clamp = (n, min, max) =>
  Math.max(min, Math.min(max, n));

export default function TypographyV8({ frame = 0 }) {
  const time = frame / 30;

  const scene =
    V8_SCRIPT.find(
      s => time >= s.start && time < s.end
    ) || V8_SCRIPT[V8_SCRIPT.length - 1];

  const local = time - scene.start;
  const duration = scene.end - scene.start;

  const entrance = clamp(local / 0.35, 0, 1);
  const scale =
    0.8 + 0.2 * entrance +
    Math.sin(entrance * Math.PI) * 0.12;

  const titleOpacity =
    entrance * clamp((3.2 - local) / 0.4, 0, 1);

  const words = scene.text.split(" ");

  const activeWord = clamp(
    Math.floor((local / duration) * words.length),
    0,
    words.length - 1
  );

  const groupStart = Math.floor(activeWord / 4) * 4;
  const visibleWords = words.slice(groupStart, groupStart + 4);

  const pulse =
    1 + Math.sin(local * 15) * 0.025;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden"
      }}
    >
      {/* Animated headline */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 65,
          right: 65,
          textAlign: "center",
          fontSize: scene.start === 0 ? 94 : 80,
          fontWeight: 1000,
          lineHeight: 1.02,
          letterSpacing: -3,
          color: "#FFE45C",
          WebkitTextStroke: "2px #171717",
          textShadow: "0 8px 0 #171717",
          opacity: titleOpacity,
          transform: `translateY(${(1 - entrance) * -80}px) scale(${scale})`
        }}
      >
        {scene.title}
      </div>

      {/* Animated subtitles */}
      <div
        style={{
          position: "absolute",
          bottom: 310,
          left: 65,
          right: 65,
          display: "flex",
          justifyContent: "center"
        }}
      >
        <div
          style={{
            background: "rgba(12,18,28,0.88)",
            borderRadius: 24,
            padding: "20px 30px",
            textAlign: "center",
            fontSize: 57,
            fontWeight: 900,
            lineHeight: 1.15,
            color: "white",
            textShadow: "0 3px 5px #000"
          }}
        >
          {visibleWords.map((word, index) => {
            const active = groupStart + index === activeWord;

            return (
              <span
                key={groupStart + index}
                style={{
                  display: "inline-block",
                  margin: "3px 7px",
                  color: active ? "#FFE45C" : "#FFFFFF",
                  transform: active
                    ? `scale(${pulse * 1.09})`
                    : "scale(1)"
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
