
import React from "react";
import {
  Person,
  Tree,
  Car,
  Building,
  FlyingObject,
  Impact
} from "./VisualElementsV8";

const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => {
  const p = clamp(n);
  return p * p * (3 - 2 * p);
};

function Space({ frame }) {
  const stop = Math.min(frame, 28);
  const zoom = 1 + ease((frame - 35) / 65) * 2.5;
  const shake = frame > 28 && frame < 48
    ? Math.sin(frame * 2) * 14
    : 0;

  return (
    <>
      <rect width="1080" height="1920" fill="#09162E"/>

      {Array.from({ length: 120 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 137.3) % 1080}
          cy={(i * 283.7) % 1920}
          r={1 + i % 3}
          fill="#D7E9FF"
          opacity={.4 + Math.sin(frame * .05 + i) * .3}
        />
      ))}

      <g transform={`translate(${540 + shake} 1050) scale(${zoom})`}>
        <defs>
          <radialGradient id="earthV8">
            <stop stopColor="#62D4FF"/>
            <stop offset=".7" stopColor="#247BBF"/>
            <stop offset="1" stopColor="#143E82"/>
          </radialGradient>

          <clipPath id="planetClipV8">
            <circle r="340"/>
          </clipPath>
        </defs>

        <circle r="360" fill="#58B9FF" opacity=".12"/>
        <circle r="349" fill="#58B9FF" opacity=".22"/>
        <circle r="340" fill="url(#earthV8)"/>

        <g clipPath="url(#planetClipV8)">
          <g transform={`translate(${stop * 7 % 300} 0)`}>
            {[-600, 0, 600].map(x => (
              <g key={x} transform={`translate(${x} 0)`}>
                <path
                  d="M-290 -210 L-170 -275 -60 -220
                     -80 -140 -10 -65 -65 -10
                     -150 -45 -210 -110 Z"
                  fill="#68B879"
                />
                <path
                  d="M-85 15 L30 65 45 145
                     -25 280 -80 210 -100 100 Z"
                  fill="#54A66A"
                />
                <path
                  d="M110 -210 L260 -260 345 -150
                     240 -60 170 -90 130 30
                     65 -10 55 -120 Z"
                  fill="#8CC780"
                />
                <path
                  d="M220 150 L320 120 350 220
                     230 245 Z"
                  fill="#D4B779"
                />
              </g>
            ))}
          </g>

          <path
            d="M-330 -130 Q-150 -210 30 -125 T350 -150"
            stroke="white"
            strokeWidth="28"
            fill="none"
            opacity=".22"
          />
          <path
            d="M-330 160 Q-120 70 40 150 T350 130"
            stroke="white"
            strokeWidth="19"
            fill="none"
            opacity=".25"
          />
        </g>

        {frame > 28 && frame < 65 && (
          <Impact progress={(frame - 28) / 37}/>
        )}
      </g>
    </>
  );
}

function City({ frame, disaster = false, close = false }) {
  const wind = disaster ? ease(frame / 45) : 0;
  const zoom = close ? 1.8 : 1 + wind * .12;
  const shake = disaster
    ? Math.sin(frame * .7) * wind * 6
    : 0;

  return (
    <>
      <defs>
        <linearGradient id="citySkyV8" x2="0" y2="1">
          <stop stopColor="#69B7E8"/>
          <stop offset="1" stopColor="#E2F4FC"/>
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#citySkyV8)"/>

      <g transform={`translate(${540 + shake} 1150) scale(${zoom}) translate(-540 -1150)`}>

        <circle cx="860" cy="290" r="95" fill="#FFF0AD"/>

        {[0, 1, 2, 3].map(i => (
          <g key={i}
             transform={`translate(${(i * 340 + frame * .6) % 1450 - 150} ${350 + i % 2 * 130})`}>
            <ellipse rx="105" ry="28" fill="white" opacity=".8"/>
            <ellipse cx="-25" cy="-20" rx="52" ry="40" fill="white" opacity=".8"/>
          </g>
        ))}

        <path d="M-200 900 L100 510 390 860 660 570 1200 930 Z"
              fill="#92BBC5"/>

        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i}
                x={i * 110 - 100}
                y={800 - i % 4 * 70}
                width="95"
                height={340 + i % 4 * 70}
                fill="#91ADBE"/>
        ))}

        <rect y="1080" width="1080" height="840" fill="#83B57C"/>

        <Building x={-35} y={1150} width={230} height={490}
                  color="#F1CE9D" sideColor="#C69B75"/>
        <Building x={240} y={1150} width={220} height={380}
                  color="#D7E4ED" sideColor="#A0B8CC"/>
        <Building x={530} y={1150} width={200} height={530}
                  color="#E7A58B" sideColor="#BD7B69"/>
        <Building x={805} y={1150} width={230} height={420}/>

        <rect y="1160" width="1080" height="110" fill="#DDD5C8"/>
        <rect y="1270" width="1080" height="340" fill="#495B70"/>
        <rect y="1610" width="1080" height="110" fill="#DDD5C8"/>

        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={i * 160 - 40} y="1430"
                width="90" height="12" rx="3" fill="#F9E9B2"/>
        ))}

        <Tree x={110} y={1250} scale={1.1} frame={frame} wind={wind}/>
        <Tree x={880} y={1250} scale={1.2} frame={frame} wind={wind}/>

        <Person
          x={300 + (disaster ? wind * 100 : frame * .65)}
          y={1250}
          scale={.75}
          frame={frame}
          lean={wind * 35}
          emotion={disaster ? "scared" : "normal"}
        />

        <Car
          x={(frame * (disaster ? 12 : 5)) % 1500 - 200}
          y={1390}
          frame={frame}
          scale={1.1}
          tilt={wind * 8}
          speed={disaster ? 2 : 1}
        />

        <Car
          x={1300 - (frame * 4.5) % 1500}
          y={1550}
          frame={frame}
          scale={1.3}
          direction={-1}
          color="#4CA8D1"
        />

        <Person
          x={500 + wind * 120}
          y={1720}
          scale={1.65}
          frame={frame}
          walk={disaster ? .4 : 1}
          lean={wind * 42}
          shirt="#E96759"
          emotion={disaster ? "scared" : "normal"}
        />

        <Tree x={-30} y={1830} scale={2.4} frame={frame} wind={wind}/>
        <Tree x={1100} y={1850} scale={2.5} frame={frame} wind={wind}/>

        {disaster && Array.from({ length: 22 }, (_, i) => (
          <FlyingObject
            key={i}
            x={(i * 173 + frame * 16) % 1500 - 200}
            y={950 + (i * 137) % 700}
            frame={frame}
            speed={0}
            type={i % 4 === 0 ? "cup" : "paper"}
          />
        ))}
      </g>
    </>
  );
}

function Speed({ frame }) {
  const value = Math.round(ease(frame / 95) * 1670);

  return (
    <>
      <rect width="1080" height="1920" fill="#142A45"/>

      <g transform="translate(540 850)">
        <circle r="345" fill="#203D5C"/>
        <circle r="300" fill="#152D49"/>

        {Array.from({ length: 31 }, (_, i) => (
          <rect key={i}
                x="-4" y="-288"
                width={i % 5 === 0 ? 9 : 5}
                height={i % 5 === 0 ? 38 : 20}
                rx="3"
                fill={i > 22 ? "#FF785E" : "#B4D9EE"}
                transform={`rotate(${-130 + i * 260 / 30})`}/>
        ))}

        <g transform={`rotate(${-130 + value / 1670 * 260})`}>
          <path d="M-12 20 L0 -255 12 20 Z" fill="#FFB750"/>
        </g>
        <circle r="28" fill="#F7E7CC"/>

        <text y="155" textAnchor="middle"
              fontSize="110" fontWeight="900" fill="white">
          {value.toLocaleString("en-US")}
        </text>

        <text y="210" textAnchor="middle"
              fontSize="42" fill="#A7D9EF">
          km/h
        </text>
      </g>

      <g transform="translate(0 1410)">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i}
                x={(i * 130 - frame * 12) % 1500}
                y="55" width="90" height="9"
                fill="#8BA3B9"/>
        ))}

        <Car x={540} y={0} scale={2}
             frame={frame} speed={3} color="#FFB750"/>
      </g>
    </>
  );
}

function Ocean({ frame }) {
  const rise = ease(frame / 160) * 560;

  return (
    <>
      <rect width="1080" height="1920" fill="#92CEE4"/>
      <circle cx="850" cy="280" r="90" fill="#FFF0BD"/>

      <path d="M0 1080 L400 890 650 1020 1080 900 V1920 H0 Z"
            fill="#D5BC8C"/>

      <Building x={700} y={1180} width={170} height={270}/>
      <Building x={910} y={1220} width={150} height={330}
                color="#E5AB8D"/>

      <Tree x={630} y={1320} scale={1.3}
            frame={frame} wind={.6}/>

      <g transform={`translate(0 ${-rise})`}>
        <path
          d={`M-200 1600 Q100 1050 430 1220
              Q650 1280 780 1600 L1280 2000
              V2600 H-200 Z`}
          fill="#197EAE"
        />
        <path
          d="M-200 1600 Q100 1050 430 1220 Q600 1250 660 1420
             Q430 1260 300 1400 Q100 1510 -200 1650 Z"
          fill="#A8E4EC"
        />

        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i}
                   cx={(i * 137 + frame * 4) % 1150}
                   cy={1650 + i % 4 * 90}
                   rx={45 + i % 3 * 25}
                   ry="7"
                   fill="#8BD4E4"
                   opacity=".55"/>
        ))}
      </g>
    </>
  );
}

function DayNight({ frame }) {
  const p = ease(frame / 130);

  return (
    <>
      <rect width="540" height="1920" fill="#F2BC69"/>
      <rect x="540" width="540" height="1920" fill="#152743"/>

      <circle cx="220" cy="630" r="105" fill="#FFF0A0"/>
      <circle cx="830" cy="630" r="85" fill="#DDE8F4"/>
      <circle cx="865" cy="600" r="78" fill="#152743"/>

      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i}
                cx={550 + i * 137 % 510}
                cy={200 + i * 83 % 650}
                r="2" fill="white"/>
      ))}

      <path d="M0 1300 Q250 1000 540 1300 V1920 H0 Z"
            fill="#B98851"/>
      <path d="M540 1300 Q800 1000 1080 1300 V1920 H540 Z"
            fill="#304A68"/>

      <Person x={270} y={1550} scale={1.6}
              frame={frame} walk={0} shirt="#E76F51"/>
      <Person x={810} y={1550} scale={1.6}
              frame={frame} walk={0} shirt="#72A5D3"/>

      <g opacity={p}>
        <text x="270" y="1000" textAnchor="middle"
              fill="#674422" fontSize="62" fontWeight="900">
          DÍA
        </text>
        <text x="810" y="1000" textAnchor="middle"
              fill="#DCEBFF" fontSize="62" fontWeight="900">
          NOCHE
        </text>
      </g>
    </>
  );
}

export default function ScenesV8({ frame = 0 }) {
  let scene;

  if (frame < 150) {
    scene = <Space frame={frame}/>;
  } else if (frame < 360) {
    scene = <City frame={frame - 150}/>;
  } else if (frame < 600) {
    scene = <City frame={frame - 360} disaster/>;
  } else if (frame < 840) {
    scene = <Speed frame={frame - 600}/>;
  } else if (frame < 1080) {
    scene = <City frame={frame - 840} disaster close/>;
  } else if (frame < 1320) {
    scene = <Ocean frame={frame - 1080}/>;
  } else if (frame < 1560) {
    scene = <DayNight frame={frame - 1320}/>;
  } else {
    scene = <Space frame={28}/>;
  }

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{
        display: "block",
        background: "#142A45"
      }}
    >
      {scene}
    </svg>
  );
}
