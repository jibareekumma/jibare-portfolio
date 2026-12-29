

import "../css/Astronaut.scss";

/*
 * Kept the Astronaut component name and default export so existing imports
 * do not need to change. The artwork itself is now the animated wolf scene.
 */
const Astronaut = function () {
  return (
    <svg
      className="wolf-scene"
      viewBox="0 0 460 430"
      role="img"
      aria-label="A silver geometric wolf standing on a floating platform beside a rotating energy core in a quiet digital cosmos"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="wolfAtmosphere" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#68738C" stopOpacity=".30" />
          <stop offset="62%" stopColor="#343B4A" stopOpacity=".12" />
          <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="wolfSilver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E6E8F0" />
          <stop offset="100%" stopColor="#8992A8" />
        </linearGradient>

        <linearGradient id="wolfShadow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A8AEC2" />
          <stop offset="100%" stopColor="#343B4A" />
        </linearGradient>

        <linearGradient id="wolfCore" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#A8AEC2" />
          <stop offset="100%" stopColor="#68738C" />
        </linearGradient>

        <radialGradient id="wolfCoreGlow">
          <stop offset="0%" stopColor="#E6E8F0" stopOpacity=".55" />
          <stop offset="48%" stopColor="#68738C" stopOpacity=".22" />
          <stop offset="100%" stopColor="#68738C" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="wolfPlatform" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A8AEC2" />
          <stop offset="100%" stopColor="#343B4A" />
        </linearGradient>

        <path
          id="wolfSpark"
          d="M0 -10 C1.2 -3.5 3.5 -1.2 10 0 C3.5 1.2 1.2 3.5 0 10 C-1.2 3.5 -3.5 1.2 -10 0 C-3.5 -1.2 -1.2 -3.5 0 -10Z"
        />
      </defs>

      {/* Soft atmosphere and distant details */}
      <ellipse className="wolf-atmosphere" cx="228" cy="210" rx="220" ry="190" fill="url(#wolfAtmosphere)" />

      <g className="wolf-stars" fill="#E6E8F0">
        <use href="#wolfSpark" transform="translate(72 92) scale(.42)" />
        <use href="#wolfSpark" transform="translate(278 45) scale(.48)" />
        <use href="#wolfSpark" transform="translate(420 250) scale(.35)" />
        <use href="#wolfSpark" transform="translate(115 270) scale(.30)" />
        <use href="#wolfSpark" transform="translate(330 365) scale(.36)" />
      </g>

      <g className="wolf-streaks" stroke="#68738C" strokeLinecap="round" fill="none">
        <path d="M35 145h34" />
        <path d="M392 300h38" />
        <path d="M80 355h26" />
        <path d="M286 78h24" />
      </g>

      {/* Floating energy core: the visual replacement for Saturn */}
      <g className="energy-core" transform="translate(365 112)">
        <circle className="energy-halo" r="76" fill="url(#wolfCoreGlow)" />
        <g className="energy-orbit energy-orbit-back">
          <ellipse rx="57" ry="17" fill="none" stroke="#68738C" strokeWidth="5" opacity=".72" />
          <ellipse rx="57" ry="17" fill="none" stroke="#E6E8F0" strokeWidth="1.4" strokeDasharray="5 13" opacity=".8" />
        </g>
        <g className="energy-orbit energy-orbit-front">
          <ellipse rx="57" ry="17" fill="none" stroke="url(#wolfCore)" strokeWidth="3.2" />
        </g>
        <path
          className="energy-crystal"
          d="M0 -34 L24 -12 L19 18 L0 34 L-23 13 L-18 -17Z"
          fill="url(#wolfCore)"
          stroke="#E6E8F0"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M0 -34 L0 34 L19 18 L24 -12Z" fill="#68738C" opacity=".38" />
        <path d="M-18 -17 L0 -4 L24 -12" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity=".65" />
        <circle className="energy-point" cx="0" cy="-3" r="4" fill="#FFFFFF" />
      </g>

      {/* Floating platform and its soft propulsion glow */}
      <g className="wolf-platform-group">
        <ellipse className="platform-glow" cx="220" cy="346" rx="112" ry="18" fill="url(#wolfAtmosphere)" />
        <ellipse className="platform-thrust" cx="220" cy="342" rx="58" ry="5" fill="#A8AEC2" opacity=".45" />
        <path
          d="M105 315 Q111 302 139 302 H305 Q333 302 340 315 Q333 328 305 329 H139 Q111 329 105 315Z"
          fill="url(#wolfPlatform)"
          stroke="#343B4A"
          strokeWidth="2.5"
        />
        <path d="M132 310 H310" stroke="#E6E8F0" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
        <path d="M151 320 H291" stroke="#343B4A" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <circle cx="321" cy="315" r="3" fill="#E6E8F0" />
        <circle className="platform-led" cx="119" cy="315" r="2.5" fill="#E6E8F0" />
      </g>

      {/* Wolf: deliberately graphic and emblem-like, not a realistic animal */}
      <g className="wolf-character">
        {/* Tail sits behind the body */}
        <g className="wolf-tail">
          <path
            d="M170 221 C139 207 124 188 101 181 C111 204 124 224 151 235 C135 235 124 244 119 255 C151 251 174 243 190 231Z"
            fill="url(#wolfShadow)"
            stroke="#343B4A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M111 188 Q133 207 157 222" fill="none" stroke="#E6E8F0" strokeWidth="2" opacity=".6" />
        </g>

        {/* Body */}
        <path
          className="wolf-body"
          d="M164 213 C178 190 211 181 246 190 C273 197 292 218 298 249 L286 286 H173 L151 258 C149 239 153 224 164 213Z"
          fill="url(#wolfSilver)"
          stroke="#343B4A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M178 215 C203 199 239 198 267 215 C247 215 225 225 211 245 L165 252Z" fill="#FFFFFF" opacity=".55" />
        <path d="M238 222 Q269 231 282 261 L266 282 H222 Q242 259 238 222Z" fill="#68738C" opacity=".28" />

        {/* Rear legs */}
        <g className="wolf-leg wolf-leg-back">
          <path d="M177 258 L171 298 Q171 306 181 307 H201 L205 299 L194 292 L199 260Z" fill="url(#wolfShadow)" stroke="#343B4A" strokeWidth="3" strokeLinejoin="round" />
        </g>
        <g className="wolf-leg wolf-leg-front">
          <path d="M263 253 L275 295 Q278 304 289 304 H306 Q313 302 307 294 L293 287 L287 250Z" fill="url(#wolfSilver)" stroke="#343B4A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M282 292 L303 297" stroke="#FFFFFF" strokeWidth="2" opacity=".65" />
        </g>

        {/* Neck and chest */}
        <path
          d="M235 183 C255 172 281 174 298 191 L315 229 L289 269 L255 246 L226 219Z"
          fill="url(#wolfShadow)"
          stroke="#343B4A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M258 194 L287 202 L302 230 L282 249 L261 230Z" fill="#E6E8F0" opacity=".9" />

        {/* Head is its own group so it can make a subtle observing movement */}
        <g className="wolf-head">
          {/* Rear ear */}
          <path d="M264 119 L254 65 L300 104 L306 143Z" fill="url(#wolfShadow)" stroke="#343B4A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M269 111 L265 80 L290 105Z" fill="#343B4A" />

          {/* Main ear */}
          <path d="M303 132 L325 54 L350 125 L342 158Z" fill="url(#wolfSilver)" stroke="#343B4A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M321 116 L329 76 L341 123Z" fill="#68738C" opacity=".8" />

          {/* Head and cheek silhouette */}
          <path
            d="M267 137 C281 111 315 105 342 122 C361 134 369 151 369 169 L402 184 L380 198 L362 198 C352 220 329 231 303 220 L279 201 C264 184 257 157 267 137Z"
            fill="url(#wolfSilver)"
            stroke="#343B4A"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Brow / mask markings */}
          <path d="M277 146 C295 126 319 123 340 135 L324 151 L296 157Z" fill="#68738C" opacity=".75" />
          <path d="M286 163 Q305 148 326 157 L311 168 L292 172Z" fill="#0D0F14" />
          <path className="wolf-eye-glow" d="M290 160 L313 155 L302 166Z" fill="#E6E8F0" />
          <circle cx="302" cy="161" r="2.2" fill="#FFFFFF" />

          {/* Muzzle */}
          <path d="M326 174 L402 184 L379 202 L343 204 L319 190Z" fill="#E6E8F0" stroke="#343B4A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M385 182 L403 184 L390 194 L378 191Z" fill="#151821" />
          <path d="M346 202 Q364 211 381 199" fill="none" stroke="#68738C" strokeWidth="2" strokeLinecap="round" />
          <path d="M333 188 L365 190" stroke="#FFFFFF" strokeWidth="1.5" opacity=".65" />

          {/* Angular cheek fur */}
          <path d="M276 181 L258 193 L280 198 L291 214 L309 220 L298 196Z" fill="#A8AEC2" stroke="#343B4A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M278 190 L291 201 L301 204" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity=".7" />
        </g>
      </g>

      {/* Slow drifting particles */}
      <g className="wolf-particles">
        <circle cx="90" cy="292" r="2" />
        <circle cx="104" cy="280" r="1.5" />
        <circle cx="344" cy="272" r="1.8" />
        <circle cx="385" cy="325" r="1.5" />
      </g>
    </svg>
  );
};

export default Astronaut;
