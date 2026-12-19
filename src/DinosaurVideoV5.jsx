import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig
} from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const colors = {
  cream: "#FFF3D6",
  ink: "#172D35",
  green: "#56C596",
  orange: "#FF9854",
  yellow: "#FFD166"
};

function Dinosaur({ x, y, scale = 1, f, color = "#56C596" }) {
  const walk = Math.sin(f * 0.18) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="143" rx="165" ry="19" fill="#102E32" opacity=".2"/>
      <path d="M-85 15 Q-190 20 -245 -70 Q-205 70 -85 90" fill={color} stroke={colors.ink} strokeWidth="8" strokeLinejoin="round"/>
      {[-48, 65].map((p, i) => (
        <g key={i} transform={`rotate(${i ? walk : -walk} ${p} 55)`}>
          <path d={`M${p} 45 v85 h48 v-25 h-17 V45`} fill="#329A77" stroke={colors.ink} strokeWidth="8" strokeLinejoin="round"/>
        </g>
      ))}
      <ellipse rx="120" ry="82" fill={color} stroke={colors.ink} strokeWidth="8"/>
      <ellipse cx="24" cy="29" rx="76" ry="43" fill="#A9E5AD"/>
      <path d="M48 -32 Q65 -125 112 -126 L152 -35 L93 20Z" fill={color} stroke={colors.ink} strokeWidth="8"/>
      <rect x="77" y="-151" width="151" height="110" rx="48" fill={color} stroke={colors.ink} strokeWidth="8"/>
      <ellipse cx="171" cy="-107" rx="22" ry={f % 100 > 94 ? 2 : 26} fill="white"/>
      <circle cx="178" cy="-106" r="10" fill={colors.ink}/>
      <circle cx="207" cy="-79" r="5" fill={colors.ink}/>
      <path d="M151 -66 Q177 -48 201 -65" fill="none" stroke={colors.ink} strokeWidth="6" strokeLinecap="round"/>
      {[-85,-45,-5,35].map((p,i)=>(
        <path key={i} d={`M${p} -55 l18 -39 l22 38Z`} fill="#FFD166" stroke={colors.ink} strokeWidth="5"/>
      ))}
      <path d="M83 3 q35 30 60 3" fill="none" stroke={colors.ink} strokeWidth="15" strokeLinecap="round"/>
    </g>
  );
}

function Jungle({ f }) {
  return (
    <g>
      <rect width="1080" height="1920" fill="url(#sky)"/>
      <circle cx="825" cy="470" r="170" fill="#FFE49A"/>
      {[0,1,2].map(i=>(
        <g key={i} transform={`translate(${-((f*(i+1)*.4)%220)} ${i*130})`}>
          {Array.from({length:7},(_,j)=>(
            <path key={j} d={`M${j*220-150} 1050 l180 -${350+i*50} l190 ${350+i*50}Z`} fill={["#A6D6B4","#69B59A","#358B79"][i]}/>
          ))}
        </g>
      ))}
      <path d="M0 1250 Q280 1120 560 1250 T1080 1200 V1920 H0Z" fill="#247C63"/>
      {Array.from({length:8},(_,i)=>(
        <g key={i} transform={`translate(${i*170-70} ${1320+(i%3)*70}) rotate(${Math.sin(f*.04+i)*5})`}>
          <path d="M0 0 Q-110 -180 -65 -240 Q35 -160 0 0 Q35 -220 110 -180 Q130 -70 0 0" fill={i%2?"#67C68B":"#B0DC83"}/>
        </g>
      ))}
    </g>
  );
}

function Rock({ x, y, size, f }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${f*.65}) scale(${size})`}>
      <path d="M-100 -48 L-35 -110 48 -98 105 -30 83 65 10 110 -85 73 -115 12Z" fill="#A77965" stroke="#493E4B" strokeWidth="8"/>
      <path d="M-35 -110 L-18 -15 -100 -48Z M-18 -15 L48 -98 105 -30Z M-18 -15 L10 110 83 65Z" fill="#D6A88C"/>
      <ellipse cx="-52" cy="23" rx="27" ry="19" fill="#795B55"/>
      <ellipse cx="49" cy="-34" rx="22" ry="15" fill="#795B55"/>
    </g>
  );
}

function Earth({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r/300})`}>
      <circle r="322" fill="#56C8EF" opacity=".15"/>
      <circle r="300" fill="url(#ocean)" stroke="#78DDF5" strokeWidth="6"/>
      <path d="M-210 -170 L-120 -235 -40 -210 20 -135 -35 -65 -100 -40 -130 40 -195 -20 -245 -90Z M-90 45 L-5 80 65 155 15 250 -55 180Z M95 -220 L210 -150 245 -50 165 10 95 -50 45 -145Z" fill="#69D39C"/>
      <path d="M-240 -105 Q-80 -180 100 -105 M40 60 Q180 0 260 80 M-170 180 Q-70 120 20 180" stroke="white" strokeWidth="18" opacity=".23" fill="none" strokeLinecap="round"/>
    </g>
  );
}

const headings = [
  ["HACE 66 MILLONES", "DE AÑOS"],
  ["ALGO SE ACERCABA", "A LA TIERRA"],
  ["10 KILÓMETROS", "DE DIÁMETRO"],
  ["EL GRAN", "IMPACTO"],
  ["EL SOL", "DESAPARECIÓ"],
  ["75% DE LAS", "ESPECIES"]
];

export default function DinosaurVideoV5() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = Math.min(5, Math.floor(frame/150));
  const f = frame % 150;
  const entrance = spring({frame:f,fps,config:{damping:15,stiffness:95}});
  const zoom = 1 + f*.00035;
  const impact = interpolate(f,[45,60,105],[0,1,0],clamp);
  const shake = scene===3 ? Math.sin(f*2.7)*impact*18 : 0;

  return (
    <AbsoluteFill style={{backgroundColor:"#102738"}}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#82D9D1"/>
            <stop offset="1" stopColor="#FFF0BB"/>
          </linearGradient>
          <radialGradient id="space">
            <stop stopColor="#34466C"/>
            <stop offset="1" stopColor="#10172E"/>
          </radialGradient>
          <radialGradient id="ocean" cx=".3" cy=".3">
            <stop stopColor="#65D4F5"/>
            <stop offset="1" stopColor="#2255A4"/>
          </radialGradient>
        </defs>

        <g transform={`translate(${540+shake} 960) scale(${zoom}) translate(-540 -960)`}>
          {scene===0 && <>
            <Jungle f={f}/>
            <Dinosaur x={230+f*2.8} y={1090} scale={1.7} f={f}/>
            <Dinosaur x={780-f*.6} y={880} scale={.85} f={f+20} color="#F2B65C"/>
            {[0,1,2].map(i=>(
              <path key={i} d="M-28 0 Q-14 -18 0 0 Q14 -18 28 0" transform={`translate(${250+i*170+f*2} ${530+i*55})`} stroke="#426F70" strokeWidth="7" fill="none"/>
            ))}
          </>}

          {(scene===1 || scene===3) && <>
            <rect width="1080" height="1920" fill="url(#space)"/>
            {Array.from({length:65},(_,i)=>(
              <circle key={i} cx={(i*137.3)%1080} cy={(i*263.7)%1920} r={2+i%4} fill="#FFF4DC" opacity={.35+.3*Math.sin(i+f*.05)}/>
            ))}
            <Earth x={scene===1?810:620} y={scene===1?1320:1120} r={scene===1?280:390}/>
            {scene===1 && <>
              <path d="M100 560 Q420 680 760 1120" fill="none" stroke="#FFD166" strokeWidth="5" strokeDasharray="18 22" opacity=".6"/>
              <Rock x={100+f*3.4} y={560+f*3.1} size={1.2} f={f}/>
            </>}
            {scene===3 && <>
              {f<50 && <Rock x={80+f*7} y={450+f*9} size={.65} f={f}/>}
              {f>=45 && [1,2,3].map(i=>(
                <circle key={i} cx="430" cy="900" r={(f-45)*9+i*40} fill="none" stroke="#FFB35C" strokeWidth={22/i} opacity={Math.max(0,1-(f-45)/95)}/>
              ))}
              <circle cx="430" cy="900" r={impact*240} fill="#FFF4B0" opacity={impact}/>
            </>}
          </>}

          {scene===2 && <>
            <rect width="1080" height="1920" fill="#173C50"/>
            {Array.from({length:12},(_,i)=>(
              <path key={i} d={`M80 ${550+i*65} H1000`} stroke="white" strokeDasharray="9 15" opacity=".12"/>
            ))}
            <path d="M70 1320 L310 700 550 1320Z" fill="#79A5B6" stroke="#102738" strokeWidth="8"/>
            <path d="M232 902 L310 700 388 902 330 875 300 925Z" fill="#FFF3D6"/>
            <Rock x={790} y={950} size={2.7*entrance} f={f*.2}/>
            <path d="M105 700 V1320 M85 700 H125 M85 1320 H125" stroke="#FFD166" strokeWidth="6"/>
            <g fill="#FFF3D6" textAnchor="middle" fontFamily="Arial" fontWeight="bold">
              <text x="310" y="1430" fontSize="48">EVEREST</text>
              <text x="310" y="1500" fontSize="56" fill="#FFD166">8.8 km</text>
              <text x="790" y="1430" fontSize="48">ASTEROIDE</text>
              <text x="790" y="1500" fontSize="56" fill="#FFD166">10 km</text>
            </g>
          </>}

          {scene===4 && <>
            <Jungle f={0}/>
            <Dinosaur x={540} y={1170} scale={1.5} f={0}/>
            <rect width="1080" height="1920" fill="#272C3A" opacity={interpolate(f,[0,90],[.25,.88],clamp)}/>
            {Array.from({length:30},(_,i)=>(
              <ellipse key={i} cx={(i*173+f*2)%1300-100} cy={480+(i*97)%720} rx={100+i%4*40} ry="70" fill="#77717B" opacity=".25"/>
            ))}
          </>}

          {scene===5 && <>
            <rect width="1080" height="1920" fill="#173C50"/>
            {Array.from({length:20},(_,i)=>{
              const gone = i<Math.floor(interpolate(f,[15,110],[0,15],clamp));
              return <g key={i} opacity={gone?.22:1}>
                <Dinosaur x={155+(i%4)*250} y={650+Math.floor(i/4)*165} scale={.37} f={gone?0:f}/>
              </g>;
            })}
            <text x="540" y="1630" fontSize="170" fontWeight="900" fontFamily="Arial" textAnchor="middle" fill="#FFD166">
              {Math.round(interpolate(f,[15,110],[0,75],clamp))}%
            </text>
          </>}
        </g>

        <g transform={`translate(0 ${-65*(1-entrance)})`} opacity={entrance}>
          <rect x="55" y="130" width="970" height="245" rx="38" fill="#102738" opacity=".94"/>
          <rect x="95" y="166" width="95" height="10" rx="5" fill="#FFD166"/>
          {headings[scene].map((line,i)=>(
            <text key={i} x="540" y={245+i*83} fontSize="68" fontWeight="900" fontFamily="Arial,sans-serif" textAnchor="middle" fill={i?"#FFD166":"#FFF3D6"}>{line}</text>
          ))}
        </g>

        <text x="540" y="1780" textAnchor="middle" fill="white" opacity=".75" fontSize="26" fontFamily="Arial" letterSpacing="7">MOTION LAB</text>
        {Array.from({length:6},(_,i)=>(
          <rect key={i} x={65+i*160} y="1830" width="145" height="9" rx="4" fill={i<=scene?"#FFD166":"#FFFFFF"} opacity={i<=scene?1:.2}/>
        ))}
      </svg>
    </AbsoluteFill>
  );
}
