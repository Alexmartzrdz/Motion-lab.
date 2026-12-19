
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("science");
  const [project, setProject] = useState(null);

  const templates = [
    { id: "world", icon: "🌍", name: "Mundo" },
    { id: "stories", icon: "🎭", name: "Historias" },
    { id: "science", icon: "🪐", name: "Ciencia" },
    { id: "objects", icon: "🃏", name: "Objetos" }
  ];

  function createProject() {
    if (!topic.trim()) return;

    setProject({
      title: topic.trim(),
      template: style,
      duration: 60,
      fps: 30,
      width: 1080,
      height: 1920,
      language: "es-MX"
    });
  }

  return (
    <main className="studio">
      <header>
        <span className="version">STUDIO V1.0</span>
        <h1>MOTION LAB</h1>
        <p>Historias que cobran vida.</p>
      </header>

      <section className="panel">
        <h2>Nuevo proyecto</h2>

        <label>Tema del video</label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="¿Qué acabó realmente con los dinosaurios?"
        />

        <h3>Estilo visual</h3>

        <div className="templates">
          {templates.map((item) => (
            <button
              key={item.id}
              className={
                style === item.id
                  ? "template active"
                  : "template"
              }
              onClick={() => setStyle(item.id)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="settings">
          <p>Duración: 60 segundos</p>
          <p>Formato: vertical 9:16</p>
          <p>Resolución: 1080p</p>
          <p>Narración prevista: IA español</p>
        </div>

        <button
          className="generate"
          onClick={createProject}
          disabled={!topic.trim()}
        >
          Crear proyecto
        </button>
      </section>

      {project && (
        <section className="panel">
          <h2>Proyecto creado</h2>
          <h3>{project.title}</h3>
          <p>Configuración inicial preparada.</p>
          <p>Motor audiovisual pendiente de integración.</p>
          <pre>{JSON.stringify(project, null, 2)}</pre>
        </section>
      )}

      <footer>MOTION LAB — Production Studio</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <App />
);
