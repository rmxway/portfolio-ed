import { MonitorSvg } from './styled';

export const Monitor = () => {
    return (
        <MonitorSvg viewBox="0 0 260 200" fill="none">
            <circle cx="130" cy="96" r="82" stroke="color-mix(in srgb, var(--accent) 18%, transparent)" strokeDasharray="3 4" />
            <rect fill="rgba(17,21,19,0.3)" height="132" rx="10" stroke="color-mix(in srgb, var(--accent) 45%, transparent)" strokeWidth="1.25" width="212" x="24" y="24" />
            <line stroke="color-mix(in srgb, var(--accent) 22%, transparent)" x1="24" x2="236" y1="46" y2="46" />
            <circle cx="38" cy="35" r="2.5" fill="var(--accent-light)" />
            <circle cx="48" cy="35" r="2.5" fill="rgba(138,154,144,0.35)" />
            <circle cx="58" cy="35" r="2.5" fill="rgba(138,154,144,0.35)" />
            <line stroke="rgba(138,154,144,0.4)" strokeWidth="1.25" x1="130" x2="130" y1="156" y2="178" />
            <line stroke="color-mix(in srgb, var(--accent-light) 75%, transparent)" strokeWidth="1.25" x1="94" x2="166" y1="178" y2="178" />
            <polyline points="94 76 78 90 94 104" stroke="var(--accent-light)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <polyline points="166 76 182 90 166 104" stroke="var(--accent-light)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <line stroke="rgba(243,244,246,0.85)" strokeLinecap="round" strokeWidth="1.5" x1="138" x2="122" y1="70" y2="110" />
            <line stroke="rgba(138,154,144,0.25)" strokeDasharray="2 3" x1="46" x2="110" y1="124" y2="124" />
            <line stroke="color-mix(in srgb, var(--accent) 50%, transparent)" x1="124" x2="184" y1="124" y2="124" />
            <line stroke="rgba(138,154,144,0.25)" x1="46" x2="88" y1="136" y2="136" />
            <line stroke="rgba(138,154,144,0.18)" strokeDasharray="2 3" x1="100" x2="158" y1="136" y2="136" />
            <circle cx="130" cy="156" r="2.5" fill="var(--accent-light)" />
        </MonitorSvg>
    );
};
