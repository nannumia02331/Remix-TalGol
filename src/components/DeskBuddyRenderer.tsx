import React, { memo } from 'react';
import {
  DeskBuddyAccessory,
  DeskBuddyAction,
  DeskBuddyGlassesStyle,
  DeskBuddyId,
  DeskBuddyOutfit,
} from '../types/keyboard';

export interface DeskBuddyCatalogItem {
  id: Exclude<DeskBuddyId, 'none'>;
  name: string;
  bnTitle: string;
  bnDesc: string;
  badge: string;
  defaultPrimaryColor: string;
  defaultOutfitColor: string;
  defaultHasSunglasses?: boolean;
}

export const DESK_BUDDY_CATALOG: DeskBuddyCatalogItem[] = [
  {
    id: 'talgol_photo_boy',
    name: 'TalGol Photo Boy',
    bnTitle: 'TalGol ডেস্ক ফটো বয়',
    bnDesc: 'TalGol পেন কাপ, হাসিখুশি গাছ, 10:25 ঘড়ি ও রঙিন RGB কী-বোর্ডে লাইভ টাইপিং বয়',
    badge: 'Photo Boy',
    defaultPrimaryColor: '#38BDF8',
    defaultOutfitColor: '#7C3AED',
  },
  {
    id: 'talgol_3d_boy',
    name: 'TalGol 3D Boy',
    bnTitle: 'সানগ্লাস ৩ডি TalGol বয়',
    bnDesc: 'TalGol পেন কাপ, হাসিখুশি গাছ ও 10:25 ডিজিটাল ঘড়ি ডেস্কে টাইপিং বয়',
    badge: 'New Boy 2',
    defaultPrimaryColor: '#06B6D4',
    defaultOutfitColor: '#1E293B',
    defaultHasSunglasses: true,
  },
  {
    id: 'gamer_boy_rgb',
    name: 'RGB Gamer Boy',
    bnTitle: 'হ্যান্ডসাম গেমার বয় (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে বসে ৩ গুণ চওড়া RGB কীবোর্ডে কী-পজিশন অনুযায়ী বাম ও ডান হাতে টাইপ করে',
    badge: '3x RGB Boy',
    defaultPrimaryColor: '#38BDF8',
    defaultOutfitColor: '#1D4ED8',
  },
  {
    id: 'gamer_girl_rgb',
    name: 'RGB Gamer Girl',
    bnTitle: 'কিউট গেমার গার্ল (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে বসে ৩ গুণ চওড়া RGB কীবোর্ডে বাম ও ডান হাতে স্মুথলি টাইপ করে',
    badge: '3x RGB Girl',
    defaultPrimaryColor: '#EC4899',
    defaultOutfitColor: '#BE185D',
  },
  {
    id: 'gamer_cat_rgb',
    name: 'RGB Gamer Cat',
    bnTitle: 'কিউট গেমার ক্যাট (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে বসে থাবা দিয়ে ৩ গুণ চওড়া RGB কীবোর্ডে কী-পজিশন অনুযায়ী টাইপ করে',
    badge: '3x RGB Cat',
    defaultPrimaryColor: '#A855F7',
    defaultOutfitColor: '#4338CA',
  },
];

export interface DeskBuddyActivityMeta {
  id: DeskBuddyAction;
  bnLabel: string;
  emoji: string;
}

export const DESK_BUDDY_EXTRA_ACTIVITIES: DeskBuddyActivityMeta[] = [
  { id: 'magic', bnLabel: 'হাত দিয়ে ম্যাজিক দেখানো', emoji: '🪄' },
  { id: 'scatter_flowers', bnLabel: 'ফুল ছড়িয়ে দেওয়া', emoji: '🌸' },
  { id: 'water_plants', bnLabel: 'পানি ঢালা', emoji: '🚿' },
  { id: 'sing_song', bnLabel: 'গান গাওয়া', emoji: '🎶' },
  { id: 'cry', bnLabel: 'চোখে পানি নিয়ে কাঁদা', emoji: '😭' },
  { id: 'laugh', bnLabel: 'প্রাণ খুলে হাসা', emoji: '🤣' },
  { id: 'rainbow', bnLabel: 'রংধনু তৈরি করা', emoji: '🌈' },
  { id: 'confetti', bnLabel: 'চারদিকে রঙিন কাগজ ছড়ানো', emoji: '🎊' },
  { id: 'mouth_bubbles', bnLabel: 'মুখ দিয়ে বুদবুদ ছাড়া', emoji: '🫧' },
  { id: 'heart_hands', bnLabel: 'হাত দিয়ে হার্ট তৈরি করা', emoji: '🫶' },
  { id: 'butterflies', bnLabel: 'হাত থেকে প্রজাপতি উড়িয়ে দেওয়া', emoji: '🦋' },
  { id: 'sleep_snore', bnLabel: 'ঘুমিয়ে পড়বে, নাক ডাকবে', emoji: '😴' },
  { id: 'surprised', bnLabel: 'অবাক হয়ে তাকাবে', emoji: '😲' },
  { id: 'angry', bnLabel: 'রাগ করে মুখ লাল করা', emoji: '😡' },
  { id: 'shy', bnLabel: 'লজ্জা পেয়ে মুখ ঢাকবে', emoji: '🙈' },
  { id: 'yawn_sneeze', bnLabel: 'হাই তুলবে ও হাঁচি দেবে', emoji: '🤧' },
  { id: 'dance', bnLabel: 'নিজের জায়গায় দাঁড়িয়ে নাচবে', emoji: '🕺' },
  { id: 'clap', bnLabel: 'হাততালি দেবে', emoji: '👏' },
  { id: 'facepalm', bnLabel: 'নিজের কপালে হাত মারবে', emoji: '🤦' },
  { id: 'eye_roll', bnLabel: 'চোখ ঘুরিয়ে তাকাবে', emoji: '🙄' },
  { id: 'sing_mic', bnLabel: 'মাইক্রোফোন হাতে গান গাইবে', emoji: '🎤' },
  { id: 'play_guitar', bnLabel: 'গিটার বাজাবে', emoji: '🎸' },
  { id: 'play_drums', bnLabel: 'ড্রাম বাজাবে', emoji: '🥁' },
  { id: 'music_dance', bnLabel: 'গানের তালে নাচবে', emoji: '💃' },
  { id: 'whistle', bnLabel: 'শিস দেবে', emoji: '😗' },
  { id: 'dj_wave', bnLabel: 'DJ-এর মতো হাত নাড়াবে', emoji: '🎧' },
  { id: 'blow_bubbles', bnLabel: 'চারদিকে বুদবুদ ছড়াবে', emoji: '🫧' },
  { id: 'rain_dance', bnLabel: 'বৃষ্টিতে নাচবে', emoji: '🌧️' },
  { id: 'smell_flower', bnLabel: 'ফুলের ঘ্রাণ নেবে', emoji: '🌷' },
  { id: 'snowfall', bnLabel: 'চারদিকে তুষার পড়বে', emoji: '❄️' },
  { id: 'shed_leaves', bnLabel: 'গাছের পাতা ঝরাবে', emoji: '🍂' },
  { id: 'offer_rose', bnLabel: 'ব্যবহারকারীর দিকে গোলাপ এগিয়ে দেবে', emoji: '🌹' },
  { id: 'welcome_wave', bnLabel: 'হাত নেড়ে স্বাগত জানাবে', emoji: '👋' },
  { id: 'think', bnLabel: 'মাথায় হাত দিয়ে চিন্তা করবে', emoji: '🤔' },
  { id: 'read_book', bnLabel: 'হাতে বই নিয়ে পড়বে', emoji: '📖' },
  { id: 'camera_pose', bnLabel: 'ক্যামেরা দিয়ে ছবি তুলবে', emoji: '📸' },
  { id: 'gift_box', bnLabel: 'একটি গিফট বক্স খুলে চমক দেখাবে', emoji: '🎁' },
];

export type BuddyFunctionalReaction =
  | 'none'
  | 'enter'
  | 'space'
  | 'backspace'
  | 'shift'
  | 'numpad'
  | 'edit'
  | 'symbol';

export type BuddyIdleSubState = 'calm' | 'coffee' | 'music';

export interface DeskBuddyRendererProps {
  buddyId: DeskBuddyId;
  sizePx?: number;
  widthPx?: number;
  primaryColor?: string;
  outfit?: DeskBuddyOutfit;
  outfitColor?: string;
  hatEnabled?: boolean;
  hat?: DeskBuddyAccessory;
  hatColor?: string;
  glassesEnabled?: boolean;
  glassesStyle?: DeskBuddyGlassesStyle;
  glassesColor?: string;
  isTyping?: boolean;
  typingSpeedCps?: number;
  typingZone?: 'left' | 'center' | 'right';
  typingXPct?: number;
  idleSubState?: BuddyIdleSubState;
  functionalReaction?: BuddyFunctionalReaction;
  activeActivity?: DeskBuddyAction;
  animationSpeed?: number;
  className?: string;
}

export type NormalizedBuddyKind =
  | 'talgol_photo_boy'
  | 'talgol_3d_boy'
  | 'gamer_boy_rgb'
  | 'gamer_girl_rgb'
  | 'gamer_cat_rgb';

export function normalizeBuddyId(id: DeskBuddyId): NormalizedBuddyKind {
  if (id === 'talgol_3d_boy' || id === 'coder_girl') return 'talgol_3d_boy';
  if (id === 'gamer_boy_rgb' || id === 'rgb_gamer_boy' || id === 'gamer_boy') {
    return 'gamer_boy_rgb';
  }
  if (id === 'gamer_girl_rgb' || id === 'cute_girl_typer' || id === 'gamer_girl') {
    return 'gamer_girl_rgb';
  }
  if (
    id === 'gamer_cat_rgb' ||
    id === 'cute_cat_typer' ||
    id === 'bongo_cat' ||
    id === 'pixel_cat' ||
    id === 'white_kitten'
  ) {
    return 'gamer_cat_rgb';
  }
  return 'talgol_photo_boy';
}

export function isWideGamerBuddy(kind: NormalizedBuddyKind): boolean {
  return (
    kind === 'gamer_boy_rgb' ||
    kind === 'gamer_girl_rgb' ||
    kind === 'gamer_cat_rgb'
  );
}

export function resolveBuddyHandKinematics(
  typingZone: 'left' | 'center' | 'right',
  typingXPct: number | undefined,
  isTyping: boolean,
  isWideGamer: boolean
): {
  leftHandTyping: boolean;
  rightHandTyping: boolean;
  leftHandShiftX: number;
  rightHandShiftX: number;
  activeKeyLocalX: number;
  gazeShiftX: number;
} {
  const clampedPct =
    typeof typingXPct === 'number' && Number.isFinite(typingXPct)
      ? Math.max(4, Math.min(96, typingXPct))
      : typingZone === 'left'
      ? 22
      : typingZone === 'right'
      ? 78
      : 50;

  const effectiveZone: 'left' | 'center' | 'right' =
    typeof typingXPct === 'number'
      ? clampedPct < 45
        ? 'left'
        : clampedPct > 55
        ? 'right'
        : 'center'
      : typingZone;

  const leftHandTyping = isTyping && (effectiveZone === 'left' || effectiveZone === 'center');
  const rightHandTyping = isTyping && (effectiveZone === 'right' || effectiveZone === 'center');

  if (!isWideGamer) {
    return {
      leftHandTyping,
      rightHandTyping,
      leftHandShiftX: leftHandTyping && effectiveZone === 'left' ? -12 : 0,
      rightHandShiftX: rightHandTyping && effectiveZone === 'right' ? 12 : 0,
      activeKeyLocalX: effectiveZone === 'left' ? 22 : effectiveZone === 'right' ? 86 : 54,
      gazeShiftX: effectiveZone === 'left' ? -3.2 : effectiveZone === 'right' ? 3.2 : 0,
    };
  }

  // Wide 3x RGB keyboard spans x = -36 .. 162 (width = 198) in character coordinate space (center = 63)
  const kbStartX = -36;
  const kbWidth = 198;
  const targetX = kbStartX + 10 + (clampedPct / 100) * (kbWidth - 20);
  const restLeftX = 28;
  const restRightX = 98;

  return {
    leftHandTyping,
    rightHandTyping,
    leftHandShiftX: isTyping && effectiveZone === 'left' ? Math.max(-54, Math.min(20, targetX - restLeftX)) : 0,
    rightHandShiftX: isTyping && effectiveZone === 'right' ? Math.max(-20, Math.min(54, targetX - restRightX)) : 0,
    activeKeyLocalX: targetX,
    gazeShiftX: ((clampedPct - 50) / 50) * 4.5,
  };
}

export const DeskBuddyRenderer: React.FC<DeskBuddyRendererProps> = memo(({
  buddyId,
  sizePx = 56,
  widthPx,
  primaryColor = '#38BDF8',
  outfit = 'none',
  outfitColor = '#7C3AED',
  hatEnabled = false,
  hat = 'cap',
  hatColor = '#F59E0B',
  glassesEnabled = false,
  glassesStyle = 'cool_shades',
  glassesColor = '#0F172A',
  isTyping = false,
  typingSpeedCps = 3,
  typingZone = 'center',
  typingXPct,
  idleSubState = 'calm',
  functionalReaction = 'none',
  activeActivity = 'idle',
  animationSpeed = 1,
  className = '',
}) => {
  if (buddyId === 'none') return null;
  const kind = normalizeBuddyId(buddyId);
  const wideGamer = isWideGamerBuddy(kind);
  const speedScale = Math.max(0.45, Math.min(2.4, animationSpeed || 1));
  const tapSpeedMs = Math.max(
    110,
    Math.round((isTyping ? Math.max(150, 440 - typingSpeedCps * 28) : 900) / speedScale)
  );
  const {
    leftHandTyping,
    rightHandTyping,
    leftHandShiftX,
    rightHandShiftX,
    activeKeyLocalX,
    gazeShiftX,
  } = resolveBuddyHandKinematics(typingZone, typingXPct, isTyping, wideGamer);

  const isDancing =
    activeActivity === 'dance' ||
    activeActivity === 'music_dance' ||
    activeActivity === 'rain_dance' ||
    activeActivity === 'dj_wave';
  const isSleeping = activeActivity === 'sleep_snore' || activeActivity === 'tired_lie';
  const isAngry = activeActivity === 'angry';
  const isCrying = activeActivity === 'cry';
  const isLaughing = activeActivity === 'laugh';
  const isSurprised = activeActivity === 'surprised';
  const isShy = activeActivity === 'shy';
  const isMusicIdle = !isTyping && activeActivity === 'idle' && idleSubState === 'music';
  const isCoffeeIdle = !isTyping && activeActivity === 'idle' && idleSubState === 'coffee';

  const bodyAnimClass = isDancing
    ? 'animate-talgol-buddy-dance'
    : functionalReaction === 'enter' || functionalReaction === 'shift'
    ? 'animate-talgol-buddy-hop'
    : isSleeping
    ? 'animate-talgol-buddy-sleep'
    : isTyping
    ? 'animate-talgol-buddy-breathe'
    : '';

  const effectiveHat = hatEnabled && hat !== 'none' ? hat : 'none';
  const showDefaultShades = kind === 'talgol_3d_boy' && !glassesEnabled;
  const effectiveGlasses: DeskBuddyGlassesStyle | 'none' = glassesEnabled
    ? glassesStyle
    : showDefaultShades
    ? 'cool_shades'
    : 'none';

  const aspectW = wideGamer ? 240 : 186;
  const aspectH = 92;
  const baseWidth =
    typeof widthPx === 'number' && widthPx > 0
      ? Math.round(widthPx)
      : Math.round((sizePx * aspectW) / aspectH);
  const renderedWidth = wideGamer
    ? Math.max(Math.round(baseWidth * 1.38), Math.round((sizePx * aspectW) / aspectH))
    : baseWidth;

  // Outfit color override or character native clothing
  const hasCustomOutfit = outfit !== 'none';
  const shirtColor = hasCustomOutfit
    ? outfitColor
    : kind === 'talgol_3d_boy'
    ? '#181B24'
    : kind === 'gamer_boy_rgb'
    ? '#1D4ED8'
    : kind === 'gamer_girl_rgb'
    ? '#DB2777'
    : kind === 'gamer_cat_rgb'
    ? '#4338CA'
    : '#5B1A78';

  const skinColor =
    kind === 'gamer_cat_rgb'
      ? '#FFF8F0'
      : kind === 'gamer_girl_rgb'
      ? '#FCE0D2'
      : kind === 'gamer_boy_rgb'
      ? '#F6CBB1'
      : kind === 'talgol_3d_boy'
      ? '#F7C9AA'
      : '#ECC1A1';

  const skinShade =
    kind === 'gamer_cat_rgb'
      ? '#F3DFC8'
      : kind === 'gamer_girl_rgb'
      ? '#EBB39A'
      : '#DBA37E';

  return (
    <div
      className={`relative inline-flex items-end justify-center select-none pointer-events-none ${className}`}
      style={
        {
          width: `${renderedWidth}px`,
          height: `${sizePx}px`,
          '--talgol-buddy-tap-ms': `${tapSpeedMs}ms`,
          '--talgol-buddy-speed': `${(1 / speedScale).toFixed(2)}s`,
        } as React.CSSProperties
      }
      aria-label={kind}
    >
      {kind === 'talgol_photo_boy' && (
        <div
          className={`relative w-full h-full ${bodyAnimClass}`}
          style={{
            transform: isTyping
              ? typingZone === 'left'
                ? 'translate3d(-1.5px, 0, 0) rotate(-1.2deg)'
                : typingZone === 'right'
                ? 'translate3d(1.5px, 0, 0) rotate(1.2deg)'
                : undefined
              : undefined,
            transition: 'transform 120ms ease-out',
          }}
        >
          <img
            src="/assets/images/buddy_talgol_boy.png"
            alt="TalGol Photo Boy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-fill select-none pointer-events-none drop-shadow-[0_3px_8px_rgba(2,6,23,0.45)]"
            draggable={false}
          />
          {/* Left-hand key press ripple on keyboard */}
          {leftHandTyping && (
            <span
              className="absolute bottom-[17%] left-[34%] w-[16%] h-[16%] rounded-full bg-cyan-300/75 blur-[3px] animate-talgol-buddy-hand-left pointer-events-none"
              style={{ boxShadow: '0 0 10px #22D3EE' }}
            />
          )}
          {/* Right-hand key press ripple on keyboard */}
          {rightHandTyping && (
            <span
              className="absolute bottom-[17%] left-[52%] w-[16%] h-[16%] rounded-full bg-fuchsia-400/75 blur-[3px] animate-talgol-buddy-hand-right pointer-events-none"
              style={{ boxShadow: '0 0 10px #E879F9' }}
            />
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${aspectW} ${aspectH}`}
        className={`${
          kind === 'talgol_photo_boy' ? 'absolute inset-0' : ''
        } w-full h-full overflow-visible`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rgbKb_${kind}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="25%" stopColor="#8B5CF6" />
            <stop offset="52%" stopColor="#06B6D4" />
            <stop offset="76%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id={`deskNeon_${kind}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* === CHARACTER GROUP (Centered cleanly in 186-wide viewBox) === */}
        <g transform={`translate(${aspectW / 2 - 63}, 0)`}>
          {kind !== 'talgol_photo_boy' && (
          <>
          {/* 1. Gaming Chair / Desk Backdrop */}
          <g className={bodyAnimClass}>
            {wideGamer ? (
              <g>
                {/* Detailed Ergonomic RGB Gaming Chair */}
                {/* Side bolsters */}
                <path
                  d="M36,72 L38,31 Q39,14 63,14 Q87,14 88,31 L90,72 Z"
                  fill="#090D16"
                  stroke={`url(#rgbKb_${kind})`}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Chair Wing Accent Stripes */}
                <path
                  d="M42,32 Q44,20 63,20 Q82,20 84,32 L82,66 L44,66 Z"
                  fill="#172033"
                />
                <path
                  d="M45,25 L50,25 L48,54 L43,54 Z"
                  fill={kind === 'gamer_girl_rgb' ? '#F472B6' : kind === 'gamer_cat_rgb' ? '#A855F7' : '#22D3EE'}
                  opacity="0.88"
                />
                <path
                  d="M81,25 L76,25 L78,54 L83,54 Z"
                  fill={kind === 'gamer_girl_rgb' ? '#F472B6' : kind === 'gamer_cat_rgb' ? '#A855F7' : '#22D3EE'}
                  opacity="0.88"
                />
                {/* Headrest Pillow */}
                <rect
                  x="50"
                  y="19"
                  width="26"
                  height="8.5"
                  rx="4"
                  fill="#1E293B"
                  stroke={primaryColor}
                  strokeWidth="1.1"
                />
                {/* Gaming Chair Armrests */}
                <rect x="33" y="59" width="8" height="14" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="1" />
                <rect x="85" y="59" width="8" height="14" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="1" />
                {/* Wagging Cat Tail beside Chair for gamer_cat_rgb */}
                {kind === 'gamer_cat_rgb' && (
                  <path
                    d="M90,65 Q106,57 104,41 Q103,35 98,37"
                    fill="none"
                    stroke="#FFF8F0"
                    strokeWidth="5.2"
                    strokeLinecap="round"
                    className="animate-talgol-buddy-breathe"
                  />
                )}
              </g>
            ) : (
              <>
                {/* Racing Gaming Chair */}
                <path
                  d="M41,70 L43,34 Q44,24 63,24 Q82,24 83,34 L85,70 Z"
                  fill="#0F172A"
                  stroke="#0284C7"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M46,35 Q48,29 63,29 Q78,29 80,35 L79,52 L47,52 Z"
                  fill="#1E293B"
                />
              </>
            )}
          </g>

          {/* Extra Props behind / beside desk for TalGol 3D Boy (Wider Desk) */}
          {kind === 'talgol_3d_boy' && (
            <g>
              {/* Glowing TalGol White/Cyan Wide Desk */}
              <rect
                x="-26"
                y="75"
                width="178"
                height="11"
                rx="5"
                fill="#E2E8F0"
                stroke="#38BDF8"
                strokeWidth="1.2"
              />
              <rect
                x="-24"
                y="82"
                width="174"
                height="4.5"
                rx="2.5"
                fill={`url(#deskNeon_${kind})`}
              />
              {/* Left TalGol Pen Cup */}
              <rect x="-22" y="54" width="13" height="21" rx="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
              <line x1="-18" y1="54" x2="-19.5" y2="45" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="-15" y1="54" x2="-15" y2="44" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="-12" y1="54" x2="-10.5" y2="46" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
              <text x="-15.5" y="66" textAnchor="middle" fontSize="3.8" fontWeight="800" fill="#0F172A">
                TalGol
              </text>
              {/* Smiling Potted Plant */}
              <rect x="-6" y="61" width="12" height="14" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
              <circle cx="-2" cy="67" r="0.9" fill="#0F172A" />
              <circle cx="2" cy="67" r="0.9" fill="#0F172A" />
              <path d="M-2,69.5 Q0,71.2 2,69.5" fill="none" stroke="#0F172A" strokeWidth="0.9" strokeLinecap="round" />
              <path d="M0,61 Q-7,52 -4,48 Q1,52 0,61 Z" fill="#22C55E" />
              <path d="M0,61 Q0,49 4,48 Q6,54 0,61 Z" fill="#16A34A" />
              <path d="M0,61 Q7,54 8,51 Q6,59 0,61 Z" fill="#4ADE80" />
              {/* Right Digital Clock 10:25 :) */}
              <rect x="119" y="59" width="29" height="16" rx="4.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
              <rect x="121.5" y="61.5" width="24" height="11" rx="3" fill="#090D16" />
              <text x="130" y="69" textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#22D3EE" fontFamily="monospace">
                10:25
              </text>
              <circle cx="141" cy="65.5" r="0.7" fill="#22D3EE" />
              <circle cx="143.5" cy="65.5" r="0.7" fill="#22D3EE" />
              <path d="M140.5,68 Q142.2,70 144,68" fill="none" stroke="#22D3EE" strokeWidth="0.8" strokeLinecap="round" />
            </g>
          )}

          {/* 2. Torso & Outfit */}
          <g className={bodyAnimClass}>
              <g>
                {/* Shoulders & Shirt */}
                <path
                  d="M36,75 Q37,49 52,47 L74,47 Q89,49 90,75 Z"
                  fill={shirtColor}
                  stroke="rgba(15,23,42,0.35)"
                  strokeWidth="1.1"
                />
                {/* Outfit Details */}
                {(outfit === 'hoodie' || (!hasCustomOutfit && (kind === 'talgol_3d_boy' || wideGamer))) && (
                  <>
                    <path d="M51,48 Q63,56 75,48" fill="none" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.35" />
                    <line x1="57" y1="52" x2="56.5" y2="63" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="69" y1="52" x2="69.5" y2="63" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                  </>
                )}
                {outfit === 'cape' && (
                  <path d="M35,51 L27,76 L99,76 L91,51 Q63,56 35,51 Z" fill={outfitColor} opacity="0.85" />
                )}
                {outfit === 'scarf' && (
                  <>
                    <path d="M50,47 Q63,55 76,47 L77,53 Q63,59 49,53 Z" fill={outfitColor} />
                    <path d="M65,52 L69,67 L62,67 Z" fill={outfitColor} />
                  </>
                )}
                {outfit === 'bowtie' && (
                  <g transform="translate(63,51)">
                    <polygon points="-7,-3.5 0,0 -7,3.5" fill={outfitColor} />
                    <polygon points="7,-3.5 0,0 7,3.5" fill={outfitColor} />
                    <circle cx="0" cy="0" r="1.8" fill="#F8FAFC" />
                  </g>
                )}
                {outfit === 'vest' && (
                  <path d="M51,47 L57,74 L44,74 Z M75,47 L69,74 L82,74 Z" fill="#0F172A" opacity="0.55" />
                )}
                {outfit === 'kimono' && (
                  <path d="M52,47 L69,74 M74,47 L57,74" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
                )}

                {/* Neck */}
                <rect x="58.5" y="40" width="9" height="9" rx="3" fill={skinShade} />
              </g>
            {/* 3. Head, Hair, Face & Expressions */}
            <g transform={`translate(${gazeShiftX}, 0)`}>
              {/* Back Hair Layer for Gamer Girl */}
              {kind === 'gamer_girl_rgb' && (
                <path
                  d="M44,27 Q42,49 48,54 L78,54 Q84,49 82,27 Q81,10 63,9.5 Q45,10 44,27 Z"
                  fill="#4C1D42"
                />
              )}

              {/* Ears (Human vs Cat Ears) */}
              {kind === 'gamer_cat_rgb' ? (
                <g>
                  <polygon points="46,24 44,7 57,16" fill="#FFF8F0" stroke="#E2C7AD" strokeWidth="1.1" strokeLinejoin="round" />
                  <polygon points="47.5,21 46.5,11 54.5,16.5" fill="#F9A8D4" />
                  <polygon points="80,24 82,7 69,16" fill="#FFF8F0" stroke="#E2C7AD" strokeWidth="1.1" strokeLinejoin="round" />
                  <polygon points="78.5,21 79.5,11 71.5,16.5" fill="#F9A8D4" />
                </g>
              ) : (
                <>
                  <ellipse cx="47" cy="30.5" rx="2.8" ry="4" fill={skinShade} />
                  <ellipse cx="79" cy="30.5" rx="2.8" ry="4" fill={skinShade} />
                </>
              )}

              {/* Head Silhouette */}
              <ellipse
                cx="63"
                cy="29.5"
                rx={kind === 'gamer_cat_rgb' ? 16.5 : 15.5}
                ry={kind === 'gamer_cat_rgb' ? 15.5 : 16.5}
                fill={isAngry ? '#FCA5A5' : skinColor}
              />

              {/* Hair by Character */}
              {kind === 'talgol_3d_boy' && (
                <path
                  d="M46,27 Q45,11 63,9.5 Q81,11 80,27 Q76,19 69,21 Q62,15 56,21 Q50,19 46,27 Z"
                  fill="#0F172A"
                />
              )}
              {kind === 'gamer_boy_rgb' && (
                <g>
                  <path
                    d="M46,26 Q45,9.5 63,8.5 Q81,9.5 80,26 Q75,16 69,20 Q63,13 56,21 Q51,16 46,26 Z"
                    fill="#1E1B4B"
                  />
                  {/* Stylish hair highlight streak */}
                  <path
                    d="M52,14 Q61,11 71,15"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </g>
              )}
              {kind === 'gamer_girl_rgb' && (
                <g>
                  {/* Swept Bangs & Cute Hair Clips */}
                  <path
                    d="M46,26 Q47,10 63,9.5 Q79,10 80,26 Q73,17 64,20 Q55,17 46,26 Z"
                    fill="#581C4C"
                  />
                  {/* Cute Pink Bow / Gaming Headband */}
                  <path
                    d="M49,16 Q63,8.5 77,16"
                    fill="none"
                    stroke="#F472B6"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="52" cy="14" r="2.2" fill="#EC4899" stroke="#FFFFFF" strokeWidth="0.7" />
                  <circle cx="74" cy="14" r="2.2" fill="#EC4899" stroke="#FFFFFF" strokeWidth="0.7" />
                </g>
              )}
              {kind === 'gamer_cat_rgb' && (
                <g stroke="#C8A98E" strokeWidth="1.2" strokeLinecap="round">
                  {/* Forehead Tabby Stripes & Whiskers */}
                  <line x1="63" y1="15.5" x2="63" y2="19.5" />
                  <line x1="59" y1="16.2" x2="59.8" y2="19.5" />
                  <line x1="67" y1="16.2" x2="66.2" y2="19.5" />
                  <line x1="42" y1="31" x2="49" y2="32.5" stroke="#94A3B8" strokeWidth="0.9" />
                  <line x1="41.5" y1="35" x2="49" y2="35" stroke="#94A3B8" strokeWidth="0.9" />
                  <line x1="84" y1="31" x2="77" y2="32.5" stroke="#94A3B8" strokeWidth="0.9" />
                  <line x1="84.5" y1="35" x2="77" y2="35" stroke="#94A3B8" strokeWidth="0.9" />
                </g>
              )}

              {/* Cheeks / Blush */}
              <ellipse
                cx="53"
                cy="34"
                rx="3"
                ry="1.7"
                fill={isAngry ? '#EF4444' : '#FB7185'}
                opacity={isShy || isLaughing || isAngry ? 0.78 : 0.35}
              />
              <ellipse
                cx="73"
                cy="34"
                rx="3"
                ry="1.7"
                fill={isAngry ? '#EF4444' : '#FB7185'}
                opacity={isShy || isLaughing || isAngry ? 0.78 : 0.35}
              />

              {/* Eyes */}
              {isSleeping ? (
                <g stroke="#1E293B" strokeWidth="1.6" fill="none" strokeLinecap="round">
                  <path d="M53,29 Q56,31.5 59,29" />
                  <path d="M67,29 Q70,31.5 73,29" />
                </g>
              ) : isLaughing ? (
                <g stroke="#1E293B" strokeWidth="1.8" fill="none" strokeLinecap="round">
                  <path d="M53,29 Q56,26 59,29" />
                  <path d="M67,29 Q70,26 73,29" />
                </g>
              ) : (
                <g>
                  <ellipse cx="56" cy="28.5" rx="2.6" ry={isSurprised ? 3.2 : 2.5} fill="#0F172A" />
                  <ellipse cx="70" cy="28.5" rx="2.6" ry={isSurprised ? 3.2 : 2.5} fill="#0F172A" />
                  <circle
                    cx={activeActivity === 'eye_roll' ? 56 : 55.2}
                    cy={activeActivity === 'eye_roll' ? 26.8 : 27.7}
                    r="0.95"
                    fill="#FFFFFF"
                  />
                  <circle
                    cx={activeActivity === 'eye_roll' ? 70 : 69.2}
                    cy={activeActivity === 'eye_roll' ? 26.8 : 27.7}
                    r="0.95"
                    fill="#FFFFFF"
                  />
                </g>
              )}

              {/* Eyebrows */}
              <g stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round">
                <line
                  x1="52.5"
                  y1={isAngry ? 25 : 24}
                  x2="59"
                  y2={isAngry ? 26.5 : 23.6}
                />
                <line
                  x1="67"
                  y1={isAngry ? 26.5 : 23.6}
                  x2="73.5"
                  y2={isAngry ? 25 : 24}
                />
              </g>

              {/* Crying Animated Tears */}
              {isCrying && (
                <g fill="#38BDF8">
                  <path d="M54.5,31 Q52.5,36 54.5,39 Q56.5,36 54.5,31 Z" className="animate-talgol-buddy-tear" />
                  <path d="M71.5,31 Q69.5,36 71.5,39 Q73.5,36 71.5,31 Z" className="animate-talgol-buddy-tear" />
                </g>
              )}

              {/* Mouth / Cat Snout */}
              {kind === 'gamer_cat_rgb' && !isSurprised && !isLaughing && !isCrying && !isAngry ? (
                <g>
                  <polygon points="61,35 65,35 63,37" fill="#FB7185" />
                  <path
                    d="M59,38.5 Q61,40.5 63,37.8 Q65,40.5 67,38.5"
                    fill="none"
                    stroke="#7C2D12"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>
              ) : isSurprised ? (
                <ellipse cx="63" cy="38.5" rx="2.5" ry="3.2" fill="#991B1B" />
              ) : isLaughing || activeActivity === 'sing_mic' || activeActivity === 'sing_song' ? (
                <path d="M58.5,37 Q63,43.5 67.5,37 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.9" />
              ) : isCrying || isAngry ? (
                <path d="M59,40 Q63,37 67,40" fill="none" stroke="#7F1D1D" strokeWidth="1.5" strokeLinecap="round" />
              ) : activeActivity === 'whistle' ? (
                <circle cx="63" cy="39" r="1.8" fill="#BE123C" />
              ) : (
                <path
                  d="M59.5,38 Q63,41 66.5,38"
                  fill="none"
                  stroke="#7C2D12"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}

              {/* Glasses Overlay */}
              {effectiveGlasses !== 'none' && (
                <g>
                  {effectiveGlasses === 'cool_shades' && (
                    <g>
                      <rect x="49.5" y="25.2" width="11.5" height="7" rx="2.4" fill={glassesColor} stroke="#E2E8F0" strokeWidth="0.8" />
                      <rect x="65" y="25.2" width="11.5" height="7" rx="2.4" fill={glassesColor} stroke="#E2E8F0" strokeWidth="0.8" />
                      <line x1="61" y1="27.5" x2="65" y2="27.5" stroke="#E2E8F0" strokeWidth="1.2" />
                      <line x1="51" y1="26.8" x2="54.5" y2="30.5" stroke="#38BDF8" strokeWidth="0.9" opacity="0.55" />
                      <line x1="66.5" y1="26.8" x2="70" y2="30.5" stroke="#38BDF8" strokeWidth="0.9" opacity="0.55" />
                    </g>
                  )}
                  {effectiveGlasses === 'reading_glasses' && (
                    <g fill="rgba(224,242,254,0.28)" stroke={glassesColor} strokeWidth="1.4">
                      <circle cx="56" cy="28.5" r="5" />
                      <circle cx="70" cy="28.5" r="5" />
                      <line x1="61" y1="28.5" x2="65" y2="28.5" />
                    </g>
                  )}
                  {effectiveGlasses === 'star_glasses' && (
                    <g fill={glassesColor} stroke="#FDE047" strokeWidth="1">
                      <polygon points="55,22 57,26.5 61.5,27 58,30 59,34.5 55,32 51,34.5 52,30 48.5,27 53,26.5" />
                      <polygon points="71,22 73,26.5 77.5,27 74,30 75,34.5 71,32 67,34.5 68,30 64.5,27 69,26.5" />
                    </g>
                  )}
                </g>
              )}

              {/* Headphones on Music Idle or DJ Wave */}
              {(isMusicIdle || activeActivity === 'dj_wave') && (
                <g>
                  <path d="M45,29 Q45,10 63,10 Q81,10 81,29" fill="none" stroke={primaryColor} strokeWidth="3.2" strokeLinecap="round" />
                  <rect x="42.5" y="24" width="5.5" height="10" rx="2.5" fill="#0F172A" stroke={primaryColor} strokeWidth="1.2" />
                  <rect x="78" y="24" width="5.5" height="10" rx="2.5" fill="#0F172A" stroke={primaryColor} strokeWidth="1.2" />
                </g>
              )}

              {/* Hats */}
              {effectiveHat !== 'none' && (
                <g>
                  {effectiveHat === 'cap' && (
                    <g>
                      <path d="M46,21 Q48,8 63,8 Q78,8 80,21 Z" fill={hatColor} />
                      <path d="M45,20 Q64,17 85,22 Q68,24 45,20 Z" fill="#0F172A" opacity="0.82" />
                    </g>
                  )}
                  {effectiveHat === 'crown' && (
                    <polygon
                      points="51,16 53,6 59,12 63,4 67,12 73,6 75,16"
                      fill={hatColor}
                      stroke="#FEF08A"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  )}
                  {effectiveHat === 'wizard_hat' && (
                    <g>
                      <ellipse cx="63" cy="17" rx="18" ry="3.5" fill={hatColor} />
                      <polygon points="52,17 63,1 74,17" fill={hatColor} />
                      <text x="63" y="13" textAnchor="middle" fontSize="5" fill="#FEF08A">★</text>
                    </g>
                  )}
                  {effectiveHat === 'santa_hat' && (
                    <g>
                      <path d="M48,18 Q60,3 77,13 L75,18 Z" fill={hatColor} />
                      <rect x="47" y="15.5" width="30" height="4.2" rx="2" fill="#FFFFFF" />
                      <circle cx="78" cy="13" r="3" fill="#FFFFFF" />
                    </g>
                  )}
                  {effectiveHat === 'beret' && (
                    <g>
                      <ellipse cx="61" cy="14" rx="15" ry="6" transform="rotate(-8 61 14)" fill={hatColor} />
                      <line x1="61" y1="8" x2="62" y2="5.5" stroke={hatColor} strokeWidth="1.8" strokeLinecap="round" />
                    </g>
                  )}
                  {effectiveHat === 'bunny_ears' && (
                    <g fill="#FFFFFF" stroke={hatColor} strokeWidth="1.4">
                      <ellipse cx="55" cy="7" rx="3.2" ry="9" transform="rotate(-8 55 7)" />
                      <ellipse cx="71" cy="7" rx="3.2" ry="9" transform="rotate(8 71 7)" />
                    </g>
                  )}
                  {effectiveHat === 'halo' && (
                    <ellipse cx="63" cy="6.5" rx="12" ry="2.8" fill="none" stroke={hatColor} strokeWidth="2.4" />
                  )}
                </g>
              )}
            </g>
          </g>

          {/* 4. Keyboard Surface (3x-Wide RGB Mechanical Keyboard for Gamer Buddies vs Standard Wide Keyboard) */}
          {wideGamer ? (
            <g transform="translate(-36, 70)">
              {/* RGB Underglow Desk Strip */}
              <rect
                x="-2"
                y="13.5"
                width="202"
                height="4.5"
                rx="2.2"
                fill={`url(#rgbKb_${kind})`}
                opacity="0.72"
              />
              {/* 3x-Wide Keyboard Chassis */}
              <rect
                x="0"
                y="0"
                width="198"
                height="15.5"
                rx="4"
                fill="#070B14"
                stroke={`url(#rgbKb_${kind})`}
                strokeWidth="1.7"
              />
              {/* Top RGB Backlit Row */}
              {Array.from({ length: 24 }, (_, idx) => {
                const kx = 4 + idx * 8;
                const colors = ['#F43F5E', '#F59E0B', '#22C55E', '#06B6D4', '#3B82F6', '#A855F7', '#EC4899'];
                const kc = colors[idx % colors.length];
                return (
                  <rect
                    key={`r1-${idx}`}
                    x={kx}
                    y="2.2"
                    width="6.2"
                    height="3.2"
                    rx="0.9"
                    fill="#111827"
                    stroke={kc}
                    strokeWidth="0.65"
                  />
                );
              })}
              {/* Middle RGB Backlit Row */}
              {Array.from({ length: 23 }, (_, idx) => {
                const kx = 7 + idx * 8;
                const colors = ['#A855F7', '#EC4899', '#F43F5E', '#F59E0B', '#22C55E', '#06B6D4', '#3B82F6'];
                const kc = colors[idx % colors.length];
                return (
                  <rect
                    key={`r2-${idx}`}
                    x={kx}
                    y="6.4"
                    width="6.2"
                    height="3.1"
                    rx="0.9"
                    fill="#111827"
                    stroke={kc}
                    strokeWidth="0.65"
                  />
                );
              })}
              {/* Bottom Row & Wide RGB Spacebar */}
              <rect x="6" y="10.6" width="38" height="2.7" rx="0.9" fill="#1E293B" stroke="#EC4899" strokeWidth="0.6" />
              <rect x="49" y="10.4" width="100" height="3" rx="1.2" fill={`url(#rgbKb_${kind})`} opacity="0.88" />
              <rect x="154" y="10.6" width="38" height="2.7" rx="0.9" fill="#1E293B" stroke="#22D3EE" strokeWidth="0.6" />
              {/* Active Key Position RGB Ripple */}
              {isTyping && (
                <circle
                  cx={Math.max(10, Math.min(188, activeKeyLocalX + 36))}
                  cy="7.5"
                  r="10"
                  fill={kind === 'gamer_girl_rgb' ? '#F472B6' : '#22D3EE'}
                  opacity="0.58"
                />
              )}
            </g>
          ) : (
            <g transform="translate(9, 70)">
              <g>
                <rect x="0" y="0" width="108" height="14" rx="3.5" fill="#090D16" stroke="#22D3EE" strokeWidth="1.4" />
                <g fill="#1E293B" stroke="#38BDF8" strokeWidth="0.45">
                  {[4, 12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 99].map((kx) => (
                    <rect key={kx} x={kx} y="2.5" width="5.5" height="3.2" rx="0.8" />
                  ))}
                  {[6, 14, 22, 30, 38, 46, 54, 62, 70, 78, 86, 94].map((kx) => (
                    <rect key={kx} x={kx} y="6.8" width="5.5" height="3" rx="0.8" />
                  ))}
                  <rect x="28" y="10.4" width="52" height="2.2" rx="1" fill="#0EA5E9" />
                </g>
                {isTyping && (
                  <circle
                    cx={activeKeyLocalX}
                    cy="7"
                    r="7"
                    fill="#22D3EE"
                    opacity="0.52"
                  />
                )}
              </g>
            </g>
          )}

          {/* 5. Position-Reactive Left & Right Typing Arms & Hands */}
          <g>
            {/* Left Arm + Hand: stretches to left key position and types when left/center key pressed */}
            <g
              transform={wideGamer ? undefined : `translate(${leftHandShiftX}, 0)`}
              style={
                wideGamer
                  ? {
                      transform: `translate(${leftHandShiftX}px, 0px)`,
                      transition: 'transform 85ms ease-out',
                    }
                  : undefined
              }
            >
              <g className={leftHandTyping ? 'animate-talgol-buddy-hand-left' : ''}>
                <path
                  d={wideGamer ? 'M41,57 Q24,66 28,74' : 'M42,57 Q34,68 44,74'}
                  fill="none"
                  stroke={skinColor}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                <path
                  d={wideGamer ? 'M41,53 Q33,60 32,64' : 'M42,53 Q39,60 40,63'}
                  fill="none"
                  stroke={shirtColor}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <ellipse
                  cx={wideGamer ? 28 : 46}
                  cy="74"
                  rx="5.4"
                  ry="3.7"
                  fill={skinColor}
                  stroke={skinShade}
                  strokeWidth="0.9"
                />
                {kind === 'gamer_cat_rgb' && (
                  <circle cx={wideGamer ? 28 : 46} cy="74.4" r="1.8" fill="#F9A8D4" opacity="0.85" />
                )}
              </g>
            </g>

            {/* Right Arm + Hand: stretches to right key position and types when right/center key pressed */}
            <g
              transform={wideGamer ? undefined : `translate(${rightHandShiftX}, 0)`}
              style={
                wideGamer
                  ? {
                      transform: `translate(${rightHandShiftX}px, 0px)`,
                      transition: 'transform 85ms ease-out',
                    }
                  : undefined
              }
            >
              <g className={rightHandTyping ? 'animate-talgol-buddy-hand-right' : ''}>
                <path
                  d={wideGamer ? 'M85,57 Q102,66 98,74' : 'M84,57 Q92,68 82,74'}
                  fill="none"
                  stroke={skinColor}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                <path
                  d={wideGamer ? 'M85,53 Q93,60 94,64' : 'M84,53 Q87,60 86,63'}
                  fill="none"
                  stroke={shirtColor}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                {!wideGamer && (
                  <rect x="81" y="68" width="5.5" height="3.2" rx="1" fill="#0F172A" stroke="#38BDF8" strokeWidth="0.5" />
                )}
                <ellipse
                  cx={wideGamer ? 98 : 80}
                  cy="74"
                  rx="5.4"
                  ry="3.7"
                  fill={skinColor}
                  stroke={skinShade}
                  strokeWidth="0.9"
                />
                {kind === 'gamer_cat_rgb' && (
                  <circle cx={wideGamer ? 98 : 80} cy="74.4" r="1.8" fill="#F9A8D4" opacity="0.85" />
                )}
              </g>
            </g>
          </g>
          </>
          )}

          {/* 6. Idle States (Coffee Sip / Music Notes) */}
          {isCoffeeIdle && (
            <g transform="translate(88, 52)">
              <rect x="0" y="6" width="11" height="12" rx="2.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
              <path d="M11,9 Q14.5,9 14.5,12 Q14.5,15 11,15" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
              <rect x="1.5" y="7" width="8" height="2.2" rx="1" fill="#78350F" />
              <path d="M4,4 Q3,1 5,-2 M8,4 Q7,1 9,-2" fill="none" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" className="animate-pulse" />
            </g>
          )}
          {isMusicIdle && (
            <g fill={primaryColor} fontSize="11" fontWeight="700">
              <text x="26" y="20" className="animate-bounce">♪</text>
              <text x="90" y="17" className="animate-bounce">♫</text>
            </g>
          )}

          {/* 7. Functional Key Feedback Overlay */}
          {functionalReaction !== 'none' && activeActivity === 'idle' && (
            <g>
              {functionalReaction === 'enter' && (
                <g transform="translate(89, 14)">
                  <rect x="0" y="0" width="24" height="16" rx="6" fill="#10B981" />
                  <text x="12" y="11" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">✓ ↵</text>
                </g>
              )}
              {functionalReaction === 'space' && (
                <g transform="translate(46, 3)">
                  <rect x="0" y="0" width="34" height="11" rx="5" fill="#0EA5E9" opacity="0.92" />
                  <text x="17" y="8" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">SPACE ⎵</text>
                </g>
              )}
              {functionalReaction === 'backspace' && (
                <g transform="translate(85, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#F43F5E" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">⌫ Oops</text>
                </g>
              )}
              {functionalReaction === 'shift' && (
                <g transform="translate(15, 14)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#F59E0B" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">⇧ UP</text>
                </g>
              )}
              {functionalReaction === 'numpad' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#8B5CF6" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">123</text>
                </g>
              )}
              {functionalReaction === 'edit' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#0D9488" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">✎ Edit</text>
                </g>
              )}
              {functionalReaction === 'symbol' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#EC4899" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">★ #+=</text>
                </g>
              )}
            </g>
          )}

          {/* 8. All 37 Extra Activities Rich SVG Stage */}
          {activeActivity !== 'idle' && (
            <g>
              {activeActivity === 'magic' && (
                <g>
                  <line x1="87" y1="62" x2="104" y2="34" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="104" cy="34" r="3" fill="#FACC15" />
                  <text x="95" y="24" fontSize="11">✨</text>
                  <text x="19" y="26" fontSize="10">🪄</text>
                  <text x="56" y="9" fontSize="9">⭐</text>
                </g>
              )}
              {activeActivity === 'scatter_flowers' && (
                <g className="animate-talgol-buddy-float">
                  <text x="10" y="25" fontSize="12">🌸</text>
                  <text x="34" y="12" fontSize="10">🌺</text>
                  <text x="86" y="18" fontSize="12">🌼</text>
                  <text x="102" y="42" fontSize="11">🌷</text>
                  <text x="18" y="49" fontSize="10">🌸</text>
                </g>
              )}
              {activeActivity === 'water_plants' && (
                <g>
                  <text x="4" y="34" fontSize="15">🚿</text>
                  <circle cx="22" cy="42" r="1.8" fill="#38BDF8" />
                  <circle cx="26" cy="48" r="2" fill="#0EA5E9" />
                  <circle cx="19" cy="51" r="1.6" fill="#7DD3FC" />
                  <text x="88" y="32" fontSize="13">🌱</text>
                </g>
              )}
              {(activeActivity === 'sing_song' || activeActivity === 'sing_mic') && (
                <g>
                  {activeActivity === 'sing_mic' && <text x="78" y="54" fontSize="15">🎤</text>}
                  <text x="20" y="22" fontSize="12" fill="#EC4899">🎵</text>
                  <text x="88" y="19" fontSize="13" fill="#8B5CF6">🎶</text>
                  <text x="58" y="9" fontSize="10" fill="#06B6D4">♪</text>
                </g>
              )}
              {activeActivity === 'play_guitar' && (
                <g>
                  <text x="72" y="64" fontSize="22">🎸</text>
                  <text x="22" y="24" fontSize="11">🎶</text>
                </g>
              )}
              {activeActivity === 'play_drums' && (
                <g>
                  <text x="84" y="64" fontSize="19">🥁</text>
                  <line x1="40" y1="68" x2="54" y2="56" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="86" y1="68" x2="72" y2="56" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              )}
              {(activeActivity === 'dance' || activeActivity === 'music_dance') && (
                <g>
                  <text x="14" y="25" fontSize="12">🎶</text>
                  <text x="92" y="25" fontSize="12">✨</text>
                  <text x="95" y="48" fontSize="11">💃</text>
                </g>
              )}
              {activeActivity === 'whistle' && (
                <g>
                  <text x="76" y="34" fontSize="11">🎵</text>
                  <text x="90" y="23" fontSize="10">♪</text>
                </g>
              )}
              {activeActivity === 'dj_wave' && (
                <g>
                  <rect x="35" y="68" width="56" height="12" rx="3" fill="#0F172A" stroke="#EC4899" strokeWidth="1.2" />
                  <circle cx="48" cy="74" r="4" fill="#38BDF8" />
                  <circle cx="78" cy="74" r="4" fill="#A855F7" />
                  <text x="14" y="24" fontSize="12">🎧</text>
                  <text x="92" y="24" fontSize="12">🎚️</text>
                </g>
              )}
              {(activeActivity === 'blow_bubbles' || activeActivity === 'mouth_bubbles') && (
                <g className="animate-talgol-buddy-float">
                  <circle cx="75" cy="36" r="4.5" fill="rgba(125,211,252,0.45)" stroke="#38BDF8" strokeWidth="1" />
                  <circle cx="88" cy="24" r="6" fill="rgba(244,114,182,0.35)" stroke="#F472B6" strokeWidth="1" />
                  <circle cx="24" cy="22" r="5" fill="rgba(167,243,208,0.4)" stroke="#34D399" strokeWidth="1" />
                  <circle cx="100" cy="40" r="4" fill="rgba(196,181,253,0.45)" stroke="#A78BFA" strokeWidth="1" />
                </g>
              )}
              {activeActivity === 'heart_hands' && (
                <g>
                  <text x="53" y="54" fontSize="16">🫶</text>
                  <text x="20" y="25" fontSize="11">💖</text>
                  <text x="90" y="23" fontSize="11">💗</text>
                </g>
              )}
              {activeActivity === 'butterflies' && (
                <g className="animate-talgol-buddy-float">
                  <text x="14" y="34" fontSize="13">🦋</text>
                  <text x="86" y="20" fontSize="13">🦋</text>
                  <text x="98" y="45" fontSize="11">🦋</text>
                </g>
              )}
              {activeActivity === 'rainbow' && (
                <g opacity="0.88">
                  <path d="M8,36 Q63,-10 118,36" fill="none" stroke="#EF4444" strokeWidth="3" />
                  <path d="M12,38 Q63,-4 114,38" fill="none" stroke="#F59E0B" strokeWidth="3" />
                  <path d="M16,40 Q63,2 110,40" fill="none" stroke="#22C55E" strokeWidth="3" />
                  <path d="M20,42 Q63,8 106,42" fill="none" stroke="#3B82F6" strokeWidth="3" />
                </g>
              )}
              {activeActivity === 'confetti' && (
                <g className="animate-talgol-buddy-float">
                  <rect x="14" y="18" width="5" height="3" fill="#EC4899" transform="rotate(20 14 18)" />
                  <rect x="30" y="9" width="5" height="3" fill="#FACC15" transform="rotate(-35 30 9)" />
                  <rect x="88" y="14" width="5" height="3" fill="#22D3EE" transform="rotate(40 88 14)" />
                  <rect x="102" y="32" width="5" height="3" fill="#22C55E" transform="rotate(-15 102 32)" />
                  <circle cx="22" cy="40" r="2.2" fill="#A855F7" />
                  <circle cx="96" cy="50" r="2.2" fill="#F97316" />
                </g>
              )}
              {activeActivity === 'sleep_snore' && (
                <g fill="#38BDF8" fontWeight="800">
                  <text x="80" y="22" fontSize="10">Z</text>
                  <text x="89" y="15" fontSize="13">z</text>
                  <text x="98" y="10" fontSize="9">z</text>
                </g>
              )}
              {activeActivity === 'surprised' && (
                <text x="84" y="24" fontSize="14" fontWeight="900" fill="#EF4444">!?</text>
              )}
              {activeActivity === 'angry' && (
                <g>
                  <text x="84" y="24" fontSize="13">💢</text>
                  <text x="24" y="24" fontSize="11">😤</text>
                </g>
              )}
              {activeActivity === 'shy' && (
                <g>
                  <ellipse cx="53" cy="34" rx="5.5" ry="6.5" fill={skinColor} stroke={skinShade} strokeWidth="0.9" />
                  <ellipse cx="73" cy="34" rx="5.5" ry="6.5" fill={skinColor} stroke={skinShade} strokeWidth="0.9" />
                  <text x="86" y="25" fontSize="11">💗</text>
                </g>
              )}
              {(activeActivity === 'yawn_sneeze' || activeActivity === 'yawn' || activeActivity === 'sneeze') && (
                <g>
                  <text x="80" y="24" fontSize="12">🤧</text>
                  <text x="94" y="34" fontSize="9" fontWeight="700" fill="#38BDF8">Achoo!</text>
                </g>
              )}
              {activeActivity === 'clap' && (
                <g>
                  <text x="53" y="56" fontSize="16">👏</text>
                  <text x="24" y="25" fontSize="10">✨</text>
                  <text x="90" y="25" fontSize="10">✨</text>
                </g>
              )}
              {activeActivity === 'facepalm' && (
                <ellipse cx="63" cy="27" rx="6" ry="7.5" fill={skinColor} stroke={skinShade} strokeWidth="1" transform="rotate(-14 63 27)" />
              )}
              {activeActivity === 'eye_roll' && (
                <text x="86" y="24" fontSize="11">🙄</text>
              )}
              {activeActivity === 'rain_dance' && (
                <g stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round">
                  <line x1="16" y1="12" x2="13" y2="23" />
                  <line x1="34" y1="8" x2="31" y2="19" />
                  <line x1="88" y1="10" x2="85" y2="21" />
                  <line x1="104" y1="16" x2="101" y2="27" />
                  <line x1="24" y1="36" x2="21" y2="47" />
                </g>
              )}
              {activeActivity === 'smell_flower' && (
                <g>
                  <text x="72" y="45" fontSize="14">🌷</text>
                  <text x="86" y="28" fontSize="10">✨</text>
                </g>
              )}
              {activeActivity === 'snowfall' && (
                <g fill="#FFFFFF" fontSize="11" className="animate-talgol-buddy-float">
                  <text x="12" y="22">❄️</text>
                  <text x="34" y="11">❄️</text>
                  <text x="86" y="16">❄️</text>
                  <text x="102" y="38">❄️</text>
                  <text x="20" y="46">❄️</text>
                </g>
              )}
              {activeActivity === 'shed_leaves' && (
                <g fontSize="12" className="animate-talgol-buddy-float">
                  <text x="12" y="22">🍂</text>
                  <text x="36" y="12">🍁</text>
                  <text x="88" y="18">🍂</text>
                  <text x="100" y="42">🍁</text>
                </g>
              )}
              {activeActivity === 'offer_rose' && (
                <g>
                  <text x="78" y="54" fontSize="19">🌹</text>
                  <text x="93" y="34" fontSize="11">💖</text>
                </g>
              )}
              {activeActivity === 'welcome_wave' && (
                <g>
                  <text x="84" y="34" fontSize="16" className="animate-bounce">👋</text>
                </g>
              )}
              {activeActivity === 'think' && (
                <g>
                  <text x="84" y="24" fontSize="15">💭</text>
                  <text x="90" y="22" fontSize="9">💡</text>
                </g>
              )}
              {activeActivity === 'read_book' && (
                <text x="53" y="64" fontSize="18">📖</text>
              )}
              {activeActivity === 'camera_pose' && (
                <g>
                  <text x="74" y="48" fontSize="16">📸</text>
                  <circle cx="94" cy="30" r="6" fill="#FEF08A" opacity="0.7" />
                </g>
              )}
              {activeActivity === 'gift_box' && (
                <g>
                  <text x="78" y="60" fontSize="18">🎁</text>
                  <text x="88" y="34" fontSize="12">✨</text>
                  <text x="72" y="32" fontSize="11">🎉</text>
                </g>
              )}
              {activeActivity === 'laugh' && (
                <text x="86" y="24" fontSize="12">🤣</text>
              )}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
});
