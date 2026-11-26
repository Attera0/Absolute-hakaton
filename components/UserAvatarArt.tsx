import { useT } from '@/src/providers/LocaleProvider';
import type { AvatarId } from '@/src/types';

import { View } from 'react-native';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

/**
 * Микс-коллекция векторных аватарок: 8 образов на индивидуальных подложках.
 * Рисунок живёт в холсте 100×100, видимая область — круг r=48 (viewBox 1…99):
 * любая фигура обрезается маской <ClipPath><Circle/></ClipPath>, поэтому
 * в сетке выбора (46px), в шапке (42px) и крупно (80–96px) нет «вылезания».
 */

/** Общие кисти коллекции: мягкие радиальные подложки и градиенты материалов. */
function SharedDefs() {
  return (
    <Defs>
      {/* Подложки: свет сверху-слева, глубина внизу-справа. */}
      <RadialGradient id="ua-bg-blue" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#3B5BA8" />
        <Stop offset="0.62" stopColor="#1E2F63" />
        <Stop offset="1" stopColor="#0E1530" />
      </RadialGradient>
      <RadialGradient id="ua-bg-mint" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#5EEAD4" />
        <Stop offset="0.6" stopColor="#10B981" />
        <Stop offset="1" stopColor="#064E3B" />
      </RadialGradient>
      <RadialGradient id="ua-bg-violet" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#A78BFA" />
        <Stop offset="0.6" stopColor="#6D28D9" />
        <Stop offset="1" stopColor="#2A1157" />
      </RadialGradient>
      <RadialGradient id="ua-bg-rose" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#FDA4AF" />
        <Stop offset="0.6" stopColor="#E11D48" />
        <Stop offset="1" stopColor="#6B0B24" />
      </RadialGradient>
      <RadialGradient id="ua-bg-teal" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#3F6F7A" />
        <Stop offset="0.62" stopColor="#1D3A42" />
        <Stop offset="1" stopColor="#0A1418" />
      </RadialGradient>
      <RadialGradient id="ua-bg-graphite" cx="0.34" cy="0.26" r="0.95">
        <Stop offset="0" stopColor="#40404A" />
        <Stop offset="0.62" stopColor="#23232A" />
        <Stop offset="1" stopColor="#0C0C10" />
      </RadialGradient>

      {/* Материалы */}
      <LinearGradient id="ua-teal" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#2DD4BF" />
        <Stop offset="1" stopColor="#0F766E" />
      </LinearGradient>
      <LinearGradient id="ua-rose" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#F9A8D4" />
        <Stop offset="1" stopColor="#DB2777" />
      </LinearGradient>
      <LinearGradient id="ua-hair" x1="0" y1="0" x2="0.4" y2="1">
        <Stop offset="0" stopColor="#4A3325" />
        <Stop offset="1" stopColor="#241811" />
      </LinearGradient>
      <LinearGradient id="ua-gold" x1="0" y1="0" x2="0.2" y2="1">
        <Stop offset="0" stopColor="#FFF4A8" />
        <Stop offset="0.45" stopColor="#FFDD2D" />
        <Stop offset="1" stopColor="#F59E0B" />
      </LinearGradient>
      <LinearGradient id="ua-visor" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#38BDF8" />
        <Stop offset="1" stopColor="#1D4ED8" />
      </LinearGradient>
      <LinearGradient id="ua-plastic" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#FFFFFF" />
        <Stop offset="1" stopColor="#CBD5E1" />
      </LinearGradient>
      <LinearGradient id="ua-fire" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#FDBA74" />
        <Stop offset="0.55" stopColor="#F97316" />
        <Stop offset="1" stopColor="#DC2626" />
      </LinearGradient>
    </Defs>
  );
}

/** Светотеневая вуаль поверх персонажа: объём без «грязных» цветов. */
function InnerShadow() {
  return (
    <>
      {/* Мягкая тень у нижней кромки круга */}
      <Ellipse cx={50} cy={104} rx={70} ry={34} fill="#000000" opacity={0.16} />
      {/* Дневной свет сверху-слева */}
      <Ellipse cx={24} cy={26} rx={36} ry={28} fill="#FFFFFF" opacity={0.06} />
    </>
  );
}

/** 1) Стильный парень в худи и наушниках — бирюзовое худи, тёмный фон. */
function HoodieArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-teal)" />
      <G clipPath="url(#ua-clip)">
      {/* Капюшон-объём за плечами */}
      <Path d="M 22 92 C 22 58, 34 42, 50 42 C 66 42, 78 58, 78 92 Z" fill="#0B3F3A" />
      {/* Корпус худи: плечи плавно уходят вниз и за край круга */}
      <Path
        d="M 50 60 C 33 60, 20 72, 15 92 C 13 98, 12 102, 12 106 L 88 106 C 88 102, 87 98, 85 92 C 80 72, 67 60, 50 60 Z"
        fill="url(#ua-teal)"
      />
      {/* Световое пятно на левой стороне куртки */}
      <Path d="M 50 60 C 33 60, 20 72, 15 92 C 13 98, 12 102, 12 106 L 44 106 Z" fill="#5EEAD4" opacity={0.16} />
      {/* Шея и голова */}
      <Path d="M 45 52 L 55 52 L 55 66 C 55 70, 45 70, 45 66 Z" fill="#D08A5E" />
      <Ellipse cx={50} cy={43} rx={17} ry={18.5} fill="#F2B48C" />
      {/* Уши */}
      <Ellipse cx={33.4} cy={44} rx={2.8} ry={4.2} fill="#E0A075" />
      <Ellipse cx={66.6} cy={44} rx={2.8} ry={4.2} fill="#E0A075" />
      {/* Волосы: объёмная чёлка с симметричной волной */}
      <Path
        d="M 32.5 41 C 31.5 25, 41 21.5, 50 21.5 C 59 21.5, 68.5 25, 67.5 41 C 64 33, 58 30.5, 53 32.5 C 49 34, 44 33.5, 40 35.5 C 36.5 37.3, 34 39, 32.5 41 Z"
        fill="url(#ua-hair)"
      />
      <Path d="M 41 26 C 45 23.5, 52 23, 57 25" stroke="#6B4B34" strokeWidth={1.4} strokeLinecap="round" fill="none" opacity={0.8} />
      {/* Брови */}
      <Path d="M 38.5 41.2 C 40.5 39.8, 43, 39.8, 44.8 41" stroke="#241811" strokeWidth={1.6} strokeLinecap="round" fill="none" />
      <Path d="M 55.2 41 C 57 39.8, 59.5 39.8, 61.5 41.2" stroke="#241811" strokeWidth={1.6} strokeLinecap="round" fill="none" />
      {/* Глаза */}
      <Ellipse cx={42} cy={45.5} rx={2.4} ry={2.6} fill="#17130F" />
      <Ellipse cx={58} cy={45.5} rx={2.4} ry={2.6} fill="#17130F" />
      <Circle cx={42.9} cy={44.6} r={0.8} fill="#FFFFFF" />
      <Circle cx={58.9} cy={44.6} r={0.8} fill="#FFFFFF" />
      {/* Нос и улыбка */}
      <Path d="M 50 47.5 L 49 51.5 L 51.2 51.5" stroke="#C08055" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M 44.5 55 C 47 57.6, 53 57.6, 55.5 55" stroke="#8A4B2D" strokeWidth={1.8} strokeLinecap="round" fill="none" />
      {/* Наушники: симметричная дуга через макушку */}
      <Path
        d="M 30.5 44 C 30.5 26.5, 39.5 18.5, 50 18.5 C 60.5 18.5, 69.5 26.5, 69.5 44"
        stroke="#F1EEE6"
        strokeWidth={4.6}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M 30.5 44 C 30.5 26.5, 39.5 18.5, 50 18.5 C 60.5 18.5, 69.5 26.5, 69.5 44"
        stroke="#FFFFFF"
        strokeWidth={1.4}
        strokeLinecap="round"
        fill="none"
        opacity={0.7}
      />
      {/* Амбушюры: скруглённые капсулы симметрично по бокам */}
      <Rect x={26.5} y={36.5} width={9} height={16} rx={4.5} fill="#FFDD2D" />
      <Rect x={64.5} y={36.5} width={9} height={16} rx={4.5} fill="#FFDD2D" />
      <Rect x={28.6} y={38.4} width={2.4} height={12.2} rx={1.2} fill="#FFF7C2" opacity={0.9} />
      <Rect x={66.6} y={38.4} width={2.4} height={12.2} rx={1.2} fill="#FFF7C2" opacity={0.9} />
      <InnerShadow />
      </G>
    </>
  );
}

/** 2) Девушка в модных очках с пучком — розовая подложка. */
function SunshineArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-rose)" />
      <G clipPath="url(#ua-clip)">
      {/* Пучок: волосы + скрутка */}
      <Circle cx={50} cy={16.5} r={9.6} fill="url(#ua-hair)" />
      <Path d="M 44.5 12.5 C 47.5 9.5, 53 9.5, 55.5 12.5" stroke="#6B4B34" strokeWidth={1.6} strokeLinecap="round" fill="none" />
      <Circle cx={63.5} cy={20} r={2.6} fill="#FBBF24" />
      {/* Плечи */}
      <Path
        d="M 50 64 C 35 64, 24 74, 19 92 C 17 98, 16 102, 16 106 L 84 106 C 84 102, 83 98, 81 92 C 76 74, 65 64, 50 64 Z"
        fill="url(#ua-rose)"
      />
      {/* Воротник-вырез */}
      <Path d="M 41 65 C 44 72, 56 72, 59 65 C 56 63.5, 44 63.5, 41 65 Z" fill="#BE185D" opacity={0.55} />
      {/* Шея и голова */}
      <Path d="M 45.5 53 L 54.5 53 L 54.5 66 C 54.5 69.5, 45.5 69.5, 45.5 66 Z" fill="#D99468" />
      <Ellipse cx={50} cy={44} rx={16.5} ry={18} fill="#E8A87C" />
      {/* Волосы: купол с пробором и волны по бокам до плеч */}
      <Path
        d="M 33 50 C 30 29, 39 22, 50 22 C 61 22, 70 29, 67 50 C 65.2 42, 63 37.5, 59 35 C 53 31.5, 47 31.5, 41 35 C 37 37.5, 34.8 42, 33 50 Z"
        fill="url(#ua-hair)"
      />
      <Path d="M 37 62 C 34.2 56, 33.4 49, 34.4 43 C 31.6 50, 31.4 57, 33.2 64 Z" fill="url(#ua-hair)" />
      <Path d="M 63 62 C 65.8 56, 66.6 49, 65.6 43 C 68.4 50, 68.6 57, 66.8 64 Z" fill="url(#ua-hair)" />
      <Path d="M 45 26 C 48.5 24.5, 53 24.5, 56 26" stroke="#6B4B34" strokeWidth={1.4} strokeLinecap="round" fill="none" opacity={0.8} />
      {/* Румяна */}
      <Ellipse cx={38.5} cy={52} rx={3.2} ry={2} fill="#F472B6" opacity={0.45} />
      <Ellipse cx={61.5} cy={52} rx={3.2} ry={2} fill="#F472B6" opacity={0.45} />
      {/* Улыбка */}
      <Path d="M 45.5 55.5 C 48 58, 52 58, 54.5 55.5" stroke="#9C4A21" strokeWidth={1.8} strokeLinecap="round" fill="none" />
      {/* Очки «кошачий глаз»: зеркальные линзы */}
      <Path d="M 34.2 44 C 36.6 40.6, 43.4 40.6, 46 44 C 43.6 47.4, 36.6 47.4, 34.2 44 Z" fill="#1A1A1A" />
      <Path d="M 54 44 C 56.6 40.6, 63.4 40.6, 65.8 44 C 63.4 47.4, 56.4 47.4, 54 44 Z" fill="#1A1A1A" />
      <Path d="M 36.4 44.6 C 38.2 42.6, 41 42.4, 42.6 43.4" stroke="#FFFFFF" strokeWidth={0.9} strokeLinecap="round" fill="none" opacity={0.75} />
      <Path d="M 56.2 44.6 C 58 42.6, 60.8 42.4, 62.4 43.4" stroke="#FFFFFF" strokeWidth={0.9} strokeLinecap="round" fill="none" opacity={0.75} />
      <Line x1={46} y1={43.2} x2={54} y2={43.2} stroke="#1A1A1A" strokeWidth={1.6} />
      <Line x1={34.2} y1={43} x2={31} y2={41} stroke="#1A1A1A" strokeWidth={1.2} strokeLinecap="round" />
      <Line x1={65.8} y1={43} x2={69} y2={41} stroke="#1A1A1A" strokeWidth={1.2} strokeLinecap="round" />
      <InnerShadow />
      </G>
    </>
  );
}

/** 3) Звёздочка в очках — дух-тотем из вселенной Казначея (градиент как у него). */
function StarArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-violet)" />
      <G clipPath="url(#ua-clip)">
        {/* Ушки-антеннки как у Казначея */}
        <Path d="M 41 24 C 38 18.5, 33.5 15.5, 28.5 16" stroke="#FFC61A" strokeWidth={3.2} strokeLinecap="round" fill="none" />
        <Path d="M 59 24 C 62 18.5, 66.5 15.5, 71.5 16" stroke="#FFC61A" strokeWidth={3.2} strokeLinecap="round" fill="none" />
        <Circle cx={27} cy={16} r={4.6} fill="url(#ua-gold)" />
        <Circle cx={73} cy={16} r={4.6} fill="url(#ua-gold)" />
        <Circle cx={25.8} cy={14.8} r={1.4} fill="#FFF7C2" />
        <Circle cx={71.8} cy={14.8} r={1.4} fill="#FFF7C2" />
        {/* Пятиконечная звезда-тело */}
        <Path
          d="M 50 19 L 60.5 39.5 L 83.5 43 L 67 58.5 L 70.5 81.5 L 50 71 L 29.5 81.5 L 33 58.5 L 16.5 43 L 39.5 39.5 Z"
          fill="url(#ua-gold)"
        />
        {/* Грань-блик слева и мягкая тень справа */}
        <Path d="M 50 19 L 39.5 39.5 L 16.5 43 L 33 58.5 L 30 78 L 24 50 Z" fill="#FFF9D6" opacity={0.38} />
        <Path d="M 29.5 81.5 L 50 71 L 70.5 81.5 L 50 84 Z" fill="#B45309" opacity={0.5} />
        {/* Очки: круглые линзы с живыми глазками */}
        <Circle cx={41.5} cy={46.5} r={7} fill="#FFFFFF" />
        <Circle cx={58.5} cy={46.5} r={7} fill="#FFFFFF" />
        <Circle cx={41.5} cy={46.5} r={7} fill="none" stroke="#141418" strokeWidth={1.6} />
        <Circle cx={58.5} cy={46.5} r={7} fill="none" stroke="#141418" strokeWidth={1.6} />
        <Line x1={48.4} y1={46.5} x2={51.6} y2={46.5} stroke="#141418" strokeWidth={2} />
        <Circle cx={42.6} cy={47.6} r={3} fill="#141418" />
        <Circle cx={57.4} cy={47.6} r={3} fill="#141418" />
        <Circle cx={43.8} cy={46.4} r={1.05} fill="#FFFFFF" />
        <Circle cx={58.6} cy={46.4} r={1.05} fill="#FFFFFF" />
        {/* Щёчки и улыбка */}
        <Circle cx={33} cy={54} r={2.6} fill="#F59E0B" opacity={0.4} />
        <Circle cx={67} cy={54} r={2.6} fill="#F59E0B" opacity={0.4} />
        <Path d="M 43.5 58 C 46.5 60.8, 53.5 60.8, 56.5 58" stroke="#5B2A0F" strokeWidth={2} strokeLinecap="round" fill="none" />
      </G>
    </>
  );
}

/** 4) Улыбающийся кристалл-призма с антеннкой — мятная подложка. */
function PrismArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-mint)" />
      <G clipPath="url(#ua-clip)">
        {/* Антеннка */}
        <Path d="M 50 27 C 50 21, 53.5 17.5, 59 16.5" stroke="#A7F3D0" strokeWidth={3} strokeLinecap="round" fill="none" />
        <Circle cx={61.5} cy={16} r={4.4} fill="url(#ua-plastic)" />
        <Circle cx={60.3} cy={14.9} r={1.3} fill="#FFFFFF" />
        {/* Кристалл: вытянутый ромб с гранями */}
        <Path d="M 50 23 L 71 46 L 50 84 L 29 46 Z" fill="#38BDF8" />
        <Path d="M 50 23 L 71 46 L 50 52 Z" fill="#BAE6FD" />
        <Path d="M 50 23 L 29 46 L 50 52 Z" fill="#7DD3FC" />
        <Path d="M 29 46 L 50 52 L 50 84 Z" fill="#0EA5E9" />
        <Path d="M 71 46 L 50 52 L 50 84 Z" fill="#0284C7" />
        {/* Блик на верхней грани */}
        <Path d="M 50 27 L 60.5 44 L 50 48 Z" fill="#F0F9FF" opacity={0.6} />
        {/* Глаза-точки и улыбка на центральной грани */}
        <Circle cx={43} cy={56.5} r={2.5} fill="#0C2D48" />
        <Circle cx={57} cy={56.5} r={2.5} fill="#0C2D48" />
        <Circle cx={43.8} cy={55.7} r={0.85} fill="#FFFFFF" />
        <Circle cx={57.8} cy={55.7} r={0.85} fill="#FFFFFF" />
        <Path d="M 43.5 62.5 C 47 65.5, 53 65.5, 56.5 62.5" stroke="#0C2D48" strokeWidth={2} strokeLinecap="round" fill="none" />
        {/* Румянец */}
        <Ellipse cx={36.5} cy={60} rx={2.6} ry={1.7} fill="#7DD3FC" opacity={0.7} />
        <Ellipse cx={63.5} cy={60} rx={2.6} ry={1.7} fill="#7DD3FC" opacity={0.7} />
      </G>
    </>
  );
}

/** 5) Космо-ракета на тёмно-синем фоне со звёздами. */
function RocketArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-blue)" />
      <G clipPath="url(#ua-clip)">
        {/* Звёзды */}
        <Circle cx={20} cy={23} r={1.8} fill="#FFFFFF" opacity={0.9} />
        <Circle cx={79} cy={18} r={1.4} fill="#FFFFFF" opacity={0.7} />
        <Circle cx={83} cy={46} r={1.8} fill="#FFFFFF" opacity={0.8} />
        <Circle cx={17} cy={62} r={1.4} fill="#FFFFFF" opacity={0.7} />
        <Circle cx={72} cy={81} r={1.6} fill="#FFFFFF" opacity={0.6} />
        <Circle cx={30} cy={84} r={1.2} fill="#FFFFFF" opacity={0.55} />
        {/* Пламя */}
        <Path d="M 43 73 C 45 83, 48 89, 50 93 C 52 89, 55 83, 57 73 Z" fill="url(#ua-fire)" />
        <Path d="M 46.5 73 C 47.8 79.5, 49 83.5, 50 86.5 C 51 83.5, 52.2 79.5, 53.5 73 Z" fill="#FDE047" />
        {/* Стабилизаторы */}
        <Path d="M 35 51 C 29 57.5, 26.5 67.5, 27.5 74 C 32 70, 36.5 65.5, 40 63 Z" fill="#EF4444" />
        <Path d="M 65 51 C 71 57.5, 73.5 67.5, 72.5 74 C 68 70, 63.5 65.5, 60 63 Z" fill="#EF4444" />
        {/* Корпус */}
        <Path d="M 50 11 C 61.5 23, 65.5 40, 65.5 54 C 65.5 66, 59.5 73.5, 50 73.5 C 40.5 73.5, 34.5 66, 34.5 54 C 34.5 40, 38.5 23, 50 11 Z" fill="url(#ua-plastic)" />
        {/* Левая затенённая сторона корпуса */}
        <Path d="M 50 11 C 38.5 23, 34.5 40, 34.5 54 C 34.5 66, 40.5 73.5, 50 73.5 Z" fill="#94A3B8" opacity={0.35} />
        {/* Носок и иллюминатор */}
        <Path d="M 50 11 C 55.5 16.5, 59.5 24, 61.5 32 L 38.5 32 C 40.5 24, 44.5 16.5, 50 11 Z" fill="url(#ua-fire)" />
        <Circle cx={50} cy={46} r={9} fill="url(#ua-visor)" />
        <Circle cx={50} cy={46} r={9} fill="none" stroke="#0C4A6E" strokeWidth={2.4} />
        <Ellipse cx={46.6} cy={42.6} rx={2.4} ry={1.8} fill="#FFFFFF" opacity={0.85} />
      </G>
    </>
  );
}

/** 6) Золотая молния на графитовом фоне (в пару к бриллианту-граням). */
function BoltArt() {
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-graphite)" />
      <G clipPath="url(#ua-clip)">
        {/* Бриллианты-орнамент */}
        <Path d="M 50 80 L 60 67.5 L 70 80 L 60 92.5 Z" fill="#7DD3FC" opacity={0.4} />
        <Path d="M 50 80 L 55 73.8 L 60 80 L 55 86.3 Z" fill="#BAE6FD" opacity={0.55} />
        <Path d="M 30 80 L 40 67.5 L 50 80 L 40 92.5 Z" fill="#7DD3FC" opacity={0.28} />
        {/* Молния с золотым градиентом-объёмом */}
        <Path d="M 57 13 L 31 52 L 45.5 52 L 41 87 L 69 44 L 54 44 Z" fill="url(#ua-gold)" />
        <Path d="M 57 13 L 45.5 52 L 41 87 L 54 44 L 54 44 Z" fill="#F59E0B" opacity={0.6} />
        {/* Блик */}
        <Path d="M 53.5 19 L 37 46.5 L 44 46.5 Z" fill="#FFF9D6" opacity={0.85} />
      </G>
    </>
  );
}

/** 7) 8-битный космонавт: чёткие пиксельные квадраты 8×8-сеткой. */
function CosmoArt() {
  // Пиксельная сетка 10×10 с шагом 10 (координаты 0…100).
  const px = (x: number, y: number, w: number, h: number, fill: string, opacity?: number) => (
    <Rect key={`${x}-${y}-${fill}`} x={x} y={y} width={w} height={h} fill={fill} opacity={opacity} />
  );
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-blue)" />
      <G clipPath="url(#ua-clip)">
        {/* Звёзды-пиксели */}
        {px(10, 16, 5, 5, '#FFFFFF', 0.8)}
        {px(85, 24, 5, 5, '#FFFFFF', 0.7)}
        {px(12, 66, 5, 5, '#FFFFFF', 0.6)}
        {px(84, 74, 5, 5, '#FFFFFF', 0.7)}
        {/* Шлем: внешний контур */}
        {px(31, 17, 38, 8, '#E2E8F0')}
        {px(23, 25, 8, 28, '#E2E8F0')}
        {px(69, 25, 8, 28, '#E2E8F0')}
        {px(31, 53, 38, 8, '#E2E8F0')}
        {/* Визор */}
        {px(31, 25, 38, 28, '#0C4A6E')}
        {/* Лицо-пиксели */}
        {px(38, 32, 6, 6, '#FFFFFF')}
        {px(56, 32, 6, 6, '#FFFFFF')}
        {px(40, 34, 3, 3, '#141418')}
        {px(58, 34, 3, 3, '#141418')}
        {px(42, 44, 16, 4, '#FFFFFF')}
        {/* Блик визора */}
        {px(33, 27, 6, 6, '#FFFFFF', 0.25)}
        {/* Торс космонавта */}
        {px(35, 61, 30, 8, '#E2E8F0')}
        {px(31, 69, 38, 24, '#F8FAFC')}
        {px(44, 73, 12, 8, '#FF6B6B')}
        {px(39, 85, 22, 6, '#CBD5E1')}
      </G>
    </>
  );
}

/** 8) 8-битный кибер-герой в неоновых очках — фиолетовая подложка. */
function CyberArt() {
  const px = (x: number, y: number, w: number, h: number, fill: string, opacity?: number) => (
    <Rect key={`${x}-${y}-${fill}`} x={x} y={y} width={w} height={h} fill={fill} opacity={opacity} />
  );
  return (
    <>
      <Circle cx={50} cy={50} r={48} fill="url(#ua-bg-violet)" />
      <G clipPath="url(#ua-clip)">
        {/* Волосы-ирез */}
        {px(29, 15, 42, 8, '#22D3EE')}
        {px(25, 23, 10, 12, '#22D3EE')}
        {px(65, 23, 10, 12, '#22D3EE')}
        {/* Лицо */}
        {px(33, 23, 34, 32, '#F2B48C')}
        {/* Неоновые очки-визор */}
        {px(29, 32, 42, 10, '#111827')}
        {px(33, 34, 13, 6, '#22D3EE')}
        {px(52, 34, 13, 6, '#22D3EE')}
        {px(33, 34, 4, 2, '#FFFFFF', 0.8)}
        {px(52, 34, 4, 2, '#FFFFFF', 0.8)}
        {/* Улыбка-пиксели */}
        {px(40, 48, 20, 4, '#8A3B1F')}
        {px(44, 52, 12, 3, '#FFFFFF')}
        {/* Плечи куртки */}
        {px(25, 63, 50, 11, '#312E81')}
        {px(21, 74, 58, 24, '#1E1B4B')}
        {px(37, 74, 6, 24, '#4F46E5')}
        {px(57, 74, 6, 24, '#4F46E5')}
        {/* Неоновый кулон */}
        {px(46, 77, 8, 8, '#22D3EE')}
      </G>
    </>
  );
}

const ART: Record<AvatarId, () => React.JSX.Element> = {
  hoodie: HoodieArt,
  sunshine: SunshineArt,
  star: StarArt,
  prism: PrismArt,
  rocket: RocketArt,
  bolt: BoltArt,
  cosmo: CosmoArt,
  cyber: CyberArt,
};

/** Порядок плиток в сетке выбора и подписи для accessibilityLabel. */
export function useAvatarList(): { id: AvatarId; label: string }[] {
  const { t } = useT();
  return (
    [
      ['hoodie', 'avatar.hoodie'],
      ['sunshine', 'avatar.sunshine'],
      ['star', 'avatar.star'],
      ['prism', 'avatar.prism'],
      ['rocket', 'avatar.rocket'],
      ['bolt', 'avatar.bolt'],
      ['cosmo', 'avatar.cosmo'],
      ['cyber', 'avatar.cyber'],
    ] as const
  ).map(([id, labelKey]) => ({ id, label: t(labelKey) }));
}

/** Векторная аватарка пользователя: образ по id, размер — любой (42…96). */
export function UserAvatarArt({ id, size = 56 }: { id: AvatarId; size?: number }) {
  const Art = ART[id];
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <SharedDefs />
        <Defs>
          {/* Идеальный круг r=48: ничего не выходит за пределы аватарки. */}
          <ClipPath id="ua-clip">
            <Circle cx={50} cy={50} r={48} />
          </ClipPath>
        </Defs>
        <Art />
      </Svg>
    </View>
  );
}
