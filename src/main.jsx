import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import TimelineEngine from "./TimelineEngineV9";
import MotionDemoV7 from "./CinematicDemoV10";
import "./styles.css";

const TTS_URL = "https://motion-lab-tts.alexmartzrdz.workers.dev/";
const AI_URL = "https://motion-lab-ai.alexmartzrdz.workers.dev/";
function App() {
  const [topic, setTopic] = useState("");
  const [narration, setNarration] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [aiStatus, setAiStatus] = useState("idle");
  const [aiError, setAiError] = useState("");
  const [aiPlan, setAiPlan] = useState(null);
  const [template, setTemplate] = useState("science");
  const [duration, setDuration] = useState(60);
  const [customDuration, setCustomDuration] = useState(150);
  const [preview, setPreview] = useState(null);
  const [version, setVersion] = useState(0);

  const [audioUrl, setAudioUrl] = useState(null);
  const [ttsStatus, setTtsStatus] = useState("idle");
  const [ttsError, setTtsError] = useState("");

  const playerRef = useRef(null);
  const audioRef = useRef(null);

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
    if (audioRef.current) {
      audioRef.current.pause();
    }

    setVersion(v => v + 1);
    setPreview(mode);
  }
  async function generatePlan() {
  if (!topic.trim()) {
    setAiError("Escribe primero el tema del video.");
    return;
  }

  if (!accessToken.trim()) {
    setAiError("Introduce tu contraseña de acceso.");
    return;
  }

  setAiStatus("loading");
  setAiError("");
  setAiPlan(null);

  try {
    const response = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken.trim()}`
      },
      body: JSON.stringify({
        topic: topic.trim(),
        template,
        duration: actualDuration
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.details || result.error || "No se pudo generar el plan."
      );
    }

    if (!result.plan || !Array.isArray(result.plan.scenes)) {
      throw new Error("Gemini devolvió un plan incompleto.");
    }

    setAiPlan(result.plan);
    setNarration(result.plan.narration || "");
    setAiStatus("success");

  } catch (error) {
    setAiStatus("error");
    setAiError(error.message);
  }
  }
  async function generateAudio() {
    if (!accessToken.trim()) {
      setTtsError("Introduce tu contraseña de acceso.");
      return;
    }

    if (!narration.trim()) {
      setTtsError("Escribe primero la narración.");
      return;
    }

    if (narration.trim().length > 10000) {
      setTtsError("La narración supera los 10,000 caracteres.");
      return;
    }

    setTtsStatus("loading");
    setTtsError("");

    try {
      const response = await fetch(TTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken.trim()}`
        },
        body: JSON.stringify({
          text: narration.trim()
        })
      });

      if (response.status === 401) {
        throw new Error(
          "Acceso no autorizado. Revisa tu contraseña o la API Key de ElevenLabs."
        );
      }

      if (!response.ok) {
        const message = await response.text();
        throw new Error(
          message || "No se pudo generar el audio."
        );
      }

      const blob = await response.blob();

      if (!blob.size) {
        throw new Error("ElevenLabs devolvió un audio vacío.");
      }

      const newUrl = URL.createObjectURL(blob);

      setAudioUrl(newUrl);
      setTtsStatus("success");

      setPreview("timeline");
      setVersion(v => v + 1);

    } catch (error) {
      setTtsStatus("error");
      setTtsError(error.message);
    }
  }

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  useEffect(() => {
    const player = playerRef.current;
    const audio = audioRef.current;

    if (!player || !audio || !audioUrl || preview !== "timeline") {
      return;
    }

    const syncAudio = (frame) => {
      const targetTime = frame / 30;

      if (!Number.isFinite(audio.duration)) return;

      if (targetTime >= audio.duration) {
        audio.pause();
        return;
      }

      if (Math.abs(audio.currentTime - targetTime) > 0.3) {
        audio.currentTime = targetTime;
      }

      if (player.isPlaying() && audio.paused) {
        audio.play().catch(() => {});
      }
    };

    const handlePlay = () => {
      syncAudio(player.getCurrentFrame());

      if (
        Number.isFinite(audio.duration) &&
        player.getCurrentFrame() / 30 >= audio.duration
      ) {
        return;
      }

      audio.play().catch(() => {
        setTtsError(
          "Pulsa reproducir otra vez para iniciar el audio."
        );
      });
    };

    const handlePause = () => {
      audio.pause();
    };

    const handleFrame = (event) => {
      syncAudio(event.detail.frame);
    };

    const handleEnded = () => {
      audio.pause();
    };

    const handleSeek = () => {
      syncAudio(player.getCurrentFrame());
    };

    player.addEventListener("play", handlePlay);
    player.addEventListener("pause", handlePause);
    player.addEventListener("frameupdate", handleFrame);
    player.addEventListener("ended", handleEnded);
    player.addEventListener("seeked", handleSeek);

    if (player.isPlaying()) {
      handlePlay();
    }

    return () => {
      audio.pause();
      player.removeEventListener("play", handlePlay);
      player.removeEventListener("pause", handlePause);
      player.removeEventListener("frameupdate", handleFrame);
      player.removeEventListener("ended", handleEnded);
      player.removeEventListener("seeked", handleSeek);
    };
  }, [preview, version, audioUrl]);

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
            ref={playerRef}
            component={isDemo ? MotionDemoV7 : TimelineEngine}
            inputProps={isDemo ? {} : { scenes }}
            durationInFrames={isDemo ? 300 : actualDuration * 30}
            compositionWidth={1080}
            compositionHeight={1920}
            fps={30}
            controls
            autoPlay={isDemo || !audioUrl}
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
              ? "Demostración visual de 10 segundos."
              : "Vista previa del motor de escenas."}
          </p>

          {audioUrl && !isDemo && (
            <audio
              ref={audioRef}
              src={audioUrl}
              preload="auto"
            />
          )}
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
            {seconds < 60 ? `${seconds} s` : `${seconds / 60} min`}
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

      <button
        onClick={generatePlan}
        disabled={aiStatus === "loading"}
        style={{
          width: "100%",
          marginTop: 15,
          padding: 16,
          border: "none",
          borderRadius: 12,
          background: aiStatus === "loading" ? "#555" : "#16a085",
          color: "white",
          fontWeight: "bold"
        }}
      >
        {aiStatus === "loading"
          ? "⏳ CREANDO PLAN CON IA..."
          : "✨ GENERAR GUION Y ESCENAS CON IA"}
      </button>

      {aiError && (
        <p style={{ color: "#ff7777" }}>{aiError}</p>
      )}

      {aiPlan && (
        <section style={{
          marginTop: 18,
          padding: 18,
          borderRadius: 16,
          background: "#202033",
          border: "1px solid #16a085"
        }}>
          <h3>{aiPlan.title}</h3>
          <p>{aiPlan.style}</p>
          <p>{aiPlan.scenes.length} escenas generadas</p>

          {aiPlan.scenes.map((scene, index) => (
            <div key={index} style={{ marginTop: 15 }}>
              <strong>
                Escena {index + 1}: {scene.onScreenText}
              </strong>
              <p>{scene.visual}</p>
              <small>{scene.duration} segundos</small>
            </div>
          ))}
        </section>
      )}

      <section style={{
        marginTop: 30,
        padding: 18,
        borderRadius: 16,
        background: "#202033",
        border: "1px solid #7656db"
      }}>
        <h2>🎙️ GENERADOR DE VOZ IA</h2>

        <p style={{ color: "#c9c5e0" }}>
          Genera narraciones naturales con ElevenLabs.
        </p>

        <label>🔒 Contraseña de acceso</label>

        <input
          type="password"
          value={accessToken}
          onChange={e => setAccessToken(e.target.value)}
          placeholder="Contraseña privada de MOTION LAB"
          autoComplete="off"
          style={{
            width: "100%",
            padding: 12,
            marginTop: 8,
            marginBottom: 16,
            borderRadius: 12,
            boxSizing: "border-box"
          }}
        />

        <textarea
          value={narration}
          onChange={e => setNarration(e.target.value)}
          placeholder="Escribe aquí la narración de tu video..."
          maxLength={10000}
          style={{
            width: "100%",
            minHeight: 150,
            padding: 12,
            borderRadius: 12,
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={generateAudio}
          disabled={ttsStatus === "loading"}
          style={{
            width: "100%",
            padding: 16,
            marginTop: 12,
            border: "none",
            borderRadius: 12,
            background: ttsStatus === "loading" ? "#555" : "#7656db",
            color: "white",
            fontWeight: "bold"
          }}
        >
          {ttsStatus === "loading"
            ? "⏳ GENERANDO VOZ..."
            : "🎙️ GENERAR NARRACIÓN"}
        </button>

        {ttsStatus === "success" && (
          <p style={{ color: "#65e6a1" }}>
            ✓ Audio generado correctamente.
          </p>
        )}

        {ttsError && (
          <p style={{ color: "#ff7777", overflowWrap: "anywhere" }}>
            {ttsError}
          </p>
        )}

        {audioUrl && (
          <div style={{ marginTop: 15 }}>
            <p style={{ color: "#65e6a1" }}>
              Tu narración está lista.
            </p>

            <audio
              src={audioUrl}
              controls
              onPlay={() => {
                playerRef.current?.pause();
              }}
              style={{ width: "100%" }}
            />

            <a
              href={audioUrl}
              download="motion-lab-narracion.mp3"
              style={{
                display: "block",
                marginTop: 12,
                color: "#b6a4ff"
              }}
            >
              ↓ Descargar narración MP3
            </a>
          </div>
        )}
      </section>

      <p style={{ color: "#aaa", fontSize: 13 }}>
        MOTION LAB · Motor experimental de creación audiovisual.
      </p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
