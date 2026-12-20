
import React from "react";
import {
  Audio,
  Sequence,
  staticFile,
  interpolate
} from "remotion";

export default function AudioV8({
  enabled = false
}) {
  if (!enabled) return null;

  const voices = [
    { start: 0, end: 5 },
    { start: 5, end: 12 },
    { start: 12, end: 20 },
    { start: 20, end: 28 },
    { start: 28, end: 36 },
    { start: 36, end: 44 },
    { start: 44, end: 52 },
    { start: 52, end: 60 }
  ];

  const effects = [
    { start: 0.9, file: "impact.wav" },
    { start: 12, file: "wind.wav" },
    { start: 20, file: "whoosh.wav" },
    { start: 28, file: "wind.wav" },
    { start: 36, file: "ocean.wav" },
    { start: 44, file: "whoosh.wav" }
  ];

  return (
    <>
      <Audio
        src={staticFile("audio/music.wav")}
        loop
        volume={f =>
          interpolate(
            f,
            [0, 30, 1710, 1800],
            [0, 0.13, 0.13, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            }
          )
        }
      />

      {voices.map((voice, index) => (
        <Sequence
          key={index}
          from={voice.start * 30}
          durationInFrames={
            (voice.end - voice.start) * 30
          }
        >
          <Audio
            src={staticFile(
              `audio/voice-${index + 1}.mp3`
            )}
            volume={1}
          />
        </Sequence>
      ))}

      {effects.map((effect, index) => (
        <Sequence
          key={index}
          from={Math.round(effect.start * 30)}
        >
          <Audio
            src={staticFile(
              `audio/${effect.file}`
            )}
            volume={0.22}
          />
        </Sequence>
      ))}
    </>
  );
}
