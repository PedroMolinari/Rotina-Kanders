import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Svg, {
  Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon,
  RadialGradient, Rect, Stop, Text as SvgText,
} from 'react-native-svg';

const WOOD = '#8A5A3C';
const ROOF = '#B5513F';
const PINKS = ['#F4B6C9', '#F9CFDB', '#EE9DB8', '#FBE0E8'];

// Gerador pseudoaleatório fixo: a cena fica sempre igual entre renderizações.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Win({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <G>
      <Rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={4} fill={WOOD} />
      <Rect x={x} y={y} width={w} height={h} rx={3} fill="url(#glow)" />
      <Line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={WOOD} strokeWidth={2} />
      <Line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={WOOD} strokeWidth={2} />
    </G>
  );
}

// Origem (0,0) = centro da base da fachada principal.
function House() {
  return (
    <G>
      <Ellipse cx={-20} cy={4} rx={170} ry={9} fill="#5C7A55" opacity={0.25} />
      {/* ala lateral (dá a perspectiva) */}
      <Polygon points="-130,-150 -195,-125 -195,0 -130,0" fill="#E3C4A8" />
      <Win x={-178} y={-95} w={30} h={40} />
      <Polygon points="-125,-165 -208,-126 -190,-110 -125,-140" fill="#9E4636" />
      {/* corpo + chaminé + telhado */}
      <Rect x={25} y={-245} width={18} height={50} fill="#A0634F" />
      <Rect x={-130} y={-165} width={190} height={165} fill="#F6E3CF" />
      <Polygon points="-145,-162 -35,-248 75,-162" fill={ROOF} />
      <Polygon points="-145,-162 75,-162 70,-152 -140,-152" fill="#9E4636" />
      <Line x1={-100} y1={-180} x2={-40} y2={-225} stroke="#9E4636" strokeWidth={2} />
      <Line x1={-35} y1={-165} x2={-35} y2={-243} stroke="#9E4636" strokeWidth={2} />
      <Line x1={30} y1={-180} x2={-20} y2={-228} stroke="#9E4636" strokeWidth={2} />
      <Win x={-47} y={-222} w={24} h={30} />
      {/* andar de cima */}
      <Win x={-118} y={-142} w={32} h={44} />
      <Win x={24} y={-142} w={32} h={44} />
      <Win x={-45} y={-142} w={60} h={44} />
      {/* varanda com plantas */}
      <Rect x={-75} y={-96} width={110} height={7} fill={WOOD} />
      <Line x1={-75} y1={-112} x2={35} y2={-112} stroke={WOOD} strokeWidth={3} />
      {[-70, -52, -34, -16, 2, 20, 32].map((px) => (
        <Line key={px} x1={px} y1={-112} x2={px} y2={-96} stroke={WOOD} strokeWidth={2} />
      ))}
      {[-60, -35, -8, 18].map((px, i) => (
        <G key={px}>
          <Circle cx={px} cy={-118} r={9} fill="#7FA070" />
          <Circle cx={px + 5} cy={-123} r={3.5} fill={PINKS[i % 4]} />
          <Circle cx={px - 5} cy={-120} r={3} fill="#FFE9B8" />
        </G>
      ))}
      {/* telhadinho da varanda térrea + sala visível */}
      <Rect x={-118} y={-88} width={112} height={88} fill="#F2C27F" />
      <Rect x={-118} y={-88} width={112} height={88} fill="url(#lamp)" opacity={0.7} />
      <Rect x={-30} y={-80} width={22} height={80} fill={WOOD} />
      {[-72, -52, -32].map((sy) => (
        <Rect key={sy} x={-28} y={sy} width={18} height={4} fill="#5E3B26" />
      ))}
      <Rect x={-108} y={-52} width={72} height={20} rx={9} fill="#E7A8B8" />
      <Rect x={-112} y={-38} width={80} height={26} rx={10} fill="#D98FA3" />
      <Circle cx={-66} cy={-62} r={24} fill="url(#lamp)" />
      <Polygon points="-135,-88 -122,-102 -2,-102 8,-88" fill="#9E4636" />
      {/* porta */}
      <Rect x={8} y={-82} width={40} height={82} rx={4} fill={WOOD} />
      <Rect x={15} y={-74} width={26} height={30} rx={3} fill="url(#glow)" />
      <Circle cx={40} cy={-36} r={2.5} fill={ROOF} />
      {/* vigas aparentes */}
      <Line x1={-130} y1={-165} x2={-130} y2={0} stroke={WOOD} strokeWidth={5} />
      <Line x1={60} y1={-165} x2={60} y2={0} stroke={WOOD} strokeWidth={5} />
      <Line x1={-130} y1={-92} x2={60} y2={-92} stroke={WOOD} strokeWidth={5} />
    </G>
  );
}

// Origem = base do tronco.
function Sakura() {
  const blossoms = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 95 }, () => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 120;
      return {
        x: Math.cos(a) * d * 1.15,
        y: -215 + Math.sin(a) * d * 0.8,
        r: 14 + r() * 16,
        c: PINKS[Math.floor(r() * 4)],
      };
    });
  }, []);
  return (
    <G>
      <Ellipse cx={0} cy={4} rx={60} ry={8} fill="#5C7A55" opacity={0.25} />
      <Path d="M-18,0 C-14,-60 -24,-110 -10,-175 L14,-175 C24,-110 14,-60 22,0 Z" fill="#7A4B3A" />
      <Path d="M0,-150 C-30,-170 -60,-180 -90,-215" stroke="#7A4B3A" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Path d="M6,-160 C30,-185 55,-195 85,-225" stroke="#7A4B3A" strokeWidth={9} fill="none" strokeLinecap="round" />
      {blossoms.map((b, i) => (
        <Circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={0.93} />
      ))}
      {/* balanço */}
      <Line x1={-75} y1={-172} x2={-75} y2={-34} stroke="#C9A27A" strokeWidth={2.5} />
      <Line x1={-33} y1={-172} x2={-33} y2={-34} stroke="#C9A27A" strokeWidth={2.5} />
      <Rect x={-83} y={-35} width={58} height={7} rx={2} fill={WOOD} />
    </G>
  );
}

function Mailbox() {
  return (
    <G>
      <Ellipse cx={0} cy={3} rx={18} ry={4} fill="#5C7A55" opacity={0.25} />
      <Rect x={-4} y={-40} width={8} height={42} fill="#7A4B3A" />
      <Rect x={-20} y={-72} width={40} height={34} rx={8} fill="#C4584E" />
      <Rect x={-20} y={-72} width={40} height={10} rx={5} fill="#D9736A" />
      <Path d="M0,-44 C-10,-52 -5,-62 0,-56 C5,-62 10,-52 0,-44 Z" fill="#FBE0E8" />
    </G>
  );
}

// Salsicha dormindo, virado para a esquerda. Origem = chão sob o corpo.
function Dog() {
  return (
    <G>
      <Ellipse cx={0} cy={4} rx={38} ry={5} fill="#5C7A55" opacity={0.25} />
      <Path d="M34,-10 C42,-14 46,-18 50,-20" stroke="#8B4A2B" strokeWidth={4} strokeLinecap="round" fill="none" />
      <Ellipse cx={4} cy={-8} rx={32} ry={10} fill="#8B4A2B" />
      <Ellipse cx={-12} cy={1} rx={8} ry={3.5} fill="#7A3E22" />
      <Ellipse cx={-31} cy={-9} rx={11} ry={9} fill="#9A5532" />
      <Ellipse cx={-40} cy={-3} rx={6} ry={4} fill="#7A3E22" />
      <Ellipse cx={-22} cy={-5} rx={5} ry={9} fill="#6E3720" />
      <Path d="M-37,-11 q3,2 6,0" stroke="#3B1D10" strokeWidth={1.5} fill="none" />
      <SvgText x={-34} y={-24} fontSize={11} fontWeight="bold" fill={'#B5526F'}>z</SvgText>
      <SvgText x={-24} y={-33} fontSize={14} fontWeight="bold" fill={'#B5526F'}>z</SvgText>
    </G>
  );
}

function Fence({ n }: { n: number }) {
  return (
    <G>
      <Rect x={0} y={-26} width={n * 16} height={4} fill="#EADBC8" />
      <Rect x={0} y={-12} width={n * 16} height={4} fill="#EADBC8" />
      {Array.from({ length: n }, (_, i) => (
        <Rect key={i} x={i * 16 + 3} y={-34} width={9} height={34} rx={3} fill="#F6EBDD" />
      ))}
    </G>
  );
}

function Bush({ seed, w = 90, h = 34 }: { seed: number; w?: number; h?: number }) {
  const { leaves, flowers } = useMemo(() => {
    const r = rng(seed);
    const cols = ['#F4A6C0', '#F9CFDB', '#FFE9B8', '#E98CAB'];
    return {
      leaves: Array.from({ length: 8 }, () => ({ x: (r() - 0.5) * w, y: -r() * h * 0.6, r: h * 0.35 + r() * h * 0.25 })),
      flowers: Array.from({ length: 13 }, () => ({ x: (r() - 0.5) * w * 1.05, y: -r() * h * 0.95, r: 3 + r() * 2.5, c: cols[Math.floor(r() * 4)] })),
    };
  }, [seed, w, h]);
  return (
    <G>
      {leaves.map((l, i) => (<Circle key={`l${i}`} cx={l.x} cy={l.y} r={l.r} fill={i % 2 ? '#7FA070' : '#92B481'} />))}
      {flowers.map((f, i) => (<Circle key={`f${i}`} cx={f.x} cy={f.y} r={f.r} fill={f.c} />))}
    </G>
  );
}

function StonePath({ x1, y1, x2, y2, n = 7 }: { x1: number; y1: number; x2: number; y2: number; n?: number }) {
  return (
    <G>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const cx = x1 + (x2 - x1) * t + (i % 2 ? 9 : -9);
        const cy = y1 + (y2 - y1) * t;
        return <Ellipse key={i} cx={cx} cy={cy} rx={16 + t * 12} ry={6 + t * 4} fill="#E6D3BC" stroke="#CDB598" strokeWidth={1.5} />;
      })}
    </G>
  );
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${x},${y}) scale(${s})`} opacity={0.55}>
      <Ellipse cx={0} cy={0} rx={50} ry={14} fill="#FFFFFF" />
      <Ellipse cx={-20} cy={-10} rx={24} ry={14} fill="#FFFFFF" />
      <Ellipse cx={14} cy={-14} rx={28} ry={16} fill="#FFFFFF" />
    </G>
  );
}

type Place = { x: number; y: number; s: number };

export default function GardenScene({ width, height }: { width: number; height: number }) {
  const wide = width > height;
  const VW = wide ? 1000 : 400;
  const VH = wide ? 625 : 800;

  const L = wide
    ? {
        horizon: 300,
        house: { x: 650, y: 470, s: 1.1 } as Place,
        tree: { x: 230, y: 480, s: 1.2 } as Place,
        mail: { x: 395, y: 505, s: 1.1 } as Place,
        dog: { x: 545, y: 520, s: 1.2 } as Place,
        path: { x1: 655, y1: 480, x2: 470, y2: 585 },
        fence: { x: 800, y: 495, n: 12 },
        bushes: [{ x: 70, y: 565, seed: 3, w: 130 }, { x: 330, y: 560, seed: 5, w: 100 }, { x: 830, y: 530, seed: 9, w: 130 }, { x: 940, y: 560, seed: 11, w: 110 }],
        clouds: [{ x: 780, y: 90, s: 1.2 }, { x: 560, y: 60, s: 0.8 }],
      }
    : {
        horizon: 400,
        house: { x: 285, y: 510, s: 0.8 } as Place,
        tree: { x: 100, y: 535, s: 0.95 } as Place,
        mail: { x: 78, y: 640, s: 1 } as Place,
        dog: { x: 240, y: 625, s: 1.05 } as Place,
        path: { x1: 292, y1: 518, x2: 205, y2: 710 },
        fence: { x: 318, y: 590, n: 6 },
        bushes: [{ x: 30, y: 590, seed: 3, w: 90 }, { x: 345, y: 545, seed: 5, w: 90 }, { x: 330, y: 690, seed: 9, w: 120 }, { x: 40, y: 730, seed: 11, w: 110 }],
        clouds: [{ x: 300, y: 250, s: 0.9 }, { x: 70, y: 230, s: 0.7 }],
      };

  const bgTrees = useMemo(() => {
    const r = rng(21);
    return Array.from({ length: wide ? 16 : 8 }, (_, i) => ({
      x: (i / (wide ? 15 : 7)) * VW + (r() - 0.5) * 40,
      y: L.horizon - 10 - r() * 30,
      r: 38 + r() * 34,
      c: i % 2 ? '#8FAE7E' : '#7E9B6F',
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wide]);

  const at = (p: Place) => `translate(${p.x},${p.y}) scale(${p.s})`;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#C9B6D9" />
          <Stop offset="0.55" stopColor="#F2C4D0" />
          <Stop offset="1" stopColor="#FBE3D5" />
        </LinearGradient>
        <LinearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#A8C08F" />
          <Stop offset="1" stopColor="#7E9F69" />
        </LinearGradient>
        <RadialGradient id="glow" cx="50%" cy="50%" r="70%">
          <Stop offset="0" stopColor="#FFF0BF" />
          <Stop offset="1" stopColor="#F7B955" />
        </RadialGradient>
        <RadialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#FFE7A8" stopOpacity={0.95} />
          <Stop offset="1" stopColor="#FFE7A8" stopOpacity={0} />
        </RadialGradient>
      </Defs>

      <Rect x={0} y={0} width={VW} height={VH} fill="url(#sky)" />
      {L.clouds.map((c, i) => (<Cloud key={i} {...c} />))}
      {bgTrees.map((t, i) => (<Circle key={i} cx={t.x} cy={t.y} r={t.r} fill={t.c} />))}
      <Path d={`M0,${L.horizon} Q${VW * 0.5},${L.horizon - 30} ${VW},${L.horizon} L${VW},${VH} L0,${VH} Z`} fill="url(#ground)" />

      <G transform={`translate(${L.fence.x},${L.fence.y})`}><Fence n={L.fence.n} /></G>
      <G transform={at(L.house)}><House /></G>
      <StonePath {...L.path} />
      <G transform={at(L.tree)}><Sakura /></G>
      <G transform={at(L.mail)}><Mailbox /></G>
      <G transform={at(L.dog)}><Dog /></G>
      {L.bushes.map((b) => (
        <G key={b.seed} transform={`translate(${b.x},${b.y})`}><Bush seed={b.seed} w={b.w} /></G>
      ))}
    </Svg>
  );
}
