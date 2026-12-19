import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import DinosaurVideo from "./DinosaurVideoV2";
import "./styles.css";

function App() {
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState("science");
  const [preview, setPreview] = useState(false);

  const templates = [
    ["world", "🌍 Mundo"],
    ["stories", "🎭 Historias"],
    ["science", "🔬 Ciencia"],
    ["objects", "📦 Objetos"]
  ];

  return (
    <main style={{
      maxWidth: 600,
      margin: "auto",
      padding: 20,
      color: "white"
    }}>
      <h1>MOTION LAB</h1>
      <p>Historias que cobran vida.</p>

      <h3>Tema del video</h3>

      <textarea
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Escribe el tema de tu video..."
        style={{ width: "100%", minHeight: 100 }}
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
            style={{
              padding: 15,
              borderRadius: 12,
              border: "1px solid #7656db",
              background: template === id
                ? "#7656db"
                : "#202033",
              color: "white"
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <button
        onClick={() => setPreview(true)}
        style={{
          width: "100%",
          marginTop: 20,
          padding: 16,
          border: "none",
          borderRadius: 12,
          background: "#7656db",
          color: "white",
          fontWeight: "bold"
        }}
      >
        Reproducir video de prueba
      </button>

      {preview && (
        <section style={{ marginTop: 25 }}>
          <h3>Vista previa</h3>
          <Player
            component={DinosaurVideo}
            durationInFrames={300}
            compositionWidth={1080}
            compositionHeight={1920}
            fps={30}
            controls
            autoPlay
            loop
            style={{
              width: "100%",
              maxWidth: 360,
              aspectRatio: "9 / 16",
              margin: "auto",
              borderRadius: 12,
              overflow: "hidden"
            }}
          />
          <p>Prototipo · 10 segundos · 1080 × 1920</p>
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
