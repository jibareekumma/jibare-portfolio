

import "../css/Astronaut.css"

const Astronaut = function(){

    return <svg className="astro" viewBox="0 0 460 430" role="img"
        aria-label="An astronaut sitting on a floating board, drifting through space toward a black hole"
    >
        <defs>
            <radialGradient id="astroGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#68738C" stopOpacity="0.38"/>
                <stop offset="100%" stopColor="#68738C" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="astroRing" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#68738C"/>
                <stop offset="50%" stopColor="#E6E8F0"/>
                <stop offset="100%" stopColor="#68738C"/>
            </linearGradient>
            <radialGradient id="astroShell" cx="34%" cy="26%" r="80%">
                <stop offset="0%" stopColor="#ffffff"/>
                <stop offset="55%" stopColor="#E6E8F0"/>
                <stop offset="100%" stopColor="#A8AEC2"/>
            </radialGradient>
            <linearGradient id="astroSuit" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff"/>
                <stop offset="100%" stopColor="#E6E8F0"/>
            </linearGradient>
            <linearGradient id="astroVisor" x1="0.2" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#050608"/>
                <stop offset="100%" stopColor="#151821"/>
            </linearGradient>
            <clipPath id="astroVisorClip">
                <ellipse cx="236" cy="153" rx="28" ry="24"/>
            </clipPath>
            <path id="astroSpark" d="M0 -14 C1.5 -5 5 -1.5 14 0 C5 1.5 1.5 5 0 14 C-1.5 5 -5 1.5 -14 0 C-5 -1.5 -1.5 -5 0 -14Z"/>
        </defs>

        <ellipse className="astro-glow" cx="230" cy="215" rx="215" ry="205" fill="url(#astroGlow)"/>

        <g transform="translate(60 70) scale(0.6)"><use href="#astroSpark" className="spark" fill="#A8AEC2" style={{ "--d": "0.6s" }}/></g>
        <g transform="translate(120 380) scale(0.45)"><use href="#astroSpark" className="spark" fill="#A8AEC2" style={{ "--d": "1.4s" }}/></g>
        <g transform="translate(290 36) scale(0.4)"><use href="#astroSpark" className="spark" fill="#ffffff" style={{ "--d": "2s" }}/></g>
        <g transform="translate(420 340) scale(0.5)"><use href="#astroSpark" className="spark" fill="#A8AEC2" style={{ "--d": "0.9s" }}/></g>
        <g transform="translate(36 240) scale(0.35)"><use href="#astroSpark" className="spark" fill="#ffffff" style={{ "--d": "1.8s" }}/></g>

        <g className="streaks">
            <line className="streak" x1="440" y1="60" x2="480" y2="60" style={{ "--d": "-0.5s", "--s": "6s" }}/>
            <line className="streak" x1="440" y1="230" x2="490" y2="230" style={{ "--d": "-3s", "--s": "7s" }}/>
            <line className="streak" x1="440" y1="270" x2="470" y2="270" style={{ "--d": "-1.5s", "--s": "6.5s" }}/>
            <line className="streak" x1="440" y1="360" x2="485" y2="360" style={{ "--d": "-4s", "--s": "7.5s" }}/>
            <line className="streak" x1="440" y1="400" x2="470" y2="400" style={{ "--d": "-2.2s", "--s": "6.8s" }}/>
            <line className="streak" x1="440" y1="22" x2="470" y2="22" style={{ "--d": "-5s", "--s": "8s" }}/>
        </g>

        <g transform="translate(368 112) scale(0.85)">
            <ellipse className="hole-halo" rx="120" ry="120" fill="url(#astroGlow)"/>
            <g transform="rotate(-16)">
                <path d="M-92 0 A92 24 0 0 1 92 0" fill="none" stroke="url(#astroRing)" strokeWidth="6" opacity="0.55"/>
                <path className="disk-flow" d="M-92 0 A92 24 0 0 1 92 0" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.7"/>
            </g>
            <circle r="40" fill="#050608" stroke="#68738C" strokeWidth="2"/>
            <circle className="photon" r="43" fill="none" stroke="#A8AEC2" strokeWidth="1.5"/>
            <g transform="rotate(-16)">
                <path d="M-92 0 A92 24 0 0 0 92 0" fill="none" stroke="url(#astroRing)" strokeWidth="9" strokeLinecap="round"/>
                <path className="disk-flow" d="M-92 0 A92 24 0 0 0 92 0" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity="0.85"/>
            </g>
        </g>

        <g className="astro-float">
            <g className="astro-board">

                <ellipse className="thrust" cx="235" cy="342" rx="86" ry="9" fill="url(#astroGlow)"/>
                <ellipse className="thrust-core" cx="235" cy="334" rx="54" ry="4" fill="#A8AEC2" opacity="0.5"/>
                <circle className="ember" cx="116" cy="318" r="2.5" fill="#E6E8F0" style={{ "--d": "0s" }}/>
                <circle className="ember" cx="116" cy="312" r="2" fill="#A8AEC2" style={{ "--d": "-0.8s" }}/>
                <circle className="ember" cx="116" cy="322" r="1.8" fill="#E6E8F0" style={{ "--d": "-1.6s" }}/>

                <path className="ink" d="M114 308 Q118 298 140 298 L322 298 Q348 298 354 309 Q348 320 322 321 L140 321 Q118 321 114 308Z" fill="#68738C"/>
                <path d="M136 303 L326 303" stroke="#A8AEC2" strokeWidth="2.5" strokeLinecap="round"/>
                <rect x="150" y="311" width="150" height="4" rx="2" fill="#343B4A" opacity="0.55"/>
                <circle className="led" cx="332" cy="309" r="3" fill="#E6E8F0"/>

                <g className="rider">

                    <rect className="ink" x="158" y="212" width="30" height="64" rx="12" fill="#68738C"/>
                    <rect x="164" y="222" width="18" height="6" rx="3" fill="#A8AEC2"/>

                    <path d="M198 222 Q168 250 168 288" stroke="#343B4A" strokeWidth="25" strokeLinecap="round" fill="none"/>
                    <path d="M198 222 Q168 250 168 288" stroke="#E6E8F0" strokeWidth="20" strokeLinecap="round" fill="none"/>
                    <circle className="ink" cx="168" cy="290" r="10" fill="#A8AEC2"/>

                    <g className="astro-torso">
                        <g transform="rotate(-5 205 290)">
                            <rect className="ink" x="178" y="198" width="58" height="98" rx="26" fill="url(#astroSuit)"/>
                            <rect x="212" y="232" width="20" height="26" rx="6" fill="#151821" stroke="#68738C" strokeWidth="2"/>
                            <circle className="led" cx="219" cy="240" r="2.5" fill="#A8AEC2"/>
                            <rect x="215" y="248" width="12" height="3" rx="1.5" fill="#68738C"/>
                            <rect x="180" y="278" width="54" height="9" rx="4.5" fill="#A8AEC2"/>
                            <ellipse className="ink" cx="212" cy="198" rx="30" ry="9" fill="#A8AEC2"/>
                        </g>
                    </g>

                    <path d="M208 284 L264 250" stroke="#343B4A" strokeWidth="30" strokeLinecap="round" fill="none"/>
                    <path d="M208 284 L264 250" stroke="#E6E8F0" strokeWidth="25" strokeLinecap="round" fill="none"/>
                    <path d="M264 250 L288 286" stroke="#343B4A" strokeWidth="28" strokeLinecap="round" fill="none"/>
                    <path d="M264 250 L288 286" stroke="url(#astroSuit)" strokeWidth="23" strokeLinecap="round" fill="none"/>
                    <rect className="ink" x="272" y="282" width="42" height="17" rx="8" fill="#A8AEC2"/>

                    <path d="M224 224 Q238 250 262 236" stroke="#343B4A" strokeWidth="25" strokeLinecap="round" fill="none"/>
                    <path d="M224 224 Q238 250 262 236" stroke="#E6E8F0" strokeWidth="20" strokeLinecap="round" fill="none"/>
                    <circle className="ink" cx="268" cy="232" r="10" fill="#A8AEC2"/>

                    <g className="astro-head">
                        <g transform="rotate(-8 212 196)">
                            <circle className="ink" cx="218" cy="150" r="43" fill="url(#astroShell)"/>
                            <rect x="236" y="106" width="18" height="5" rx="2.5" fill="#343B4A" transform="rotate(30 245 108)"/>
                            <circle cx="190" cy="120" r="3.5" fill="#343B4A"/>
                            <ellipse className="ink" cx="236" cy="153" rx="33" ry="29" fill="#E6E8F0"/>
                            <ellipse className="ink" cx="236" cy="153" rx="28" ry="24" fill="url(#astroVisor)"/>
                            <g clipPath="url(#astroVisorClip)">
                                <path className="visor-glint" d="M252 134 Q262 153 250 172" stroke="#A8AEC2" strokeWidth="4" fill="none" strokeLinecap="round"/>
                                <circle cx="248" cy="144" r="6" fill="none" stroke="#A8AEC2" strokeWidth="1.5" opacity="0.8"/>
                                <circle cx="248" cy="144" r="3" fill="#050608"/>
                                <path d="M214 142 Q222 134 236 133" stroke="#ffffff" strokeWidth="3" opacity="0.3" fill="none" strokeLinecap="round"/>
                                <g className="visor-sweep">
                                    <path d="M212 124 H224 L216 182 H204 Z" fill="#ffffff" opacity="0.22"/>
                                </g>
                            </g>
                        </g>
                    </g>

                </g>
            </g>
        </g>
    </svg>
}

export default Astronaut;