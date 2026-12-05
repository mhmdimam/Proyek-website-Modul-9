"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import type {
  BaseDrink,
  IceOption,
  MilkOption,
  SizeOption,
  SugarOption,
  ToppingOption,
} from "@/types";

interface DynamicCupProps {
  base: BaseDrink;
  size: SizeOption;
  milk: MilkOption;
  sugar: SugarOption;
  ice: IceOption;
  toppings: ToppingOption[];
}

const icePositions = [
  { x: 128, y: 196, rotate: -14 },
  { x: 198, y: 198, rotate: 18 },
  { x: 154, y: 223, rotate: 7 },
  { x: 213, y: 251, rotate: -12 },
  { x: 126, y: 263, rotate: 20 },
  { x: 181, y: 283, rotate: -18 },
];

const bobaPositions = [
  { x: 124, y: 343, r: 7.5 },
  { x: 143, y: 352, r: 8 },
  { x: 162, y: 345, r: 7 },
  { x: 181, y: 354, r: 8.5 },
  { x: 200, y: 346, r: 7.5 },
  { x: 218, y: 354, r: 7 },
  { x: 137, y: 365, r: 6.5 },
  { x: 172, y: 366, r: 7.5 },
  { x: 205, y: 367, r: 6.5 },
];

const sugarDots = [
  { x: 142, y: 238, r: 2.2 },
  { x: 205, y: 217, r: 1.8 },
  { x: 176, y: 250, r: 2.4 },
  { x: 220, y: 276, r: 1.7 },
  { x: 116, y: 282, r: 2 },
  { x: 158, y: 301, r: 1.8 },
];

export function DynamicCup({
  base,
  size,
  milk,
  sugar,
  ice,
  toppings,
}: DynamicCupProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const hasCheeseFoam = toppings.some(
    (topping) => topping.id === "cheese-foam",
  );
  const hasBoba = toppings.some(
    (topping) => topping.id === "brown-sugar-boba",
  );
  const hasCaramel = toppings.some(
    (topping) => topping.id === "caramel-drizzle",
  );
  const hasExtraShot = toppings.some(
    (topping) => topping.id === "extra-shot",
  );
  const sugarDotCount = sugar.value === 0 ? 0 : sugar.value === 50 ? 3 : 6;
  const toppingLabel = toppings.map((topping) => topping.name).join(", ");

  return (
    <div className="relative flex w-full items-center justify-center">
      <svg
        viewBox="0 0 340 420"
        role="img"
        aria-label={`Pratinjau ${base.name} ukuran ${size.name}, susu ${milk.name}, gula ${sugar.name}, ${ice.name}${toppingLabel ? `, topping ${toppingLabel}` : ", tanpa topping"}`}
        className="h-auto w-full max-w-[315px]"
      >
        <defs>
          <radialGradient id={`cup-glow-${uid}`}>
            <stop offset="0%" stopColor={base.accent} stopOpacity="0.42" />
            <stop offset="68%" stopColor={base.accent} stopOpacity="0.1" />
            <stop offset="100%" stopColor={base.accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`cup-depth-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.36" />
          </linearGradient>
          <linearGradient id={`cup-glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </linearGradient>
          <clipPath id={`cup-clip-${uid}`}>
            <path d="M87 132 C87 121 96 114 109 114 H231 C244 114 253 121 253 132 L234 354 C231 369 198 384 170 384 C142 384 109 369 106 354 Z" />
          </clipPath>
        </defs>

        <circle cx="170" cy="200" r="150" fill={`url(#cup-glow-${uid})`} />
        <circle
          cx="170"
          cy="204"
          r="145"
          fill="none"
          stroke="#FAF7F2"
          strokeOpacity="0.12"
          strokeDasharray="4 10"
        />
        <circle cx="53" cy="155" r="4" fill="#E7B582" opacity="0.65" />
        <circle cx="292" cy="252" r="3" fill="#FAF7F2" opacity="0.35" />
        <path
          d="M280 132 L283 141 L292 144 L283 147 L280 156 L277 147 L268 144 L277 141 Z"
          fill="#FAF7F2"
          opacity="0.32"
        />

        <ellipse
          cx="170"
          cy="394"
          rx="100"
          ry="14"
          fill="#050403"
          opacity="0.26"
        />

        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <g transform="rotate(9 240 90)">
            <rect
              x="226"
              y="26"
              width="22"
              height="148"
              rx="11"
              fill="#DEA16A"
            />
            <rect
              x="231"
              y="33"
              width="5"
              height="133"
              rx="2.5"
              fill="#F8D8B2"
              opacity="0.38"
            />
          </g>

          <motion.g
            animate={{ scale: size.id === "large" ? 1.045 : 1 }}
            transition={{ type: "spring", stiffness: 210, damping: 25 }}
            style={{ transformOrigin: "170px 384px" }}
          >
            <motion.g
              clipPath={`url(#cup-clip-${uid})`}
              animate={{ opacity: 1 }}
            >
              <rect
                x="68"
                y="150"
                width="204"
                height="240"
                fill={`url(#cup-glass-${uid})`}
              />
              <motion.rect
                x="60"
                y="158"
                width="220"
                height="232"
                initial={false}
                animate={{ fill: base.color }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
              <rect
                x="60"
                y="158"
                width="220"
                height="232"
                fill={`url(#cup-depth-${uid})`}
              />

              <motion.rect
                x="60"
                y="158"
                width="220"
                height="232"
                initial={false}
                animate={{ fill: milk.creamColor, opacity: 0.15 }}
                transition={{ duration: 0.45 }}
              />

              {hasExtraShot ? (
                <motion.rect
                  x="60"
                  y="306"
                  width="220"
                  height="84"
                  fill="#1F100B"
                  initial={false}
                  animate={{ opacity: 0.56 }}
                  transition={{ duration: 0.35 }}
                />
              ) : null}

              {sugarDots.map((dot, index) => (
                <motion.circle
                  key={`sugar-${index}`}
                  cx={dot.x}
                  cy={dot.y}
                  r={dot.r}
                  fill="#FFF8EC"
                  initial={false}
                  animate={{
                    opacity: index < sugarDotCount ? 0.5 : 0,
                    scale: index < sugarDotCount ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  style={{
                    transformOrigin: `${dot.x}px ${dot.y}px`,
                  }}
                />
              ))}

              {icePositions.map((position, index) => (
                <motion.g
                  key={`ice-${index}`}
                  initial={false}
                  animate={{
                    opacity: index < ice.cubes ? 0.85 : 0,
                    scale: index < ice.cubes ? 1 : 0.3,
                    rotate: index < ice.cubes ? position.rotate : position.rotate - 25,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    delay: index * 0.025,
                  }}
                  style={{
                    transformOrigin: `${position.x}px ${position.y}px`,
                  }}
                >
                  <g transform={`translate(${position.x} ${position.y})`}>
                    <rect
                      x="-17"
                      y="-17"
                      width="34"
                      height="34"
                      rx="8"
                      fill="#EFFAFC"
                      fillOpacity="0.58"
                      stroke="#FFFFFF"
                      strokeOpacity="0.72"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M-8 -7 L7 -7 M-10 2 L4 2 M-8 11 L3 11"
                      stroke="#FFFFFF"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </g>
                </motion.g>
              ))}

              <motion.g
                initial={false}
                animate={{
                  opacity: hasCheeseFoam ? 1 : 0,
                  y: hasCheeseFoam ? 0 : -10,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <path
                  d="M82 158 C104 151 124 162 147 156 C170 150 188 160 210 154 C228 149 244 154 258 158 L258 188 C238 181 220 191 198 186 C176 181 157 191 137 186 C118 181 99 190 82 185 Z"
                  fill="#F8E8CE"
                />
                <path
                  d="M84 166 C110 160 133 169 156 164 C180 159 196 168 218 162 C235 158 247 161 256 165"
                  fill="none"
                  stroke="#FFF8EC"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <circle cx="120" cy="174" r="4" fill="#FFF8EC" opacity="0.6" />
                <circle cx="196" cy="169" r="3" fill="#FFF8EC" opacity="0.55" />
                <circle cx="224" cy="178" r="4.5" fill="#FFF8EC" opacity="0.45" />
              </motion.g>

              <motion.g
                initial={false}
                animate={{
                  opacity: hasCaramel ? 1 : 0,
                  scale: hasCaramel ? 1 : 0.92,
                }}
                transition={{ duration: 0.35 }}
                style={{ transformOrigin: "170px 180px" }}
                fill="none"
                stroke="#C26D3A"
                strokeWidth="7"
                strokeLinecap="round"
              >
                <motion.path
                  d="M101 176 C119 196 130 171 149 191 C167 210 179 184 197 203 C214 221 226 190 242 202"
                  initial={false}
                  animate={{
                    pathLength: hasCaramel ? 1 : 0,
                    opacity: hasCaramel ? 1 : 0,
                  }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
                <motion.path
                  d="M111 187 C124 207 139 182 155 202 C171 222 189 197 205 215"
                  initial={false}
                  animate={{
                    pathLength: hasCaramel ? 1 : 0,
                    opacity: hasCaramel ? 0.72 : 0,
                  }}
                  transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
                  strokeWidth="4"
                />
              </motion.g>

              <motion.g
                initial={false}
                animate={{ opacity: hasBoba ? 1 : 0 }}
                transition={{ duration: 0.25 }}
              >
                {bobaPositions.map((boba, index) => (
                  <motion.g
                    key={`boba-${index}`}
                    initial={false}
                    animate={{
                      opacity: hasBoba ? 1 : 0,
                      scale: hasBoba ? 1 : 0.4,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 22,
                      delay: index * 0.025,
                    }}
                    style={{
                      transformOrigin: `${boba.x}px ${boba.y}px`,
                    }}
                  >
                    <circle
                      cx={boba.x}
                      cy={boba.y}
                      r={boba.r}
                      fill="#2C160D"
                    />
                    <circle
                      cx={boba.x - 2}
                      cy={boba.y - 2.5}
                      r={boba.r * 0.28}
                      fill="#B77D52"
                      opacity="0.7"
                    />
                  </motion.g>
                ))}
              </motion.g>

              <g transform="translate(101 246)">
                <rect
                  width="138"
                  height="42"
                  rx="10"
                  fill="#FAF7F2"
                  opacity="0.92"
                />
                <text
                  x="69"
                  y="18"
                  textAnchor="middle"
                  fill="#1C1917"
                  fontFamily="Georgia, serif"
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="1.3"
                >
                  KOPI LEKOH
                </text>
                <line
                  x1="37"
                  y1="24"
                  x2="101"
                  y2="24"
                  stroke="#C26D3A"
                  strokeWidth="1"
                />
                <text
                  x="69"
                  y="34"
                  textAnchor="middle"
                  fill="#6F4A36"
                  fontFamily="Arial, sans-serif"
                  fontSize="5.5"
                  fontWeight="700"
                  letterSpacing="1.25"
                >
                  {size.shortName.toUpperCase()} · {sugar.name} SUGAR
                </text>
              </g>
            </motion.g>

            <path
              d="M87 132 C87 121 96 114 109 114 H231 C244 114 253 121 253 132 L234 354 C231 369 198 384 170 384 C142 384 109 369 106 354 Z"
              fill={`url(#cup-glass-${uid})`}
              stroke="#FFF8EC"
              strokeOpacity="0.42"
              strokeWidth="2"
            />
            <ellipse
              cx="170"
              cy="114"
              rx="83"
              ry="11"
              fill="#FAF7F2"
              fillOpacity="0.12"
              stroke="#FFF8EC"
              strokeOpacity="0.42"
              strokeWidth="1.6"
            />
            <path
              d="M116 281 C111 323 123 349 144 364"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.3"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M232 145 C240 218 235 291 220 342"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.13"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}
