import React, { useId } from "react";

export const random = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function Camera({
  x = 540,
  y = 960,
  zoom = 1,
  shake = 0,
  frame = 0,
  rotation = 0,
  children
}) {
  const dx = Math.sin(frame * 2.7) * shake;
  const dy = Math.cos(frame * 1.9) * shake;

  return (
    <g transform={`
      translate(${dx} ${dy})
      translate(${x} ${y})
      rotate(${rotation})
      scale(${zoom})
      translate(${-x} ${-y})
    `}>
      {children}
    </g>
  );
}

export function Stars({
  frame = 0,
  count = 180
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={random(i + 1) * 1080}
          cy={random(i + 300) * 1920}
          r={1 + random(i + 600) * 2.5}
          fill="#FFFFFF"
          opacity={
            .25 + .65 *
            Math.abs(Math.sin(frame * .025 + i))
          }
        />
      ))}
    </g>
  );
}

export function Planet({
  x = 540,
  y = 960,
  radius = 345,
  frame = 0,
  rotationSpeed = 1,
  color = "#267AB2",
  atmosphere = "#59CFFF"
}) {
  const id = useId().replace(/:/g, "");
  const scale = radius / 345;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <radialGradient
          id={`${id}-surface`}
          cx="28%"
          cy="24%"
          r="85%"
        >
          <stop stopColor="#80DFFF" />
          <stop offset=".35" stopColor={color} />
          <stop offset=".75" stopColor="#103C68" />
          <stop offset="1" stopColor="#020C1C" />
        </radialGradient>

        <radialGradient
          id={`${id}-shadow`}
          cx="20%"
          cy="20%"
        >
          <stop stopColor="#000" stopOpacity="0" />
          <stop offset=".6" stopColor="#000" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".9" />
        </radialGradient>

        <clipPath id={`${id}-clip`}>
          <circle r="345" />
        </clipPath>
      </defs>

      {[28, 18, 9].map((r, i) => (
        <circle
          key={i}
          r={345 + r}
          fill="none"
          stroke={atmosphere}
          strokeWidth={r}
          opacity={.06 + i * .05}
        />
      ))}

      <circle r="345" fill={`url(#${id}-surface)`} />

      <g clipPath={`url(#${id}-clip)`}>
        <g transform={`translate(${Math.sin(frame * .012 * rotationSpeed) * 120} 0)`}>
          <path
            d="M-310 -220 L-210 -300 -80 -260 -30 -180
               -80 -120 -150 -100 -190 -10 -270 -50Z"
            fill="#719A70"
          />

          <path
            d="M-120 -10 L-30 30 20 130 -40 250
               -100 310 -130 200 -170 100Z"
            fill="#54845C"
          />

          <path
            d="M60 -280 L220 -310 340 -200
               280 -100 160 -120 110 -40 50 -140Z"
            fill="#A0A66E"
          />

          <path
            d="M110 -60 L240 -40 260 70
               170 210 100 140 70 20Z"
            fill="#B4A16B"
          />
        </g>

        {Array.from({ length: 34 }, (_, i) => (
          <ellipse
            key={i}
            cx={
              -360 +
              (random(i + 40) * 720 +
                frame * .8) % 720
            }
            cy={-320 + random(i + 80) * 650}
            rx={35 + random(i + 90) * 100}
            ry={5 + random(i + 120) * 20}
            fill="#E4F5FF"
            opacity={.07 + random(i) * .22}
            transform="rotate(-18)"
          />
        ))}

        <circle
          r="345"
          fill={`url(#${id}-shadow)`}
        />
      </g>
    </g>
  );
}

export function Mountains({
  y = 1150,
  frame = 0,
  speed = .3
}) {
  return (
    <g>
      {[0, 1, 2].map((layer) => (
        <g
          key={layer}
          transform={`translate(${
            -Math.sin(frame * .005) *
            speed * (layer + 1) * 60
          } ${y + layer * 100})`}
        >
          {Array.from({ length: 7 }, (_, i) => {
            const x = i * 280 - 400;
            const h = 180 + random(i + layer * 20) * 400;

            return (
              <path
                key={i}
                d={`M${x} 0
                    L${x + 180} ${-h}
                    L${x + 400} 0 Z`}
                fill={
                  ["#8497AA", "#536D80", "#304D60"][layer]
                }
              />
            );
          })}
        </g>
      ))}
    </g>
  );
}

export function Building({
  x = 0,
  y = 0,
  width = 125,
  height = 500,
  color = "#C4B39E"
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height={height}
        fill={color}
      />

      <path
        d={`M${width} 0
            l30 -22 v${height}
            l-30 22Z`}
        fill="#555A60"
      />

      <path
        d={`M0 0 l30 -22
            h${width} l-30 22Z`}
        fill="#DDD1BE"
      />

      {Array.from(
        { length: Math.max(0, Math.floor((height - 20) / 55)) },
        (_, row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={width * (.1 + col * .3)}
              y={20 + row * 55}
              width={width * .19}
              height="32"
              rx="2"
              fill={
                random(row * 7 + col) > .75
                  ? "#EBCB85"
                  : "#344B60"
              }
            />
          ))
      )}
    </g>
  );
}

export function City({
  frame = 0,
  ground = 1300,
  speed = 1
}) {
  return (
    <g>
      {[0, 1, 2].map((layer) => (
        <g
          key={layer}
          transform={`translate(${
            -Math.sin(frame * .008) *
            (layer + 1) * speed * 35
          } 0)`}
        >
          {Array.from({ length: 22 }, (_, i) => {
            const h =
              120 + random(i + layer * 30) * 350;

            return (
              <rect
                key={i}
                x={i * 80 - 180}
                y={ground - 200 - h + layer * 65}
                width="74"
                height={h}
                fill={
                  ["#82929E", "#687780", "#4A5966"][layer]
                }
              />
            );
          })}
        </g>
      ))}

      {Array.from({ length: 9 }, (_, i) => {
        const h = 360 + random(i + 70) * 470;

        return (
          <Building
            key={i}
            x={i * 150 - 100}
            y={ground - h}
            height={h}
            color={
              ["#C4B39E", "#A8A4A0", "#D5C1A5"][i % 3]
            }
          />
        );
      })}
    </g>
  );
}

export function Car({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
  speed = 1,
  color = "#C94B40",
  rotation = 0
}) {
  return (
    <g transform={`
      translate(${x} ${y})
      rotate(${rotation})
      scale(${scale})
    `}>
      <ellipse
        cx="110"
        cy="85"
        rx="125"
        ry="20"
        fill="#000"
        opacity=".35"
      />

      <rect
        x="0"
        y="15"
        width="220"
        height="65"
        rx="23"
        fill={color}
      />

      <path
        d="M35 20 L70 -25
           150 -25 185 20Z"
        fill="#344C60"
      />

      <path
        d="M80 -18 L110 -18 110 15 52 15Z"
        fill="#A9D3E3"
        opacity=".6"
      />

      <rect
        x="190"
        y="30"
        width="25"
        height="12"
        rx="5"
        fill="#FFF2B0"
      />

      {[42, 175].map((wheel) => (
        <g
          key={wheel}
          transform={`translate(${wheel} 78)`}
        >
          <circle r="25" fill="#15191E" />
          <g transform={`rotate(${frame * speed * 12})`}>
            <circle r="13" fill="#AAB4BD" />
            {[0, 90, 180, 270].map((a) => (
              <path
                key={a}
                d="M0 0 V-11"
                stroke="#46515B"
                strokeWidth="4"
                transform={`rotate(${a})`}
              />
            ))}
          </g>
        </g>
      ))}
    </g>
  );
}

export function Particles({
  frame = 0,
  count = 70,
  speed = 1,
  color = "#E7D5BB"
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const x =
          (random(i + 8) * 1500 +
            frame * speed * (3 + random(i) * 8))
            % 1500 - 200;

        const y =
          350 + random(i + 30) * 1350 +
          Math.sin(frame * .05 + i) * 80;

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={8 + random(i) * 30}
            height={3 + random(i + 4) * 9}
            fill={color}
            opacity=".65"
            transform={`rotate(${frame * 6 + i * 30} ${x} ${y})`}
          />
        );
      })}
    </g>
  );
}

export function Shockwave({
  x = 540,
  y = 960,
  progress = 0,
  color = "#8AE7FF"
}) {
  const p = Math.max(0, Math.min(1, progress));

  return (
    <g>
      {[0, 1, 2].map((i) => {
        const delay = i * .12;

        if (p < delay) return null;

        const q = (p - delay) / (1 - delay);

        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={100 + q * 950}
            ry={35 + q * 350}
            fill="none"
            stroke={color}
            strokeWidth={12 * (1 - q) + 2}
            opacity={(1 - q) * .85}
          />
        );
      })}
    </g>
  );
}

export function Lighting({
  color = "#FFD69A",
  opacity = .18
}) {
  const id = useId().replace(/:/g, "");

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`${id}-light`}>
          <stop stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${id}-vignette`}>
          <stop offset=".45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".65" />
        </radialGradient>
      </defs>

      <ellipse
        cx="250"
        cy="300"
        rx="850"
        ry="1000"
        fill={`url(#${id}-light)`}
      />

      <rect
        width="1080"
        height="1920"
        fill={`url(#${id}-vignette)`}
      />
    </g>
  );
}
