import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

import ScenesV8 from "./ScenesV8";
import TypographyV8 from "./TypographyV8";
import AudioV8 from "./AudioV8";

export default function TimelineEngineV9({
  scenes = [],
  audioEnabled = false
}) {
  const frame = useCurrentFrame();

  const {
    fps,
    durationInFrames
  } = useVideoConfig();

  const progress = Math.min(
    1,
    frame / Math.max(1, durationInFrames - 1)
  );

  const visualFrame = Math.min(
    1799,
    Math.floor(progress * 1800)
  );

  const totalSeconds = durationInFrames / fps;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09162E",
        overflow: "hidden"
      }}
    >
      <AbsoluteFill>
        <ScenesV8 frame={visualFrame} />
      </AbsoluteFill>

      <AbsoluteFill>
        <TypographyV8 frame={visualFrame} />
      </AbsoluteFill>

      {audioEnabled && totalSeconds === 60 && (
        <AudioV8 enabled={true} />
      )}

      <div
        style={{
          position: "absolute",
          bottom: 95,
          left: 65,
          right: 65,
          height: 8,
          borderRadius: 20,
          background: "#FFFFFF25",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: "#FFE45C",
            borderRadius: 20
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
