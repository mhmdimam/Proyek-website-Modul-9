"use client";

import { motion } from "framer-motion";
import { Bean, Sparkles, Star } from "lucide-react";

export function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-caramel/20 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="relative"
      >
        <svg
          viewBox="0 0 600 620"
          role="img"
          aria-label="Ilustrasi segelas kopi dingin Kopi Lekoh dengan es dan daun matcha"
          className="relative h-auto w-full drop-shadow-[0_36px_45px_rgba(28,25,23,0.18)]"
        >
          <defs>
            <linearGradient
              id="hero-liquid"
              x1="0"
              y1="0"
              x2="0.8"
              y2="1"
            >
              <stop offset="0%" stopColor="#C68A54" />
              <stop offset="38%" stopColor="#8B4B29" />
              <stop offset="100%" stopColor="#4A2415" />
            </linearGradient>
            <linearGradient id="hero-cream" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6E8" />
              <stop offset="100%" stopColor="#EAD4B5" />
            </linearGradient>
            <linearGradient id="hero-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="54%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient id="hero-straw" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A9562D" />
              <stop offset="55%" stopColor="#D88751" />
              <stop offset="100%" stopColor="#9F4B27" />
            </linearGradient>
            <clipPath id="hero-cup-clip">
              <path d="M190 238 C190 227 201 220 214 220 H386 C399 220 410 227 410 238 L382 520 C379 541 344 559 300 559 C256 559 221 541 218 520 Z" />
            </clipPath>
            <symbol id="coffee-bean" viewBox="0 0 40 50">
              <ellipse
                cx="20"
                cy="25"
                rx="13"
                ry="19"
                fill="#5B3321"
              />
              <path
                d="M20 7 C15 16 25 31 20 43"
                fill="none"
                stroke="#C89C73"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </symbol>
            <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="9"
                floodColor="#1C1917"
                floodOpacity="0.14"
              />
            </filter>
          </defs>

          <path
            d="M76 576 C24 458 41 269 143 164 C254 50 463 51 539 202 C610 344 580 502 449 578 C348 637 137 660 76 576 Z"
            fill="#EFE3D2"
          />
          <path
            d="M122 543 C83 451 99 314 173 234 C250 151 398 130 486 205 C566 274 559 426 483 517 C411 603 267 625 184 602 C152 593 133 573 122 543 Z"
            fill="#E7D6C2"
            opacity="0.66"
          />

          <circle cx="463" cy="171" r="69" fill="#4D7C5B" opacity="0.92" />
          <circle
            cx="463"
            cy="171"
            r="88"
            fill="none"
            stroke="#4D7C5B"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            strokeDasharray="5 8"
          />
          <circle cx="138" cy="207" r="12" fill="#C26D3A" opacity="0.85" />
          <circle cx="497" cy="455" r="9" fill="#C26D3A" opacity="0.6" />

          <g opacity="0.34" fill="#1C1917">
            {Array.from({ length: 22 }).map((_, row) =>
              Array.from({ length: 12 }).map((__, column) => (
                <circle
                  key={`${row}-${column}`}
                  cx={58 + column * 45}
                  cy={54 + row * 25}
                  r="1.5"
                />
              )),
            )}
          </g>

          <g
            transform="translate(92 361) rotate(-24)"
            opacity="0.95"
            filter="url(#soft-shadow)"
          >
            <path
              d="M0 65 C-8 25 22 -15 75 -27 C128 -39 163 -8 154 38 C145 85 91 111 44 104 C19 100 5 88 0 65 Z"
              fill="#5F8566"
            />
            <path
              d="M26 72 C58 26 101 9 139 17"
              fill="none"
              stroke="#D8E4CF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>

          <g
            transform="translate(482 359) rotate(18)"
            opacity="0.9"
            filter="url(#soft-shadow)"
          >
            <path
              d="M0 67 C-3 28 28 -11 78 -28 C123 -43 156 -16 151 28 C146 77 94 101 49 99 C21 98 4 88 0 67 Z"
              fill="#6E936C"
            />
            <path
              d="M33 74 C63 33 102 14 137 19"
              fill="none"
              stroke="#D8E4CF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>

          <ellipse
            cx="304"
            cy="552"
            rx="145"
            ry="29"
            fill="#1C1917"
            opacity="0.16"
          />

          <g
            transform="rotate(12 366 207)"
            filter="url(#soft-shadow)"
          >
            <rect
              x="349"
              y="60"
              width="30"
              height="231"
              rx="15"
              fill="url(#hero-straw)"
            />
            <rect
              x="354"
              y="65"
              width="7"
              height="214"
              rx="3.5"
              fill="#F3C79F"
              opacity="0.3"
            />
          </g>

          <g clipPath="url(#hero-cup-clip)">
            <rect x="170" y="220" width="260" height="360" fill="#FAF7F2" opacity="0.3" />
            <rect
              x="185"
              y="287"
              width="235"
              height="290"
              fill="url(#hero-liquid)"
            />
            <path
              d="M183 292 C225 273 267 305 309 290 C348 277 382 281 417 295 L417 338 C382 321 347 324 307 337 C264 351 226 326 183 337 Z"
              fill="url(#hero-cream)"
            />
            <path
              d="M182 291 C223 274 264 303 307 290 C348 277 384 281 418 294 C381 307 346 310 307 322 C263 335 225 313 182 322 Z"
              fill="#F7E8D1"
            />

            <g opacity="0.44">
              <g transform="translate(245 350) rotate(-16)">
                <rect width="51" height="49" rx="11" fill="#F8FCFD" />
                <rect
                  x="7"
                  y="7"
                  width="37"
                  height="35"
                  rx="7"
                  fill="none"
                  stroke="#C9DFE7"
                  strokeWidth="2"
                />
              </g>
              <g transform="translate(326 393) rotate(13)">
                <rect width="47" height="45" rx="10" fill="#F8FCFD" />
                <rect
                  x="6"
                  y="6"
                  width="35"
                  height="33"
                  rx="6"
                  fill="none"
                  stroke="#C9DFE7"
                  strokeWidth="2"
                />
              </g>
              <g transform="translate(225 452) rotate(21)">
                <rect width="44" height="43" rx="10" fill="#F8FCFD" />
              </g>
              <g transform="translate(333 481) rotate(-11)">
                <rect width="42" height="41" rx="9" fill="#F8FCFD" />
              </g>
            </g>

            <g transform="translate(214 391) rotate(-2)">
              <rect
                width="172"
                height="83"
                rx="16"
                fill="#FAF7F2"
                opacity="0.95"
              />
              <text
                x="86"
                y="32"
                textAnchor="middle"
                fill="#1C1917"
                fontFamily="Georgia, serif"
                fontSize="17"
                fontWeight="700"
                letterSpacing="2.2"
              >
                KOPI LEKOH
              </text>
              <line
                x1="48"
                y1="45"
                x2="124"
                y2="45"
                stroke="#C26D3A"
                strokeWidth="1.6"
              />
              <text
                x="86"
                y="65"
                textAnchor="middle"
                fill="#6F4A36"
                fontFamily="Arial, sans-serif"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                SIGNATURE · 01
              </text>
            </g>

            <g fill="#2A1510" opacity="0.8">
              <circle cx="249" cy="520" r="8" />
              <circle cx="275" cy="533" r="7" />
              <circle cx="305" cy="523" r="8.5" />
              <circle cx="331" cy="535" r="7" />
              <circle cx="357" cy="519" r="8" />
            </g>
          </g>

          <path
            d="M190 238 C190 227 201 220 214 220 H386 C399 220 410 227 410 238 L382 520 C379 541 344 559 300 559 C256 559 221 541 218 520 Z"
            fill="url(#hero-glass)"
            stroke="#FFFFFF"
            strokeOpacity="0.56"
            strokeWidth="2.4"
          />
          <ellipse
            cx="300"
            cy="220"
            rx="110"
            ry="16"
            fill="#FAF7F2"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <ellipse
            cx="300"
            cy="220"
            rx="94"
            ry="10"
            fill="#7B4124"
            opacity="0.45"
          />
          <path
            d="M229 253 C220 337 225 441 249 508"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M375 263 C382 342 373 441 352 506"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <g
            transform="translate(111 493) rotate(-18)"
            filter="url(#soft-shadow)"
          >
            <use href="#coffee-bean" width="40" height="50" />
          </g>
          <g
            transform="translate(457 494) rotate(26)"
            filter="url(#soft-shadow)"
          >
            <use href="#coffee-bean" width="40" height="50" />
          </g>
          <g
            transform="translate(139 104) rotate(44)"
            opacity="0.9"
            filter="url(#soft-shadow)"
          >
            <use href="#coffee-bean" width="35" height="44" />
          </g>

          <g fill="#FAF7F2">
            <path d="M108 288 L112 299 L124 303 L112 307 L108 318 L104 307 L92 303 L104 299 Z" opacity="0.75" />
            <path d="M420 89 L423 97 L431 100 L423 103 L420 111 L417 103 L409 100 L417 97 Z" opacity="0.7" />
            <path d="M176 166 L179 174 L187 177 L179 180 L176 188 L173 180 L165 177 L173 174 Z" opacity="0.55" />
          </g>
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="absolute -left-1 top-12 flex items-center gap-3 rounded-2xl border border-white/60 bg-paper/95 px-4 py-3 shadow-card backdrop-blur sm:-left-4"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#FFF3E5] text-caramel">
          <Star className="h-5 w-5 fill-caramel" />
        </span>
        <span>
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-semibold leading-none">
              4.9
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              / 5
            </span>
          </span>
          <span className="mt-1 block text-[11px] font-medium text-muted">
            380+ ulasan pelanggan
          </span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ delay: 0.72, duration: 0.5 }}
        className="absolute -bottom-2 right-1 flex items-center gap-3 rounded-2xl bg-espresso px-4 py-3 text-cream shadow-2xl sm:-right-3"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-matcha text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <span>
          <span className="flex items-center gap-1.5 text-xs font-bold">
            Dibuat segar
            <span className="h-1.5 w-1.5 rounded-full bg-[#8BC69B] pulse-dot" />
          </span>
          <span className="mt-0.5 block text-[10px] text-cream/60">
            setelah kamu pesan
          </span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.85, type: "spring", stiffness: 260, damping: 20 }}
        className="absolute right-5 top-8 grid h-16 w-16 rotate-6 place-items-center rounded-full border border-espresso/10 bg-[#F1E4D2] text-espresso shadow-card sm:right-8"
      >
        <span className="flex flex-col items-center">
          <Bean className="h-4 w-4 -rotate-12 text-caramel" />
          <span className="mt-1 text-center text-[8px] font-extrabold uppercase leading-[1.15] tracking-wider">
            Local
            <br />
            roast
          </span>
        </span>
      </motion.div>
    </div>
  );
}
