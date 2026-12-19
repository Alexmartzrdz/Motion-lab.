import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate
} from "remotion";
import PreviousVideo from "./DinosaurVideoV5";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
};

const ink = "#203D39";

function Plant({x,y,s=1,bend=0,color="#398B62"}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${bend})`}>
      <path d="M0 0 Q-12 -80 0 -170"
        stroke="#285D48" strokeWidth="9" fill="none"/>
      {[-1,1].map(side =>
        [0,1,2].map(i => (
          <path key={`${side}-${i}`}
            d={`M0 ${-35-i*43}
            Q${side*110} ${-110-i*35}
            ${side*85} ${-35-i*43}
            Q${side*45} ${-12-i*43} 0 ${-35-i*43}`}
            fill={color}/>
        ))
      )}
    </g>
  );
}

function Tree({x,y,s=1,color="#387E65"}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28 0 Q-5 -200 -45 -410
        L35 -410 Q5 -180 30 0Z"
        fill="#82634B"/>
      <path d="M0 -240 L-110 -350 M0 -300 L120 -410"
        stroke="#82634B" strokeWidth="25"
        strokeLinecap="round"/>
      {Array.from({length:9},(_,i)=>(
        <ellipse key={i}
          cx={Math.cos(i*2.4)*115}
          cy={-410+Math.sin(i*2.4)*65}
          rx="105" ry="82"
          fill={color}/>
      ))}
      <ellipse cx="-40" cy="-470" rx="100" ry="55"
        fill="#B2D98C" opacity=".25"/>
    </g>
  );
}

function Dino({x,y,s=1,f,small=false,feeding=false}) {
  const palette = small
    ? {body:"#E5AA54",dark:"#AD743A",light:"#FFE1A1",spike:"#A65C38"}
    : {body:"#65B984",dark:"#397C5C",light:"#BDE2A1",spike:"#E7CB71"};

  const stride = feeding ? 0 : Math.sin(f*.15)*24;
  const bounce = feeding ? 0 : Math.abs(Math.sin(f*.15))*7;
  const head = feeding
    ? interpolate(f,[0,35,70,110,149],[0,20,35,12,-5],clamp)
    : Math.sin(f*.075)*4;

  function Leg({px,angle,back=false}) {
    return (
      <g transform={`rotate(${angle} ${px} -85)`}>
        <path d={`M${px-20} -85
          Q${px-30} -40 ${px-20} -5
          L${px+30} -5
          Q${px+48} -20 ${px+13} -25
          L${px+23} -85Z`}
          fill={back?palette.dark:palette.body}
          stroke={ink} strokeWidth="6"
          strokeLinejoin="round"/>
      </g>
    );
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-12" cy="2" rx="175" ry="23"
        fill="#163F31" opacity=".16"/>
      <ellipse cx="-12" cy="0" rx="115" ry="11"
        fill="#163F31" opacity=".24"/>

      <Leg px={-65} angle={-stride} back/>
      <Leg px={65} angle={stride} back/>

      <g transform={`translate(0 ${-bounce})`}>
        <g transform={`rotate(${Math.sin(f*.09)*9} -90 -120)`}>
          <path d="M-85 -155
            Q-175 -135 -248 -205
            Q-218 -100 -88 -85Z"
            fill={palette.body}
            stroke={ink} strokeWidth="7"/>
        </g>

        <ellipse cy="-135" rx="125" ry="79"
          fill={palette.body}
          stroke={ink} strokeWidth="7"/>

        <ellipse cx="15" cy="-110" rx="80" ry="42"
          fill={palette.light}/>

        {[-90,-48,-6,36].map((p,i)=>(
          <path key={i}
            d={`M${p} -190 l18 -37 l23 39Z`}
            fill={palette.spike}
            stroke={ink} strokeWidth="4"/>
        ))}

        <g transform={`rotate(${head} 75 -150)`}>
          <path d="M45 -125 Q48 -235 105 -250
            L151 -170 L105 -110Z"
            fill={palette.body}
            stroke={ink} strokeWidth="7"/>

          <rect x="82" y="-285" width="150" height="105"
            rx="44" fill={palette.body}
            stroke={ink} strokeWidth="7"/>

          <ellipse cx="177" cy="-244" rx="20"
            ry={f%95>89?2:23} fill="#FFFDF1"/>
          <circle cx="183" cy="-244" r="9" fill={ink}/>
          <circle cx="214" cy="-220" r="5" fill={ink}/>

          <path d={`M158 -205 Q184 ${-195+Math.sin(f*.35)*5} 214 -207`}
            stroke={ink} strokeWidth="5"
            fill="none" strokeLinecap="round"/>
        </g>

        <path d="M87 -126 q27 25 47 0"
          stroke={palette.dark}
          strokeWidth="13" fill="none"
          strokeLinecap="round"/>
      </g>

      <Leg px={-42} angle={stride}/>
      <Leg px={75} angle={-stride}/>
    </g>
  );
}

function Forest({f,dark=false}) {
  const bigX = dark ? 430+f*.5 : 225+f*2.1;
  const smallX = 755;
  const wind = dark ? 20 : 3;

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#forestSky)"/>

      <circle cx="800" cy="490" r="155"
        fill="#FFE6A4"/>

      {Array.from({length:5},(_,i)=>(
        <ellipse key={i}
          cx={(i*260+f*.5)%1400-150}
          cy={460+i%2*100}
          rx="150" ry="37"
          fill="#FFF7D7" opacity=".7"/>
      ))}

      <path d="M0 1050 L190 630 390 1020
        650 560 940 980 1080 760 V1500 H0Z"
        fill="#8AB6A1"/>

      <path d="M0 1160 Q220 760 450 1100
        T1080 960 V1600 H0Z"
        fill="#619E7C"/>

      {Array.from({length:7},(_,i)=>(
        <Tree key={i}
          x={i*190-40-f*.12}
          y={1190+i%2*40}
          s={.85+i%3*.15}
          color={i%2?"#478B70":"#559C78"}/>
      ))}

      <path d="M0 1200 Q280 1100 550 1190
        T1080 1170 V1920 H0Z"
        fill="#74AA65"/>

      <path d="M0 1390 Q260 1270 550 1370
        T1080 1330 V1650
        Q780 1530 500 1590 T0 1600Z"
        fill="#C4B486"/>

      <path d="M0 1390 Q260 1270 550 1370
        T1080 1330"
        stroke="#A6A16E" strokeWidth="9"
        fill="none"/>

      {Array.from({length:26},(_,i)=>(
        <ellipse key={i}
          cx={(i*137)%1080}
          cy={1410+(i*67)%180}
          rx={5+i%4*4} ry="4"
          fill="#9C916E" opacity=".55"/>
      ))}

      <Dino x={smallX} y={1335}
        s={.77} f={f} small feeding/>

      <Plant x={940} y={1340} s={1.2}
        color="#519B52"
        bend={Math.sin(f*.14)*5+
          interpolate(f,[25,70,130],[0,18,0],clamp)}/>

      <Dino x={bigX} y={1490}
        s={1.32} f={f}/>

      {Array.from({length:12},(_,i)=>{
        const age=(f+i*7)%40;
        return (
          <ellipse key={i}
            cx={bigX-70-age*3-i%3*18}
            cy={1485-age*.85}
            rx={7+age*.6}
            ry={4+age*.25}
            fill="#E5D2A1"
            opacity={(1-age/40)*.6}/>
        );
      })}

      {Array.from({length:7},(_,i)=>{
        const x=i*175-40;
        const near=Math.max(0,1-Math.abs(bigX-x)/190);
        return <Plant key={i}
          x={x} y={1650+i%2*60}
          s={1.2+i%3*.35}
          bend={Math.sin(f*.08+i)*wind+near*22}
          color={i%2?"#397F4C":"#528E4E"}/>;
      })}

      <path d="M0 1730 Q220 1640 540 1770
        T1080 1700 V1920 H0Z"
        fill="#245C46"/>

      <Plant x={60} y={1920} s={2.8}
        bend={Math.sin(f*.05)*wind}
        color="#397B50"/>
      <Plant x={1030} y={1920} s={3}
        bend={Math.sin(f*.06+2)*wind}
        color="#326D48"/>
    </g>
  );
}

function DustCloud({x,y,s,opacity,f,seed}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}
      opacity={opacity}>
      {Array.from({length:11},(_,i)=>{
        const angle=i*2.4+seed;
        const drift=Math.sin(f*.035+i+seed)*18;
        return (
          <circle key={i}
            cx={Math.cos(angle)*100+drift}
            cy={Math.sin(angle)*65}
            r={75+i%3*19}
            fill={["#514D58","#77717A","#999098"][i%3]}/>
        );
      })}
      <ellipse cx="0" cy="-45" rx="130" ry="55"
        fill="#B2A6A1" opacity=".18"/>
    </g>
  );
}

function Heading({dark,f}) {
  const alpha=interpolate(f,[0,12],[0,1],clamp);
  return (
    <g opacity={alpha}>
      <rect x="55" y="130" width="970" height="245"
        rx="38" fill="#102738" opacity=".94"/>
      <rect x="95" y="166" width="95" height="10"
        rx="5" fill="#FFD166"/>
      <text x="540" y="245" textAnchor="middle"
        fontSize="68" fontWeight="900"
        fontFamily="Arial" fill="#FFF3D6">
        {dark?"EL SOL":"HACE 66 MILLONES"}
      </text>
      <text x="540" y="328" textAnchor="middle"
        fontSize="68" fontWeight="900"
        fontFamily="Arial" fill="#FFD166">
        {dark?"DESAPARECIÓ":"DE AÑOS"}
      </text>
    </g>
  );
}

export default function DinosaurVideoV51() {
  const frame=useCurrentFrame();
  const scene=Math.min(5,Math.floor(frame/150));
  const f=frame%150;
  const dark=scene===4;

  if(scene!==0 && scene!==4) {
    return <PreviousVideo/>;
  }

  const darkness=interpolate(f,[0,140],[.08,.78],clamp);
  const zoom=1+f*.00025;

  return (
    <AbsoluteFill style={{background:"#102738"}}>
      <svg viewBox="0 0 1080 1920"
        width="100%" height="100%">
        <defs>
          <linearGradient id="forestSky"
            x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#81CFC9"/>
            <stop offset="1" stopColor="#FFF1BE"/>
          </linearGradient>
        </defs>

        <g transform={`translate(540 960)
          scale(${zoom}) translate(-540 -960)`}>

          <Forest f={f} dark={dark}/>

          {dark && <>
            <rect width="1080" height="1920"
              fill="#252331" opacity={darkness}/>

            {Array.from({length:9},(_,i)=>{
              const age=Math.max(0,f-i*9);
              const size=.35+age*.012;
              return (
                <DustCloud key={i}
                  x={-280+age*7+i*100}
                  y={560+i%3*175-age*.5}
                  s={size}
                  opacity={Math.min(.94,age/22)}
                  f={f} seed={i}/>
              );
            })}

            {Array.from({length:55},(_,i)=>(
              <ellipse key={i}
                cx={(i*137+f*(3+i%4))%1200-60}
                cy={400+(i*173+f*1.5)%1300}
                rx={2+i%5}
                ry={2+i%3}
                fill="#D4C7B5"
                opacity={.2+i%4*.12}/>
            ))}

            <path d="M0 1500 Q250 1420 550 1510
              T1080 1490 V1920 H0Z"
              fill="#77717A"
              opacity={darkness*.35}/>
          </>}
        </g>

        <Heading dark={dark} f={f}/>

        <text x="540" y="1780"
          textAnchor="middle" fill="white"
          opacity=".75" fontSize="26"
          fontFamily="Arial" letterSpacing="7">
          MOTION LAB
        </text>

        {Array.from({length:6},(_,i)=>(
          <rect key={i}
            x={65+i*160} y="1830"
            width="145" height="9" rx="4"
            fill={i<=scene?"#FFD166":"#FFFFFF"}
            opacity={i<=scene?1:.2}/>
        ))}
      </svg>
    </AbsoluteFill>
  );
}
