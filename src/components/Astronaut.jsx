

import pangolin from "/photos/pangolin.png";
import "../css/Astronaut.scss";

const Astronaut = function () {
  return (
    <svg
      className="pangolin-scene"
      viewBox="0 0 460 430"
      role="img"
      aria-label="A curled pangolin slowly rotating beside an orbiting Saturn"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="atmosphere">
          <stop offset="0%" stopColor="#8A5A32" stopOpacity=".26" />
          <stop offset="60%" stopColor="#3A2418" stopOpacity=".12" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="tealGlow">
          <stop offset="0%" stopColor="#7FF5E4" stopOpacity=".75" />
          <stop offset="35%" stopColor="#21C7B4" stopOpacity=".35" />
          <stop offset="100%" stopColor="#21C7B4" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ringMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4A3022" />
          <stop offset="28%" stopColor="#D9B183" />
          <stop offset="52%" stopColor="#7A5238" />
          <stop offset="76%" stopColor="#B98A5C" />
          <stop offset="100%" stopColor="#3A2418" />
        </linearGradient>

        <radialGradient id="planetShade" cx="32%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#FFE6C4" stopOpacity=".45" />
          <stop offset="38%" stopColor="#8A5A32" stopOpacity="0" />
          <stop offset="72%" stopColor="#120A06" stopOpacity=".65" />
          <stop offset="100%" stopColor="#050302" stopOpacity=".95" />
        </radialGradient>

        <filter id="gasBands" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".018 .11" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <clipPath id="planetClip">
          <circle r="31" />
        </clipPath>
      </defs>

      <ellipse className="atmosphere" cx="190" cy="225" rx="210" ry="200" fill="url(#atmosphere)" />

      <g className="stars" fill="#D9B183">
        <circle cx="42" cy="74" r="1.2" />
        <circle cx="268" cy="34" r="1" />
        <circle cx="432" cy="232" r="1.4" />
        <circle cx="396" cy="360" r="1" />
        <circle cx="30" cy="356" r="1.3" />
        <circle cx="352" cy="168" r=".9" />
      </g>

      <ellipse className="ground-shadow" cx="190" cy="412" rx="105" ry="8" fill="#000000" opacity=".55" />

      <g className="pangolin-float">
        <g className="pangolin-spin">
          <image href={pangolin} x="-4.1" y="38" width="384.7" height="384.7" />
          <circle className="scale-glow" cx="103" cy="156" r="38" fill="url(#tealGlow)" />
        </g>
      </g>

      <g transform="translate(388 88)">
        <g className="saturn">
          <g transform="rotate(-18)">
            <g fill="none">
              <path d="M-62 0 A62 18 0 0 1 62 0" stroke="url(#ringMetal)" strokeWidth="7" opacity=".7" />
              <path d="M-50 0 A50 13.5 0 0 1 50 0" stroke="url(#ringMetal)" strokeWidth="4" opacity=".55" />
            </g>

            <g clipPath="url(#planetClip)">
              <g filter="url(#gasBands)">
                <rect x="-45" y="-45" width="90" height="90" fill="#8A5A32" />
                <rect x="-45" y="-27" width="90" height="7" fill="#D9B183" />
                <rect x="-45" y="-15" width="90" height="5" fill="#4A3022" />
                <rect x="-45" y="-6" width="90" height="11" fill="#B98A5C" />
                <rect x="-45" y="11" width="90" height="4" fill="#E8CBA3" />
                <rect x="-45" y="19" width="90" height="9" fill="#5C3B27" />
              </g>
              <path d="M-34 5 Q0 25 34 5" fill="none" stroke="#050302" strokeWidth="5" opacity=".5" />
              <circle r="31" fill="url(#planetShade)" />
            </g>

            <g fill="none">
              <path d="M-62 0 A62 18 0 0 0 62 0" stroke="url(#ringMetal)" strokeWidth="7" />
              <path d="M-50 0 A50 13.5 0 0 0 50 0" stroke="url(#ringMetal)" strokeWidth="4" opacity=".85" />
              <path className="ring-dust" d="M-62 0 A62 18 0 0 0 62 0" stroke="#FFE6C4" strokeWidth="1.4" strokeLinecap="round" />
              <path className="ring-signal" d="M-56 0 A56 15.8 0 0 0 56 0" stroke="#4FE3D0" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

export default Astronaut;