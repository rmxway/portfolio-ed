import { WrapperCube } from './styled';

export const Cube = () => {
    return (
        <WrapperCube aria-label="Isometric Core Technology Cube" viewBox="0 0 280 250" fill="none">
            <circle cx="140" cy="125" r="106" stroke="color-mix(in srgb, var(--accent) 16%, transparent)" strokeDasharray="3 4" strokeWidth="1" />
            <polygon
                fill="color-mix(in srgb, var(--accent) 10%, transparent)"
                points="140,34 224,82 140,130 56,82"
                stroke="color-mix(in srgb, var(--accent-light) 65%, transparent)"
                strokeLinejoin="round"
                strokeWidth="1.25"
            />
            <polygon
                fill="color-mix(in srgb, var(--accent) 18%, transparent)"
                points="56,82 140,130 140,218 56,170"
                stroke="color-mix(in srgb, var(--accent) 85%, transparent)"
                strokeLinejoin="round"
                strokeWidth="1.25"
            />
            <polygon fill="rgba(255,255,255,0.03)" points="224,82 140,130 140,218 224,170" stroke="rgba(138,154,144,0.4)" strokeLinejoin="round" strokeWidth="1.25" />
            <line stroke="color-mix(in srgb, var(--accent-light) 22%, transparent)" strokeDasharray="2 3" x1="98" x2="182" y1="58" y2="106" />
            <line stroke="color-mix(in srgb, var(--accent-light) 22%, transparent)" strokeDasharray="2 3" x1="182" x2="98" y1="58" y2="106" />
            <line stroke="color-mix(in srgb, var(--accent) 45%, transparent)" x1="56" x2="140" y1="126" y2="174" />
            <line stroke="rgba(138,154,144,0.22)" x1="224" x2="140" y1="126" y2="174" />
            <circle cx="140" cy="130" r="3.5" fill="var(--accent-light)" />
            <text x="140" y="76" fill="#F3F4F6" fontFamily="Geist Mono, monospace" fontSize="10" fontWeight="600" textAnchor="middle">
                REACT 19
            </text>
            <text x="140" y="94" fill="#8A9A90" fontFamily="Geist Mono, monospace" fontSize="9" textAnchor="middle">
                NEXT.JS 15
            </text>
            <text x="98" y="138" fill="var(--accent-light)" fontFamily="Geist Mono, monospace" fontSize="9.5" fontWeight="600" textAnchor="middle" transform="skewY(29) translate(0, -18)">
                TYPESCRIPT
            </text>
            <text x="98" y="168" fill="#F3F4F6" fontFamily="Geist Mono, monospace" fontSize="8.5" textAnchor="middle" transform="skewY(29) translate(0, -18)">
                TANSTACK
            </text>
            <text x="182" y="138" fill="#F3F4F6" fontFamily="Geist Mono, monospace" fontSize="9.5" fontWeight="600" textAnchor="middle" transform="skewY(-29) translate(0, 108)">
                FSD ARCH
            </text>
            <text x="182" y="168" fill="#8A9A90" fontFamily="Geist Mono, monospace" fontSize="8.5" textAnchor="middle" transform="skewY(-29) translate(0, 108)">
                VITE / UI
            </text>
        </WrapperCube>
    );
};
