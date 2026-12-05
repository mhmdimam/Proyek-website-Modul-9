import type { MenuItem } from "@/types";

interface ProductArtProps {
  item: MenuItem;
}

export function ProductArt({ item }: ProductArtProps) {
  const isPastry = item.category === "pastry";

  return (
    <div
      className="relative h-[208px] w-full overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${item.art.background} 0%, color-mix(in srgb, ${item.art.background} 74%, white) 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-14 h-44 w-44 rounded-full"
        style={{ backgroundColor: item.art.glow, opacity: 0.14 }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full"
        style={{ backgroundColor: item.art.liquid, opacity: 0.08 }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_center,rgba(28,25,23,0.11)_0.7px,transparent_0.7px)] [background-size:16px_16px]"
      />
      <div
        aria-hidden="true"
        className="absolute left-6 top-7 h-14 w-14 rounded-full border border-espresso/10"
      />
      <div
        aria-hidden="true"
        className="absolute left-[34px] top-[41px] h-2 w-2 rounded-full"
        style={{ backgroundColor: item.art.glow }}
      />

      <svg
        viewBox="0 0 320 240"
        role="img"
        aria-label={`Ilustrasi ${item.name}`}
        className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]"
      >
        <ellipse
          cx="161"
          cy="207"
          rx="82"
          ry="11"
          fill="#1C1917"
          opacity="0.13"
        />

        {!isPastry ? (
          <>
            <g transform="rotate(10 214 88)">
              <rect
                x="204"
                y="34"
                width="15"
                height="92"
                rx="7.5"
                fill={item.art.glow}
                opacity="0.9"
              />
              <rect
                x="208"
                y="39"
                width="4"
                height="82"
                rx="2"
                fill="#FFF4E4"
                opacity="0.35"
              />
            </g>
            <path
              d="M103 91 C103 84 109 80 117 80 H207 C215 80 221 84 221 91 L208 191 C206 201 185 211 162 211 C139 211 118 201 116 191 Z"
              fill="#FFFFFF"
              fillOpacity="0.28"
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="1.6"
            />
            <path
              d="M110 104 H214 L202 190 C200 199 181 207 162 207 C143 207 124 199 122 190 Z"
              fill={item.art.liquid}
            />
            <path
              d="M108 101 C129 95 147 105 164 99 C182 93 198 98 215 103 L215 119 C197 114 181 119 163 124 C145 129 127 120 108 124 Z"
              fill="#F7E7D0"
              opacity="0.95"
            />
            <g fill="#F4FBFD" opacity="0.54">
              <g transform="translate(133 136) rotate(-12)">
                <rect width="24" height="24" rx="6" />
              </g>
              <g transform="translate(173 151) rotate(15)">
                <rect width="21" height="21" rx="5.5" />
              </g>
              <g transform="translate(146 171) rotate(8)">
                <rect width="18" height="18" rx="5" />
              </g>
            </g>
            <rect
              x="127"
              y="161"
              width="70"
              height="28"
              rx="7"
              fill="#FAF7F2"
              opacity="0.9"
            />
            <text
              x="162"
              y="175"
              textAnchor="middle"
              fill="#1C1917"
              fontFamily="Georgia, serif"
              fontSize="7.5"
              fontWeight="700"
              letterSpacing="1.2"
            >
              KOPI LEKOH
            </text>
            <text
              x="162"
              y="184"
              textAnchor="middle"
              fill="#6F4A36"
              fontFamily="Arial, sans-serif"
              fontSize="4"
              fontWeight="700"
              letterSpacing="1.1"
            >
              SMALL BATCH  GARUT
            </text>
            <path
              d="M125 122 C120 153 124 176 134 193"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.34"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <g opacity="0.55">
              <circle cx="162" cy="200" r="4" fill="#2C160D" />
              <circle cx="177" cy="202" r="3.5" fill="#2C160D" />
              <circle cx="149" cy="202" r="3" fill="#2C160D" />
            </g>
          </>
        ) : (
          <>
            <ellipse
              cx="160"
              cy="190"
              rx="99"
              ry="20"
              fill="#FFF9EF"
              opacity="0.62"
            />
            <ellipse
              cx="160"
              cy="188"
              rx="80"
              ry="14"
              fill="#D4AC75"
              opacity="0.2"
            />
            <g>
              <path
                d="M80 132 C73 103 91 83 116 85 C124 65 147 59 161 72 C176 57 202 60 209 81 C238 78 254 103 244 130 C234 157 201 171 163 167 C121 173 90 159 80 132 Z"
                fill={item.art.liquid}
              />
              <path
                d="M89 128 C84 108 98 92 117 94"
                fill="none"
                stroke="#F1C786"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M236 127 C241 106 227 91 208 94"
                fill="none"
                stroke="#F1C786"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M112 95 C118 112 113 143 99 156"
                fill="none"
                stroke="#8B4C26"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M138 82 C139 108 133 142 126 158"
                fill="none"
                stroke="#8B4C26"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M164 73 C168 104 166 138 163 164"
                fill="none"
                stroke="#8B4C26"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M190 80 C189 108 195 143 202 159"
                fill="none"
                stroke="#8B4C26"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M215 94 C207 112 214 141 227 155"
                fill="none"
                stroke="#8B4C26"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M93 134 C112 154 139 166 162 162 C188 169 219 154 235 132"
                fill="none"
                stroke="#E0A55B"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.6"
              />
              <circle cx="140" cy="110" r="2" fill="#F4D39C" opacity="0.6" />
              <circle cx="181" cy="120" r="1.5" fill="#F4D39C" opacity="0.65" />
              <circle cx="203" cy="104" r="1.8" fill="#F4D39C" opacity="0.55" />
            </g>
            <g fill="#A86A32" opacity="0.45">
              <circle cx="98" cy="191" r="2.2" />
              <circle cx="220" cy="188" r="1.8" />
              <circle cx="233" cy="195" r="1.2" />
              <circle cx="118" cy="198" r="1.3" />
            </g>
          </>
        )}
      </svg>

      {item.popular ? (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-espresso px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-cream shadow-sm">
          <span className="h-1 w-1 rounded-full bg-[#E7B582]" />
          Populer
        </span>
      ) : null}
      <span className="absolute right-4 top-4 rounded-full border border-espresso/10 bg-paper/75 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-mocha backdrop-blur">
        {item.category === "coffee"
          ? "Coffee"
          : item.category === "non-coffee" ? "Non-coffee"
            : "Pastry"}
      </span>
    </div>
  );
}
