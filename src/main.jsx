import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import TimelineEngine from "./TimelineEngine";
import MotionDemoV7 from "./MotionDemoV7";
import "./styles.css";

function App() {
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState("science");
  const [duration, setDuration] = useState(60);
  const [customDuration, setCustomDuration] = useState(150);
  const [preview, setPreview] = useState(null);
  const [version, setVersion] = useState(0);

  const templates = [
    ["world", "🌍 Mundo"],
    ["stories", "🎭 Historias"],
    ["science", "🔬 Ciencia"],
    ["objects", "📦 Objetos"]
  ];

  const actualDuration =
    duration === "custom" ? customDuration : duration;

  const templateNames = {
    world: "EXPLORANDO EL MUNDO",
    stories: "UNA HISTORIA",
    science: "DESCUBRIMIENTO",
    objects: "¿CÓMO FUNCIONA?"
  };

  const sceneTitles = [
    ["EL COMIENZO", "Todo empieza con una pregunta."],
    ["EL CONTEXTO", "Hay algo que necesitamos entender."],
    ["LO QUE OCURRE", "Las piezas comienzan a encajar."],
    ["EL DETALLE", "Aquí aparece algo sorprendente."],
    ["EL IMPACTO", "Las consecuencias van más allá."],
    ["LA CONCLUSIÓN", "Ahora conoces una nueva perspectiva."]
  ];

  const baseFrames = Math.floor(actualDuration * 30 / 6);
  const extraFrames = actualDuration * 30 - baseFrames * 6;

  const scenes = sceneTitles.map(([label, subtitle], index) => ({
    id: index,
    duration: (baseFrames + (index < extraFrames ? 1 : 0)) / 30,
    label: index === 0 ? templateNames[template] : label,
    title: index === 0
      ? (topic.trim() || "Un tema por descubrir").toUpperCase()
      : label,
    subtitle
  }));

  function playVideo(mode) {
    setVersion(v => v + 1);
    setPreview(mode);
  }

  const buttonStyle = selected => ({
    padding: 14,
    borderRadius: 12,
    border: "1px solid #7656db",
    background: selected ? "#7656db" : "#202033",
    color: "white",
    fontWeight: "bold"
  });

  const isDemo = preview === "v7";

  return (
    <main style={{
      maxWidth: 600,
      margin: "auto",
      padding: 20,
      color: "white"
    }}>
      <h1>MOTION LAB</h1>
      <p>Historias que cobran vida.</p>

      <section style={{
        padding: 18,
        borderRadius: 16,
        background: "#202033",
        border: "1px solid #7656db",
        marginBottom: 25
      }}>
        <h2>Scene World V7</h2>

        <p style={{ color: "#c9c5e0" }}>
          Prueba experimental de animación vectorial,
          escenarios, personajes y cámara.
        </p>

        <button
          onClick={() => playVideo("v7")}
          style={{
            width: "100%",
            padding: 16,
            border: "none",
            borderRadius: 12,
            background: "#7656db",
            color: "white",
            fontWeight: "bold"
          }}
        >
          ▶ Reproducir demo V7 · 10 segundos
        </button>
      </section>

      {preview && (
        <section style={{ marginBottom: 30 }}>
          <h3>
            {isDemo
              ? "Vista previa · Scene World V7"
              : "Vista previa · Timeline Engine"}
          </h3>

          <Player
            key={version}
            component={isDemo ? MotionDemoV7 : TimelineEngine}
            inputProps={isDemo ? {} : { scenes }}
            durationInFrames={isDemo ? 300 : actualDuration * 30}
            compositionWidth={1080}
            compositionHeight={1920}
            fps={30}
            controls
            autoPlay
            style={{
              width: "100%",
              maxWidth: 360,
              aspectRatio: "9 / 16",
              margin: "auto",
              borderRadius: 12,
              overflow: "hidden"
            }}
          />

          <p style={{ color: "#aaa", fontSize: 13 }}>
            {isDemo
              ? "Demostración visual de 10 segundos. Sin audio."
              : "Motor experimental de escenas preprogramadas."}
          </p>
        </section>
      )}

      <h3>¿Qué video quieres crear?</h3>

      <textarea
        value={topic}
        onChange={e => setTopic(e.target.value)}
        placeholder="Describe tu tema o explica cómo imaginas el video..."
        style={{
          width: "100%",
          minHeight: 120,
          padding: 12,
          borderRadius: 12,
          boxSizing: "border-box"
        }}
      />

      <h3>Estilo de animación</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10
      }}>
        {templates.map(([id, name]) => (
          <button
            key={id}
            onClick={() => setTemplate(id)}
            style={buttonStyle(template === id)}
          >
            {name}
          </button>
        ))}
      </div>

      <h3>Duración del video</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 8
      }}>
        {[30, 60, 90, 120].map(seconds => (
          <button
            key={seconds}
            onClick={() => setDuration(seconds)}
            style={buttonStyle(duration === seconds)}
          >
            {seconds < 60
              ? `${seconds} s`
              : `${seconds / 60} min`}
          </button>
        ))}
      </div>

      <button
        onClick={() => setDuration("custom")}
        style={{
          ...buttonStyle(duration === "custom"),
          width: "100%",
          marginTop: 10
        }}
      >
        Duración personalizada
      </button>

      {duration === "custom" && (
        <div style={{ marginTop: 12 }}>
          <label>Duración en segundos</label>
          <input
            type="number"
            min="30"
            max="600"
            value={customDuration}
            onChange={e =>
              setCustomDuration(
                Math.max(30, Math.min(600, Number(e.target.value)))
              )
            }
            style={{
              width: "100%",
              padding: 12,
              marginTop: 8,
              boxSizing: "border-box"
            }}
          />
        </div>
      )}

      <p style={{ color: "#bbb" }}>
        Duración: {actualDuration} segundos
      </p>

      <button
        onClick={() => playVideo("timeline")}
        style={{
          width: "100%",
          marginTop: 15,
          padding: 16,
          border: "none",
          borderRadius: 12,
          background: "#7656db",
          color: "white",
          fontWeight: "bold"
        }}
      >
        ▶ Generar vista previa anterior
      </button>

      <p style={{ color: "#aaa", fontSize: 13 }}>
        La generación automática por tema todavía
        está en desarrollo.
      </p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
