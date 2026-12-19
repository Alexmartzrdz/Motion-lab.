import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import DinosaurVideo, {
  enableMotionAudio
} from "./DinosaurVideoV4";
import "./styles.css";

function App() {
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState("science");
  const [preview, setPreview] = useState(false);
  const [version, setVersion] = useState(0);

  const templates = [
    ["world", "🌍 Mundo"],
    ["stories", "🎭 Historias"],
    ["science", "🔬 Ciencia"],
    ["objects", "📦 Objetos"],
  ];

  function playVideo() {
    enableMotionAudio();
    setVersion(v => v + 1);
    setPreview(true);
  }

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
        onChange={e => setTopic(e.target.value)}
        placeholder="Escribe el tema de tu video..."
        style={{
          width: "100%",
          minHeight: 100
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
            style={{
              padding: 15,
              borderRadius: 12,
              border: "1px solid #7656db",
              background:
                template === id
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
        onClick={playVideo}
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
        ▶ Reproducir V4 con audio
      </button>

      {preview && (
        <section style={{ marginTop: 25 }}>
          <h3>Vista previa · V4</h3>

          <Player
            key={version}
            component={DinosaurVideo}
            durationInFrames={900}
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

          <p>
            V4 Cartoon · 30 segundos · 1080 × 1920
          </p>

          <p style={{
            color: "#aaa",
            fontSize: 13
          }}>
            Narración, música y efectos experimentales.
          </p>
        </section>
      )}
    </main>
  );
}

createRoot(
  document.getElementById("root")
).render(<App />);
