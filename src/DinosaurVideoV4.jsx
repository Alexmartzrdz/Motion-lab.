
import React, { useEffect } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";

const narration = [
  "Hace sesenta y seis millones de años, los dinosaurios dominaban la Tierra.",
  "Pero un enorme asteroide viajaba directamente hacia nuestro planeta.",
  "Medía unos diez kilómetros. ¡Más que la altura del monte Everest!",
  "El impacto ocurrió en lo que hoy conocemos como México.",
  "El polvo bloqueó la luz solar y cambió el clima del planeta.",
  "Cerca del setenta y cinco por ciento de las especies desapareció.",
];

let audioContext;
let musicTimer;

export function enableMotionAudio() {
  const AudioClass =
    window.AudioContext || window.webkitAudioContext;

  if (AudioClass) {
    audioContext = audioContext || new AudioClass();
    audioContext.resume();
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.getVoices();
  }
}

function tone(freq, duration, volume, type = "sine", end = freq) {
  if (!audioContext || audioContext.state !== "running") return;

  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(1, end),
    now + duration
  );

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function speak(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "es-MX";
  voice.rate = 1.13;
  voice.pitch = 0.95;

  const voices = window.speechSynthesis.getVoices();
  const selected =
    voices.find(v => v.lang === "es-MX") ||
    voices.find(v => v.lang.startsWith("es"));

  if (selected) voice.voice = selected;

  window.speechSynthesis.speak(voice);
}

function playSceneAudio(scene) {
  clearInterval(musicTimer);

  const notes = [130.81, 164.81, 196, 261.63];
  let beat = 0;

  musicTimer = setInterval(() => {
    tone(notes[beat % 4], 0.55, 0.025, "sine");
    beat++;
  }, 650);

  if (scene === 3) {
    tone(95, 1.8, 0.22, "triangle", 25);
    tone(180, 0.8, 0.08, "sawtooth", 35);
  } else {
    tone(350, 0.35, 0.07, "sine", 100);
  }

  speak(narration[scene]);
}

const Dino = ({
  x,
  y,
  size = 1,
  frame,
  scared = false,
  color = "#65B96E",
}) => {
  const step = Math.sin(frame * 0.24) * 24;
  const bounce = Math.abs(Math.sin(frame * 0.24)) * 12;
  const blink = frame % 100 < 4;

  return (
    <g transform={`translate(${x} ${y - bounce}) scale(${size})`}>
      <ellipse
        cx="0" cy="100" rx="150" ry="22"
        fill="#203C39" opacity=".2"
      />

      <g transform={`rotate(${step * 0.25} -80 0)`}>
        <path
          d="M-60 -20 Q-180 10 -270 -90 Q-240 65 -60 55Z"
          fill={color}
          stroke="#315B45"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      </g>

      <g transform={`rotate(${step} -65 30)`}>
        <rect
          x="-95" y="15" width="55" height="100"
          rx="23" fill="#3D8657"
        />
        <ellipse
          cx="-65" cy="108" rx="43" ry="20"
          fill="#3D8657"
        />
      </g>

      <g transform={`rotate(${-step} 65 30)`}>
        <rect
          x="40" y="15" width="55" height="100"
          rx="23" fill={color}
          stroke="#315B45" strokeWidth="5"
        />
        <ellipse
          cx="80" cy="108" rx="43" ry="20"
          fill={color}
        />
      </g>

      <ellipse
        rx="132" ry="82"
        fill={color}
        stroke="#315B45"
        strokeWidth="7"
      />

      <ellipse
        cx="25" cy="30" rx="83" ry="45"
        fill="#C6DF91"
      />

      {[-100, -55, -10, 35].map((n, i) => (
        <path
          key={i}
          d={`M${n} -65 l22 -43 l24 43Z`}
          fill="#E5B857"
          stroke="#315B45"
          strokeWidth="4"
        />
      ))}

      <g transform={`rotate(${scared ? -18 : Math.sin(frame * .06) * 4} 100 -50)`}>
        <rect
          x="75" y="-130" width="85" height="150"
          rx="38" fill={color}
        />

        <rect
          x="95" y="-190" width="180" height="115"
          rx="48"
          fill={color}
          stroke="#315B45"
          strokeWidth="7"
        />

        <ellipse
          cx="180" cy="-153" rx="29"
          ry={blink ? 3 : scared ? 35 : 27}
          fill="white"
        />

        {!blink && (
          <circle
            cx="190" cy="-151" r="13"
            fill="#253344"
          />
        )}

        <circle cx="250" cy="-148" r="6" fill="#315B45" />

        {scared ? (
          <ellipse
            cx="235" cy="-104" rx="20" ry="24"
            fill="#293B36"
          />
        ) : (
          <path
            d="M190 -107 Q230 -77 258 -110"
            stroke="#315B45"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        )}

        <ellipse
          cx="152" cy="-110" rx="16" ry="9"
          fill="#F4A58D" opacity=".7"
        />
      </g>

      <path
        d="M90 -15 Q150 40 170 5"
        fill="none"
        stroke="#315B45"
        strokeWidth="22"
        strokeLinecap="round"
      />

      <path
        d="M90 -15 Q150 40 170 5"
        fill="none"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
      />
    </g>
  );
};

const Asteroid = ({ x, y, size, rotation }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path
      d="M-40 -30 Q160 -160 360 -250 Q240 -40 50 80Z"
      fill="#F47A38"
    />
    <path
      d="M-20 -10 L250 -165 L45 55Z"
      fill="#FFD46A"
    />

    <g transform={`rotate(${rotation})`}>
      <path
        d="M-100 -35 L-60 -105 L35 -115 L105 -40
        L95 65 L10 115 L-90 65Z"
        fill="#927C70"
        stroke="#554B48"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d="M-60 -105 L35 -115 L105 -40 L0 -10Z"
        fill="#C6AA8F"
      />
      <circle cx="-35" cy="30" r="27" fill="#685B55" />
      <circle cx="45" cy="-40" r="18" fill="#685B55" />
      <circle cx="45" cy="55" r="12" fill="#685B55" />
    </g>
  </g>
);

const Earth = ({ x, y, size = 1, dark = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle r="325" fill="#71C8F1" opacity=".15" />
    <circle r="300" fill="#71C8F1" opacity=".3" />
    <circle r="280" fill="#439BDB" stroke="#2869A5" strokeWidth="8" />

    <clipPath id="planetClipV4">
      <circle r="276" />
    </clipPath>

    <g clipPath="url(#planetClipV4)">
      <path
        d="M-240 -180 L-120 -240 L10 -180 L-30 -90
        L-110 -50 L-150 80 L-240 0Z"
        fill="#83C96D"
      />
      <path
        d="M-80 45 L30 75 L80 150 L10 260 L-75 175Z"
        fill="#83C96D"
      />
      <path
        d="M75 -200 L220 -150 L280 -20 L150 0
        L75 -75 L20 -110Z"
        fill="#83C96D"
      />
      <path
        d="M120 80 L240 95 L190 180 L100 140Z"
        fill="#83C96D"
      />
      <ellipse
        cx="-120" cy="-150" rx="100" ry="18"
        fill="white" opacity=".45"
      />
      <ellipse
        cx="120" cy="110" rx="90" ry="15"
        fill="white" opacity=".4"
      />
      <circle r="280" fill="#222D40" opacity={dark} />
    </g>
  </g>
);

const Heading = ({ children, y = 250, color = "white", size = 80 }) => (
  <text
    x="540"
    y={y}
    textAnchor="middle"
    fontSize={size}
    fontWeight="900"
    fill={color}
    stroke="#172536"
    strokeWidth="8"
    paintOrder="stroke"
  >
    {children}
  </text>
);

export default function DinosaurVideoV4() {
  const frame = useCurrentFrame();
  const scene = Math.min(5, Math.floor(frame / 150));
  const f = frame % 150;

  const move = (a, b, from, to) =>
    interpolate(f, [a, b], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const pop = spring({
    frame: f,
    fps: 30,
    config: { damping: 12, stiffness: 95 },
  });

  useEffect(() => {
    playSceneAudio(scene);

    return () => {
      clearInterval(musicTimer);
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [scene]);

  const backgrounds = [
    "#B8E6EA",
    "#18233F",
    "#304E73",
    "#18243A",
    "#596270",
    "#263447",
  ];

  const subtitles = [
    "Hace 66 millones de años...",
    "Un visitante del espacio",
    "¡Más grande que el Everest!",
    "El impacto de Chicxulub",
    "La luz del Sol desapareció",
    "Una extinción masiva",
  ];

  const zoom = move(0, 150, 1, 1.07);

  return (
    <AbsoluteFill style={{
      backgroundColor: backgrounds[scene],
      fontFamily: "Arial, sans-serif",
      overflow: "hidden",
    }}>

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">

        <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>

          {scene === 0 && (
            <g>
              <circle cx="850" cy="420" r="130" fill="#FFD66D" />

              {[0, 1, 2].map(i => (
                <g key={i} transform={`translate(${(i * 430 + f * .5) % 1400 - 150} ${450 + i * 100})`}>
                  <ellipse rx="110" ry="38" fill="white" opacity=".8" />
                  <circle cx="-20" cy="-28" r="48" fill="white" opacity=".8" />
                </g>
              ))}

              <path
                d="M-100 1200 L200 730 L480 1150 L750 800 L1180 1200Z"
                fill="#83BBA4"
              />
              <path
                d="M-100 1250 Q400 1000 1180 1220 V2000 H-100Z"
                fill="#93CC72"
              />
              <path
                d="M-100 1460 Q500 1260 1180 1410 V2000 H-100Z"
                fill="#58A96D"
              />

              {[0, 1, 2, 3, 4].map(i => (
                <g key={i} transform={`translate(${i * 280 - 80} 1350)`}>
                  <path
                    d="M0 0 Q-20 -180 0 -360"
                    stroke="#7D6046" strokeWidth="28" fill="none"
                  />
                  {[-2, -1, 0, 1, 2].map(j => (
                    <ellipse
                      key={j}
                      cx="0" cy="-360" rx="35" ry="135"
                      fill="#398C5A"
                      transform={`rotate(${j * 40} 0 -360)`}
                    />
                  ))}
                </g>
              ))}

              <Dino
                x={move(0, 150, 30, 540)}
                y={1350}
                size={1.6}
                frame={f}
                scared={f > 105}
              />

              <Dino
                x={move(0, 150, 550, 950)}
                y={1110}
                size={.8}
                frame={f + 20}
                color="#E7A65A"
                scared={f > 105}
              />

              {f > 75 && (
                <Asteroid
                  x={move(75, 150, 1200, 500)}
                  y={move(75, 150, 250, 650)}
                  size={.22}
                  rotation={f}
                />
              )}

              <g transform={`translate(540 230) scale(${pop}) translate(-540 -230)`}>
                <Heading y={250} size={155} color="#FFD66D">66</Heading>
                <Heading y={330} size={65}>MILLONES DE AÑOS</Heading>
              </g>
            </g>
          )}

          {scene === 1 && (
            <g>
              {Array.from({ length: 65 }, (_, i) => (
                <circle
                  key={i}
                  cx={(i * 173 + f * 3) % 1080}
                  cy={(i * 283) % 1920}
                  r={2 + i % 5}
                  fill="white"
                  opacity=".65"
                />
              ))}

              <Heading y={280}>UN ASTEROIDE</Heading>

              <Asteroid
                x={move(0, 150, 900, 270)}
                y={move(0, 150, 600, 1150)}
                size={move(0, 150, 1.6, 2.5)}
                rotation={f * 1.2}
              />

              <g opacity={move(45, 70, 0, 1)}>
                <Heading y={1460} size={65} color="#FFD66D">
                  RUMBO A LA TIERRA
                </Heading>
              </g>
            </g>
          )}

          {scene === 2 && (
            <g>
              <Heading y={260}>¿QUÉ TAN GRANDE?</Heading>

              <g transform={`translate(0 ${move(0, 30, 400, 0)})`}>
                <path
                  d="M80 1390 L540 690 L1000 1390Z"
                  fill="#8FAFC2"
                  stroke="#203D55"
                  strokeWidth="8"
                />
                <path
                  d="M390 920 L540 690 L690 920 L610 870 L540 940 L470 870Z"
                  fill="#F1F7FF"
                />
              </g>

              <g opacity={move(25, 45, 0, 1)}>
                <Asteroid
                  x={540}
                  y={650}
                  size={1.65}
                  rotation={f * .6}
                />
              </g>

              <path
                d="M125 1390 V600 M95 600 H155 M95 1390 H155"
                stroke="#FFD66D"
                strokeWidth="10"
                fill="none"
                opacity={move(30, 60, 0, 1)}
              />

              <Heading y={460} size={125} color="#FFD66D">
                {Math.round(move(30, 80, 0, 10))} KM
              </Heading>

              <Heading y={1510} size={58}>EVEREST: 8.85 KM</Heading>
            </g>
          )}

          {scene === 3 && (
            <g>
              <Heading y={260}>CHICXULUB</Heading>
              <Heading y={340} size={50} color="#FFD66D">MÉXICO</Heading>

              <g transform={`translate(${f > 45 && f < 80 ? Math.sin(f * 2) * 18 : 0} 0)`}>
                <Earth x={540} y={1000} size={1.45} />

                {f < 45 && (
                  <Asteroid
                    x={move(0, 45, 1200, 730)}
                    y={move(0, 45, 150, 650)}
                    size={.65}
                    rotation={f * 3}
                  />
                )}

                {f >= 45 && (
                  <g>
                    <circle
                      cx="730" cy="650"
                      r={move(45, 80, 30, 260)}
                      fill="#FFB744"
                      opacity={move(45, 140, 1, .1)}
                    />

                    {[0, 1, 2, 3].map(i => (
                      <circle
                        key={i}
                        cx="730" cy="650"
                        r={Math.max(0, (f - 45 - i * 9) * 14)}
                        fill="none"
                        stroke="#FFD46A"
                        strokeWidth="15"
                        opacity={move(45, 150, 1, 0)}
                      />
                    ))}

                    {Array.from({ length: 24 }, (_, i) => {
                      const a = i * Math.PI * 2 / 24;
                      const d = (f - 45) * (5 + i % 5);

                      return (
                        <circle
                          key={i}
                          cx={730 + Math.cos(a) * d}
                          cy={650 + Math.sin(a) * d}
                          r={Math.max(0, 18 - (f - 45) * .13)}
                          fill={i % 2 ? "#FFB744" : "#E86E38"}
                          opacity={move(45, 150, 1, 0)}
                        />
                      );
                    })}
                  </g>
                )}
              </g>

              {f >= 45 && f < 53 && (
                <rect
                  width="1080" height="1920"
                  fill="#FFF6D5"
                  opacity={move(45, 53, .95, 0)}
                />
              )}
            </g>
          )}

          {scene === 4 && (
            <g>
              <circle
                cx="540" cy="440" r="150"
                fill="#FFD46A"
                opacity={move(0, 100, 1, .12)}
              />

              <Earth
                x={540}
                y={1050}
                size={1.45}
                dark={move(0, 120, 0, .85)}
              />

              {Array.from({ length: 20 }, (_, i) => (
                <ellipse
                  key={i}
                  cx={(i * 173 + f * 4) % 1400 - 150}
                  cy={350 + (i * 97) % 1050}
                  rx={130 + i % 4 * 30}
                  ry={65 + i % 3 * 20}
                  fill="#39424D"
                  opacity={move(0, 100, 0, .55)}
                />
              ))}

              <Heading y={260}>OSCURIDAD GLOBAL</Heading>
              <Heading y={1510} size={58} color="#FFD66D">
                EL CLIMA CAMBIÓ
              </Heading>
            </g>
          )}

          {scene === 5 && (
            <g>
              <Heading y={240} size={65}>EXTINCIÓN MASIVA</Heading>

              <Heading y={540} size={240} color="#FFD66D">
                {Math.round(move(0, 85, 0, 75))}%
              </Heading>

              <Heading y={640} size={65}>DE LAS ESPECIES</Heading>

              {Array.from({ length: 20 }, (_, i) => {
                const gone = i < 15 && f > i * 5;

                return (
                  <g
                    key={i}
                    transform={`translate(${190 + i % 5 * 175} ${810 + Math.floor(i / 5) * 170})`}
                  >
                    <rect
                      x="-65" y="-65"
                      width="130" height="130"
                      rx="25"
                      fill={gone ? "#754C50" : "#4F9470"}
                    />

                    <g opacity={gone ? .2 : 1}>
                      <Dino
                        x={-8} y={15}
                        size={.21}
                        frame={gone ? 0 : f}
                      />
                    </g>

                    {gone && (
                      <path
                        d="M-30 -30 L30 30 M30 -30 L-30 30"
                        stroke="#FF9386"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}

              <Heading y={1500} size={65}>DESAPARECIERON</Heading>
            </g>
          )}

        </g>
      </svg>

      <div style={{
        position: "absolute",
        top: 65,
        left: 55,
        right: 55,
        display: "flex",
        gap: 10,
      }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{
            flex: 1,
            height: 10,
            background: "#FFFFFF44",
            borderRadius: 10,
            overflow: "hidden",
          }}>
            <div style={{
              width: `${i < scene ? 100 : i === scene ? f / 150 * 100 : 0}%`,
              height: "100%",
              background: "#FFD66D",
            }} />
          </div>
        ))}
      </div>

      <div style={{
        position: "absolute",
        bottom: 170,
        left: 60,
        right: 60,
        background: "#152337EE",
        borderRadius: 35,
        padding: 30,
        color: "white",
        fontSize: 52,
        fontWeight: 900,
        textAlign: "center",
        border: "4px solid #FFFFFF33",
        transform: `translateY(${move(0, 15, 60, 0)}px)`,
      }}>
        {subtitles[scene]}
      </div>

      <div style={{
        position: "absolute",
        bottom: 75,
        width: "100%",
        color: "white",
        textAlign: "center",
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: 9,
      }}>
        MOTION LAB
      </div>

      <AbsoluteFill style={{
        background: "#18233F",
        opacity: Math.max(
          move(0, 7, 1, 0),
          move(143, 150, 0, 1)
        ),
        pointerEvents: "none",
      }} />

    </AbsoluteFill>
  );
}
