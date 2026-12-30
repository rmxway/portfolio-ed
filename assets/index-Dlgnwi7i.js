import{a as e}from"./rolldown-runtime-DoHqwKmD.js";import{n as t,r as n,t as r}from"./react-CQ1GgS8H.js";import{n as i,t as a}from"./fontawesome-Da3Wz46V.js";import{a as o,c as s,i as c,n as l,o as u,r as d,s as f,t as ee}from"./vendor-nQnSmkQ1.js";import{t as p}from"./motion-a_1rlFQa.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var m=e(n(),1),te=t();i.autoAddCss=!1;var h={xs:`320px`,sm:`576px`,md:`768px`,lg:`992px`,xl:`1200px`,xxl:`1239px`,"xs-l":`319px`,"sm-l":`575px`,"md-l":`767px`,"lg-l":`991px`,"xl-l":`1199px`},g=`#5715e5`,ne={name:`light`,colors:{background:`#ffffff`,backgroundSecondary:`#f5f5f7`,text:`#201f1e`,textMuted:`#6e6e73`,textSecondary:`#8c8987`,accent:g,onAccent:`#fff`,heroButtonText:`#222222`,glassBorder:`rgba(0, 0, 0, 0.12)`,glassBackground:`rgba(255, 255, 255, 0.72)`,surface:`#ffffff`,surfaceMuted:`#f5f5f7`,surfaceHover:`#f5f5f7`,controlBorder:`rgba(0, 0, 0, 0.12)`,controlBackground:`#ffffff`,contrastBackground:`#201f1e`,contrastBackgroundSecondary:`#464343`,contrastText:`#ffffff`,contrastTextMuted:`#c4bfbf`,contrastSectionBorder:`0`,contrastLine:`rgba(255, 255, 255, 0.15)`,footerBorder:`rgba(255, 255, 255, 0.06)`,gray50:`#fcf7f7`,gray100:`#fbf4f4`,gray200:`#f1eeee`,gray300:`#e3dede`,gray400:`#c4bfbf`,gray500:`#a49d9d`,gray600:`#7a7575`,gray700:`#626060`,gray800:`#464343`,gray900:`#222020`},gradients:{hero:`linear-gradient(180deg, #f5f5f7 0%, #ffffff 45%, #e8eef8 100%)`,heroAccent:`radial-gradient(ellipse 80% 50% at 50% -20%, ${l(.1,g)}, transparent)`,card:`linear-gradient(145deg, #ffffff 0%, #f5f5f7 100%)`},typography:{heroTitle:`clamp(2rem, 8vw, 3.5rem)`,sectionTitle:`clamp(1.8rem, 5vw, 2.6rem)`,lead:`clamp(1.125rem, 2vw, 1.375rem)`,body:`1.0625rem`},shadows:{sm:`0 2px 8px rgba(0, 0, 0, 0.06)`,md:`0 8px 24px rgba(0, 0, 0, 0.08)`,cardHover:`0 16px 40px rgba(0, 0, 0, 0.12)`},space:[`0`,`0.25rem`,`0.5rem`,`1rem`,`1.5rem`,`2rem`,`3rem`],radii:{sm:`6px`,md:`12px`,lg:`18px`,xl:`24px`,full:`9999px`},fonts:{body:`var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, sans-serif`,mono:`var(--font-geist-mono), ui-monospace, monospace`},zIndex:{header:100,modal:200}},re=c`  
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    transition: all 0.2s;
  }

  html {
    scroll-behavior: smooth;
    scroll-snap-type: y proximity;
  }

  body {
    min-height: 100%;
    min-width: 360px;
    font-family: ${({theme:e})=>e.fonts.body};
    line-height: 1.5;
    color: ${({theme:e})=>e.colors.text};
    background: ${({theme:e})=>e.colors.background};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`,_=ee(h),ie={...ne,breakpoints:{...h}},v=r();function ae({children:e}){return(0,v.jsxs)(u,{theme:ie,children:[(0,v.jsx)(re,{}),e]})}var y={background:`#090b0a`,backgroundSecondary:`#0d1210`,text:`#f8fafc`,textMuted:`#94a3b8`,textSecondary:`#8a9a90`,accent:`#34d399`,onAccent:`#222222`,heroButtonText:`#222222`,glassBorder:`rgba(255, 255, 255, 0.1)`,glassBackground:`rgba(17, 21, 19, 0.6)`,surface:`#111513`,surfaceMuted:`#0d1210`,surfaceHover:`rgba(255, 255, 255, 0.03)`,controlBorder:`rgba(255, 255, 255, 0.15)`,controlBackground:`rgba(255, 255, 255, 0.06)`,contrastBackground:`#090b0a`,contrastBackgroundSecondary:`#0d1210`,contrastText:`#f3f4f6`,contrastTextMuted:`#8a9a90`,contrastSectionBorder:`1px solid rgba(255, 255, 255, 0.1)`,contrastLine:`rgba(255, 255, 255, 0.1)`,footerBorder:`rgba(255, 255, 255, 0.1)`,gray50:`#f8fafc`,gray100:`#f1f5f9`,gray200:`#e2e8f0`,gray300:`#cbd5e1`,gray400:`#94a3b8`,gray500:`#64748b`,gray600:`#475569`,gray700:`#334155`,gray800:`#1e293b`,gray900:`#0f172a`},b={hero:`linear-gradient(180deg, #090b0a 0%, #0d1210 100%)`,heroAccent:`radial-gradient(60% 55% at 75% 25%, ${l(.3,y.accent)}, transparent)`,card:`#111513`},oe={name:`dark`,colors:y,gradients:b,typography:{heroTitle:`clamp(2.25rem, 5vw, 3.5rem)`,sectionTitle:`clamp(1.75rem, 3vw, 2.5rem)`,lead:`1.125rem`,body:`1rem`},shadows:{sm:`0 2px 8px rgba(0, 0, 0, 0.18)`,md:`0 8px 24px rgba(0, 0, 0, 0.24)`,cardHover:`0 16px 40px rgba(0, 0, 0, 0.28)`},space:[`0`,`0.25rem`,`0.5rem`,`1rem`,`1.5rem`,`2rem`,`3rem`],radii:{sm:`0.125rem`,md:`0.25rem`,lg:`0.5rem`,xl:`0.75rem`,full:`9999px`},fonts:{body:`Geist, system-ui, sans-serif`,mono:`Geist Mono, ui-monospace, monospace`},zIndex:{header:50,modal:200},breakpoints:{xs:`480px`,sm:`640px`,md:`768px`,lg:`1024px`,xl:`1280px`}},se={...oe,name:`light`,colors:{...y,background:`#f9f9f9`,backgroundSecondary:`#f5f6f8`,text:`#000000`,textMuted:`#747878`,textSecondary:`#444748`,accent:`#3482f5`,onAccent:`#ffffff`,heroButtonText:`#ffffff`,glassBorder:`#c4c7c7`,glassBackground:`rgba(249, 249, 249, 0.75)`,surface:`#ffffff`,surfaceMuted:`#f3f3f3`,surfaceHover:`#f5f6f8`,controlBorder:`#e2e5e9`,controlBackground:`#ffffff`,contrastBackground:`#0d1117`,contrastBackgroundSecondary:`#141820`,contrastText:`#f3f4f6`,contrastTextMuted:`#aeb8c7`,contrastSectionBorder:`0`,contrastLine:`rgba(255, 255, 255, 0.15)`,footerBorder:`rgba(255, 255, 255, 0.06)`},gradients:{...b,hero:`linear-gradient(180deg, #f9f9f9 0%, #f1f4f9 100%)`,card:`#ffffff`},shadows:{sm:`0 2px 8px rgba(0, 0, 0, 0.04)`,md:`0 8px 24px rgba(0, 0, 0, 0.06)`,cardHover:`0 16px 40px rgba(0, 0, 0, 0.1)`}},ce=globalThis.CSS?.supports(`-webkit-touch-callout`,`none`);function x(e){return ce?{opacity:`var(--reveal-opacity)`,"--reveal-opacity":e}:{opacity:e}}var S={hidden:x(0),visible:{...x(1),transition:{staggerChildren:.08,delayChildren:.06}}},C={hidden:{...x(0),y:16},visible:{...x(1),y:0,transition:{duration:.45,ease:[.22,1,.36,1]}}},w={initial:`hidden`,whileInView:`visible`,viewport:{once:!0,margin:`-120px`}},le=o.main`
    ${({theme:e})=>f`
        min-height: 100vh;
        --header-bar-height: 3.75rem;
        --header-height: calc(var(--header-bar-height) + 1px);
        --accent: ${e.colors.accent};
        --accent-light: ${d(.1,e.colors.accent)};
        --accent-dark: ${l(.3,e.colors.accent)};
        --accent-deep: ${l(.55,e.colors.accent)};
        color: ${e.colors.text};
        background: ${e.colors.background};
        font-family: ${e.fonts.body};

        ${_.greaterThan(`lg`)`
            --header-bar-height: 4rem;
        `}
    `}
`,T=o.div`
    width: calc(100% - 2.5rem);
    max-width: 1200px;
    margin: 0 auto;

    ${_.greaterThan(`md`)`
        width: calc(100% - 5rem);
    `}
`,E=o.section`
    position: relative;
    padding: 3.5rem 0;
    scroll-margin-top: var(--header-height, 0px);

    ${_.greaterThan(`md`)`
        padding: 5rem 0;
    `}
`,D=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: ${({$large:e})=>e?`2.5rem`:`2rem`};
    padding-bottom: ${({$large:e})=>e?`0.875rem`:`1rem`};
    border-bottom: 1px solid ${({theme:e})=>e.colors.glassBorder};

    ${_.greaterThan(`md`)`
        gap: 0.75rem;
        margin-bottom: ${({$large:e})=>e?`4rem`:`3rem`};
        padding-bottom: 1rem;
    `}
`,O=o.h2`
    margin: 0;
    color: ${({theme:e})=>e.colors.text};
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 500;
    letter-spacing: -0.03em;
`,k=o.div`
    display: flex;
    align-items: center;
    gap: 0.625rem;

    ${_.greaterThan(`md`)`
        gap: 0.75rem;
    `}
`,A=o.span`
    color: ${({theme:e})=>e.colors.textMuted};
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.75rem;
    line-height: 2;
`,j=o(A)`
    color: ${({theme:e})=>e.colors.accent};
    font-weight: 600;
`,ue=o.div`
    border: 1px solid ${({theme:e})=>e.colors.glassBorder};
    border-radius: 1rem;
    background: ${({theme:e})=>e.colors.surface};
`,M=o.span`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border: 1px solid ${({theme:e})=>e.colors.glassBorder};
    border-radius: 0.75rem;
    padding: 0.3125rem 0.8125rem;
    color: ${({theme:e})=>e.colors.textMuted};
    background: ${({theme:e})=>e.colors.surfaceMuted};
    font-family: ${({theme:e})=>e.fonts.body};
    font-size: 0.75rem;
    line-height: 1rem;
    font-weight: 500;
    letter-spacing: 0.02em;

    ${_.greaterThan(`md`)`
        padding: 0.25rem 0.75rem;
    `}
`,de=o.svg`
    display: block;
    width: 100%;
    max-width: clamp(220px, 20vw, 280px);
    height: auto;
    margin: 0 auto;
`,fe=()=>(0,v.jsxs)(de,{"aria-label":`Isometric Core Technology Cube`,viewBox:`0 0 280 250`,fill:`none`,children:[(0,v.jsx)(`circle`,{cx:`140`,cy:`125`,r:`106`,stroke:`color-mix(in srgb, var(--accent) 16%, transparent)`,strokeDasharray:`3 4`,strokeWidth:`1`}),(0,v.jsx)(`polygon`,{fill:`color-mix(in srgb, var(--accent) 10%, transparent)`,points:`140,34 224,82 140,130 56,82`,stroke:`color-mix(in srgb, var(--accent-light) 65%, transparent)`,strokeLinejoin:`round`,strokeWidth:`1.25`}),(0,v.jsx)(`polygon`,{fill:`color-mix(in srgb, var(--accent) 18%, transparent)`,points:`56,82 140,130 140,218 56,170`,stroke:`color-mix(in srgb, var(--accent) 85%, transparent)`,strokeLinejoin:`round`,strokeWidth:`1.25`}),(0,v.jsx)(`polygon`,{fill:`rgba(255,255,255,0.03)`,points:`224,82 140,130 140,218 224,170`,stroke:`rgba(138,154,144,0.4)`,strokeLinejoin:`round`,strokeWidth:`1.25`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, var(--accent-light) 22%, transparent)`,strokeDasharray:`2 3`,x1:`98`,x2:`182`,y1:`58`,y2:`106`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, var(--accent-light) 22%, transparent)`,strokeDasharray:`2 3`,x1:`182`,x2:`98`,y1:`58`,y2:`106`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, var(--accent) 45%, transparent)`,x1:`56`,x2:`140`,y1:`126`,y2:`174`}),(0,v.jsx)(`line`,{stroke:`rgba(138,154,144,0.22)`,x1:`224`,x2:`140`,y1:`126`,y2:`174`}),(0,v.jsx)(`circle`,{cx:`140`,cy:`130`,r:`3.5`,fill:`var(--accent-light)`}),(0,v.jsx)(`text`,{x:`140`,y:`76`,fill:`#F3F4F6`,fontFamily:`Geist Mono, monospace`,fontSize:`10`,fontWeight:`600`,textAnchor:`middle`,children:`REACT 19`}),(0,v.jsx)(`text`,{x:`140`,y:`94`,fill:`#8A9A90`,fontFamily:`Geist Mono, monospace`,fontSize:`9`,textAnchor:`middle`,children:`NEXT.JS 15`}),(0,v.jsx)(`text`,{x:`98`,y:`138`,fill:`var(--accent-light)`,fontFamily:`Geist Mono, monospace`,fontSize:`9.5`,fontWeight:`600`,textAnchor:`middle`,transform:`skewY(29) translate(0, -18)`,children:`TYPESCRIPT`}),(0,v.jsx)(`text`,{x:`98`,y:`168`,fill:`#F3F4F6`,fontFamily:`Geist Mono, monospace`,fontSize:`8.5`,textAnchor:`middle`,transform:`skewY(29) translate(0, -18)`,children:`TANSTACK`}),(0,v.jsx)(`text`,{x:`182`,y:`138`,fill:`#F3F4F6`,fontFamily:`Geist Mono, monospace`,fontSize:`9.5`,fontWeight:`600`,textAnchor:`middle`,transform:`skewY(-29) translate(0, 108)`,children:`FSD ARCH`}),(0,v.jsx)(`text`,{x:`182`,y:`168`,fill:`#8A9A90`,fontFamily:`Geist Mono, monospace`,fontSize:`8.5`,textAnchor:`middle`,transform:`skewY(-29) translate(0, 108)`,children:`VITE / UI`})]}),pe=o.svg`
    position: relative;
    display: block;
    width: 100%;
    height: auto;
`,me=()=>(0,v.jsxs)(pe,{viewBox:`0 0 260 200`,fill:`none`,children:[(0,v.jsx)(`circle`,{cx:`130`,cy:`96`,r:`82`,stroke:`color-mix(in srgb, var(--accent) 18%, transparent)`,strokeDasharray:`3 4`}),(0,v.jsx)(`rect`,{fill:`#ffffff02`,height:`132`,rx:`10`,stroke:`color-mix(in srgb, #fff 35%, transparent)`,strokeWidth:`1.25`,width:`212`,x:`24`,y:`24`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, #fff 22%, transparent)`,x1:`24`,x2:`236`,y1:`46`,y2:`46`}),(0,v.jsx)(`circle`,{cx:`38`,cy:`35`,r:`2.5`,fill:`var(--accent-light)`}),(0,v.jsx)(`circle`,{cx:`48`,cy:`35`,r:`2.5`,fill:`rgba(138,154,144,0.35)`}),(0,v.jsx)(`circle`,{cx:`58`,cy:`35`,r:`2.5`,fill:`rgba(138,154,144,0.35)`}),(0,v.jsx)(`line`,{stroke:`rgba(138,154,144,0.4)`,strokeWidth:`1.25`,x1:`130`,x2:`130`,y1:`156`,y2:`178`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, var(--accent-light) 75%, transparent)`,strokeWidth:`1.25`,x1:`94`,x2:`166`,y1:`178`,y2:`178`}),(0,v.jsx)(`polyline`,{points:`94 76 78 90 94 104`,stroke:`var(--accent-light)`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`}),(0,v.jsx)(`polyline`,{points:`166 76 182 90 166 104`,stroke:`var(--accent-light)`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`}),(0,v.jsx)(`line`,{stroke:`rgba(243,244,246,0.85)`,strokeLinecap:`round`,strokeWidth:`1.5`,x1:`138`,x2:`122`,y1:`70`,y2:`110`}),(0,v.jsx)(`line`,{stroke:`rgba(138,154,144,0.25)`,strokeDasharray:`2 3`,x1:`46`,x2:`110`,y1:`124`,y2:`124`}),(0,v.jsx)(`line`,{stroke:`color-mix(in srgb, var(--accent) 50%, transparent)`,x1:`124`,x2:`184`,y1:`124`,y2:`124`}),(0,v.jsx)(`line`,{stroke:`rgba(138,154,144,0.25)`,x1:`46`,x2:`88`,y1:`136`,y2:`136`}),(0,v.jsx)(`line`,{stroke:`rgba(138,154,144,0.18)`,strokeDasharray:`2 3`,x1:`100`,x2:`158`,y1:`136`,y2:`136`}),(0,v.jsx)(`circle`,{cx:`130`,cy:`156`,r:`2.5`,fill:`var(--accent-light)`})]}),he=o(E)`
    ${({theme:e})=>f`
        background:
            radial-gradient(60% 75% at 28% 30%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%),
            radial-gradient(50% 75% at 65% 75%, color-mix(in srgb, var(--accent-light) 8%, transparent), transparent 55%),
            linear-gradient(135deg, ${e.colors.contrastBackground} 0%, ${e.colors.contrastBackgroundSecondary} 50%, ${e.colors.contrastBackground} 100%);
        border-top: ${e.colors.contrastSectionBorder};
        border-bottom: ${e.colors.contrastSectionBorder};
        color: ${e.colors.contrastText};

        ${A} {
            color: ${e.colors.contrastTextMuted};
        }

        ${j} {
            color: ${e.colors.accent};
        }

        ${O} {
            color: ${e.colors.contrastText};
        }
    `}
`,N=o(j)`
    display: block;
    margin-bottom: 0.625rem;
    font-size: 0.6875rem;
    line-height: 1.03125rem;
    letter-spacing: 0.05em;

    ${_.greaterThan(`md`)`
        margin-bottom: 0.75rem;
    `}
`,ge=o.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    ${_.greaterThan(`md`)`
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        align-items: start;
    `}
`,_e=o.div`
    display: contents;

    & > :first-child {
        order: 1;
    }
    & > :last-child {
        order: 3;
    }

    ${_.greaterThan(`md`)`
        display: flex;
        flex-direction: column;
        grid-column: 1 / span 5;
        gap: 2.5rem;
    `}

    ${_.greaterThan(`lg`)`
        grid-column: 1 / span 4;
    `}
`,ve=o.div`
    display: contents;

    & > :first-child {
        order: 2;
    }
    & > :last-child {
        order: 4;
    }

    ${_.greaterThan(`md`)`
        display: flex;
        gap: 2rem;
        flex-direction: column;
        grid-column: 6 / span 7;
    `}

    ${_.greaterThan(`lg`)`
        grid-column: span 8;
    `}
`;o.div`
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 1rem;
    padding: 1.5rem;
    background: color-mix(in srgb, ${({theme:e})=>e.colors.contrastBackgroundSecondary} 50%, transparent);
`;var ye=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;

    ${A} {
        font-size: 0.65rem;
    }
`,be=o(p.p)`
    margin: 0;
    color: ${({theme:e})=>e.colors.contrastText};
    font-size: 1.25rem;
    line-height: 1.75rem;
    letter-spacing: -0.025em;

    ${_.greaterThan(`md`)`
        font-size: 1.75rem;
        line-height: 2.25rem;
    `}
`,xe=o.div`
    ${({theme:e})=>f`
        display: grid;
        gap: 1rem;
        padding-top: 0.5rem;

        ${_.greaterThan(`md`)`
            padding-top: 1.5rem;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            border-top: 1px solid ${e.colors.contrastLine};
        `}

        ${_.greaterThan(`lg`)`
            grid-template-columns: repeat(2, minmax(0, 1fr));
        `}
    `}
`,P=o(p.div)`
    border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
    border-radius: 1rem;
    padding: 1.5rem 1.25rem 1.25rem;
    background: color-mix(in srgb, ${({theme:e})=>e.colors.contrastBackgroundSecondary} 35%, transparent);

    &:hover {
        border: 1px solid color-mix(in srgb, var(--accent) 70%, transparent);
    }

    ${_.greaterThan(`md`)`
        padding: 1.5rem;
    `}
`,F=o.p`
    margin: 0;
    color: ${({theme:e})=>e.colors.contrastTextMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;

    ${_.greaterThan(`md`)`
        font-size: 1rem;
        line-height: 1.5rem;
    `}
`;function Se(){return(0,v.jsx)(he,{id:`about`,children:(0,v.jsx)(T,{children:(0,v.jsxs)(ge,{children:[(0,v.jsxs)(_e,{children:[(0,v.jsxs)(k,{children:[(0,v.jsx)(j,{children:`03`}),(0,v.jsx)(O,{children:`Обо мне`})]}),(0,v.jsxs)(P,{...w,variants:C,children:[(0,v.jsxs)(ye,{children:[(0,v.jsx)(A,{children:`CORE.MATRIX 3D`}),(0,v.jsx)(j,{children:`ISOMETRIC`})]}),(0,v.jsx)(fe,{})]})]}),(0,v.jsxs)(ve,{children:[(0,v.jsx)(be,{...w,variants:C,children:`Я создаю быстрые, масштабируемые веб-интерфейсы с фокусом на чистую компонентную архитектуру, предсказуемое состояние и измеримую производительность.`}),(0,v.jsxs)(xe,{children:[(0,v.jsxs)(P,{...w,variants:C,children:[(0,v.jsx)(N,{children:`АРХИТЕКТУРА И ПРОИЗВОДИТЕЛЬНОСТЬ`}),(0,v.jsx)(F,{children:`От рефакторинга легаси-кода до проектирования модульных UI-китов с нуля — я ставлю в приоритет поддерживаемость, строгую типизацию TypeScript и мгновенную загрузку.`})]}),(0,v.jsxs)(P,{...w,variants:C,children:[(0,v.jsx)(N,{children:`AI-ПРОЦЕССЫ`}),(0,v.jsx)(F,{children:`Интегрирую современные AI-инструменты — включая ChatGPT, Codex и Figma MCP — для ускорения прототипирования, автоматизации рутины и точного переноса дизайна в код.`})]})]})]})]})})})}var I=f`
    ${({theme:e,$variant:t})=>f`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: ${e.space[2]};
        min-height: 44px;
        padding: 0 ${e.space[4]};
        font-family: ${e.fonts.body};
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        border-radius: ${e.radii.xl};
        border: none;
        cursor: pointer;
        text-decoration: none;
        transition:
            background 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease,
            border 0.2s ease,
            transform 0.2s ease;

        &:focus-visible {
            outline: 2px solid ${e.colors.accent};
            outline-offset: 3px;
        }

        ${t===`primary`&&f`
                color: ${e.colors.onAccent};
                background: ${e.colors.accent};

                &:hover {
                    background: ${d(.1,e.colors.accent)};
                }

                &:active {
                    transform: scale(0.98);
                }
            `}

        ${t===`dark`&&f`
                color: ${e.colors.heroButtonText};
                background: ${e.colors.text};
                border: 1px solid ${e.colors.text};

                &:hover {
                    background: ${d(.2,e.colors.text)};
                }
            `}

        ${t===`outline`&&f`
                background: transparent;
                border: 1px solid ${e.colors.accent}33;

                &:hover {
                    color: ${e.colors.accent};
                    border: 1px solid ${e.colors.accent};
                }
            `}

        ${t===`secondary`&&f`
                color: ${e.colors.accent};
                background: transparent;
                box-shadow: inset 0 0 0 1px ${e.colors.accent};

                &:hover {
                    background: color-mix(in srgb, ${e.colors.accent} 6%, transparent);
                }
            `}

        ${t===`ghost`&&f`
                color: ${e.colors.accent};
                background: transparent;

                &:hover {
                    color: ${e.colors.accent};
                }
            `}
    `}
`,Ce=o.button`
    ${I}
`,we=o.a`
    ${I}
`;function L(e){let{children:t,className:n,variant:r=`primary`}=e;if(`href`in e&&e.href){let{href:i,target:a,rel:o}=e;return(0,v.jsx)(we,{href:i,target:a,rel:o,className:n,$variant:r,children:t})}let{type:i=`button`,disabled:a,onClick:o,...s}=e;return(0,v.jsx)(Ce,{type:i,disabled:a,onClick:o,className:n,$variant:r,...s,children:t})}o.div`
    ${({theme:e})=>f`
        width: 100%;
        max-width: 1120px;
        margin-left: auto;
        margin-right: auto;
        padding-left: ${e.space[3]};
        padding-right: ${e.space[3]};

        ${_.greaterThan(`lg`)`
          padding-left: ${e.space[4]};
          padding-right: ${e.space[4]};
        `}
    `}
`,(0,m.forwardRef)(function({pixels:e=18,style:t,...n},r){let i=e===void 0?t:{width:e,height:e,minWidth:e,minHeight:e,...t};return(0,v.jsx)(a,{ref:r,style:i,...n})}),o.div`
    ${({theme:e,$direction:t=`row`,$inline:n=!1,$alignItems:r,$justifyContent:i,$gap:a,$flexWrap:o})=>f`
        display: ${n?`inline-flex`:`flex`};
        flex-direction: ${t};
        ${r!=null&&f`
                align-items: ${r};
            `}
        ${i!=null&&f`
                justify-content: ${i};
            `}
    ${a!=null&&f`
                gap: ${typeof a==`number`?e.space[a]:a};
            `}
    ${o!=null&&f`
                flex-wrap: ${o};
            `}
    `}
`;var R=e=>`https://raw.githubusercontent.com/rmxway/${e}/refs/heads/master`,Te=e=>`${R(e)}/${e}.json`;function Ee(e){let t=e.trim();if(!t.startsWith(`#`))return null;let n=t.slice(1);return n.length===3?`#${n.split(``).map(e=>`${e}${e}`).join(``)}`:n.length===6?t:null}function z(e,t){let n=Ee(e);return n?`${n}${t}`:e}o(p.div)`
    ${({theme:e,$accent:t})=>f`
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(180deg, ${e.colors.backgroundSecondary} 0%, ${e.colors.background} 45%, ${z(t,`22`)} 100%);
    `}
`,o(p.div)`
    ${({$accent:e,$angle:t})=>f`
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(${t}deg, ${z(e,`29`)} 0%, ${z(e,`0d`)} 42%, transparent 72%);
    `}
`,o(p.div)`
    ${({$accent:e})=>f`
        position: absolute;
        width: min(60vw, 520px);
        height: min(60vw, 520px);
        top: -18%;
        right: -12%;
        border-radius: 50%;
        filter: blur(80px);
        background: radial-gradient(circle, ${z(e,`40`)}, transparent 70%);
        pointer-events: none;
    `}
`;var B=o.div`
    ${({$active:e,$size:t})=>f`
        pointer-events: ${e?`all`:`none`};
        font-size: ${t||`24`}px;
    `}
`,V=({as:e=`i`,active:t,icon:n,size:r,className:i})=>(0,v.jsx)(B,{as:e,className:`icofont icofont-${n} ${i}`,$size:r,$active:t});o(p.section)`
    position: relative;
    width: 100%;
`,o.h1`
    ${({theme:e})=>f`
        font-size: ${e.typography.heroTitle};
        font-weight: 600;
        letter-spacing: -0.03em;
        line-height: 1.05;
        z-index: 1;
        color: ${e.colors.text};
    `}
`,o.h2`
    ${({theme:e})=>f`
        font-size: ${e.typography.sectionTitle};
        font-weight: 600;
        letter-spacing: -0.025em;
        line-height: 1.08;
        z-index: 1;
        color: ${e.colors.text};

        ${_.lessThan(`md`)`
      letter-spacing: -0.02em;
    `}
    `}
`,o.h3`
    ${({theme:e})=>f`
        font-size: 1.2rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.15;
        z-index: 1;
        color: ${e.colors.text};

        ${_.greaterThan(`md`)`
      font-size: 1.3rem;
    `}
    `}
`,o.p`
    ${({theme:e})=>f`
        font-size: ${e.typography.lead};
        line-height: 1.3;
        color: ${e.colors.textMuted};
        max-width: 40rem;
        margin: 0 auto;
        margin-bottom: 20px;
        z-index: 1;

        &:last-child {
            margin-bottom: 0;
        }

        span {
            display: inline-block;
        }
    `}
`,o.p`
    ${({theme:e})=>f`
        font-size: ${e.typography.body};
        line-height: 1.55;
        color: ${e.colors.textSecondary};
    `}
`,o.div`
    ${({theme:e})=>f`
        display: block;
        font-size: 0.85rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: ${e.colors.gray600};
        margin-bottom: ${e.space[2]};
    `}
`;var De=o(E)`
    ${({theme:e})=>f`
        border-top: ${e.colors.contrastSectionBorder};
        background:
            radial-gradient(45% 95% at 30% 40%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, color-mix(in srgb, var(--accent-deep) 1%, transparent) 50%, transparent 100%),
            radial-gradient(40% 100% at 70% 60%, color-mix(in srgb, var(--accent-light) 5%, transparent) 0%, color-mix(in srgb, var(--accent) 0%, transparent) 45%, transparent 100%),
            linear-gradient(160deg, ${e.colors.contrastBackground} 0%, ${e.colors.contrastBackgroundSecondary} 55%, ${e.colors.contrastBackground} 100%);
        z-index: 0;
        overflow: hidden;
        max-width: 100%;

        .grid {
            pointer-events: none;
            mix-blend-mode: overlay;
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translate(-50%, 0);
            z-index: -1;
        }
    `}
`,Oe=o(p.create(T))`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;

    ${_.greaterThan(`md`)`
        flex-direction: row;
        align-items: center;
        gap: 1.5rem;
    `}
`,ke=o(p.div)`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    ${_.lessThan(`md-l`)`
        align-self: stretch;
    `}

    ${_.greaterThan(`md`)`
        gap: 2.5rem;
    `}
`,Ae=o.div`
    ${({theme:e})=>f`
        display: flex;
        align-items: center;
        gap: 0.625rem;
        color: ${e.colors.contrastTextMuted};
        font-family: ${e.fonts.mono};
        font-size: 0.75rem;

        ${_.greaterThan(`md`)`
            gap: 0.75rem;
        `}
    `}
`,je=o.h2`
    max-width: 48rem;
    margin: 0;
    color: ${({theme:e})=>e.colors.contrastText};
    font-size: clamp(1.75rem, 5vw, 3.5rem);
    line-height: 2.125rem;
    font-weight: 600;
    letter-spacing: -0.04em;

    ${_.greaterThan(`md`)`
        line-height: 1.0714;
    `}
`,Me=o.div`
    ${({theme:e})=>f`
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem;

        & > a:not(:first-child) {
            color: ${e.colors.contrastText};
        }

        ${_.greaterThan(`md`)`
            gap: 1rem;
            padding-top: 1rem;
        `}

        ${_.lessThan(`md-l`)`
            justify-content: center;

            > a {
                justify-content: center;
                width: 44px;
                height: 44px;
                padding: 0;
                gap: 0;
                color: ${e.colors.contrastTextMuted};
                background: transparent;
                border: 0;
                border-radius: 0;
                box-shadow: none;

                &:hover {
                    color: var(--accent);
                    background: transparent;
                    border: 0;
                }
            }

            span {
                display: none;
            }

            ${B} {
                font-size: 24px;
            }
        `}
    `}
`,Ne=o.a`
    ${({theme:e})=>f`
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        color: ${e.colors.contrastTextMuted};
        font-size: 20px;
        line-height: 1.75rem;
        transition: color 200ms ease;

        &:hover {
            color: ${e.colors.accent};
        }
    `}
`,Pe=o(p.div)`
    width: 15rem;
    position: relative;
    align-items: center;
    justify-content: center;
    align-self: center;

    ${_.greaterThan(`md`)`
        width: auto;
        display: flex;
        align-items: center;
        justify-content: center;
    `}
`;o.div`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 22%, transparent) 5%, transparent 60%);
`;function Fe(){return(0,v.jsxs)(De,{id:`contact`,children:[(0,v.jsxs)(Oe,{...w,variants:S,children:[(0,v.jsxs)(ke,{variants:C,children:[(0,v.jsxs)(Ae,{children:[(0,v.jsx)(j,{children:`06`}),`КОНТАКТЫ`]}),(0,v.jsxs)(je,{children:[`СОЗДАДИМ ЧТО-ТО`,(0,v.jsx)(`br`,{}),`ТОЧНОЕ`]}),(0,v.jsxs)(Me,{children:[(0,v.jsxs)(L,{href:`mailto:rmxway@yandex.ru`,children:[(0,v.jsx)(V,{icon:`outline-mail`,size:20}),(0,v.jsx)(`span`,{children:`E-mail`})]}),(0,v.jsxs)(L,{variant:`outline`,href:`https://t.me/evgenydovgan`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,v.jsx)(V,{icon:`outline-tg`,size:18}),(0,v.jsx)(`span`,{children:`Telegram`})]}),(0,v.jsxs)(Ne,{href:`https://github.com/rmxway`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,v.jsx)(V,{icon:`outline-github`,size:18}),(0,v.jsx)(`span`,{children:`GitHub`})]})]})]}),(0,v.jsx)(Pe,{variants:C,"aria-hidden":`true`,children:(0,v.jsx)(me,{})})]}),(0,v.jsx)(`img`,{className:`grid`,src:`img/grid.svg`,alt:`Grid`})]})}var Ie=[{id:`freelance`,period:`2023 — 2026`,start:{month:2,year:2023},end:{month:4,year:2026},company:`Фриланс`,role:`Frontend-разработчик (React / TypeScript)`,location:`Москва`,description:`Проектирование и разработка SPA, e-commerce платформ и UI-китов с нуля; оптимизация производительности.`},{id:`askona`,period:`2020 — 2022`,start:{month:10,year:2020},end:{month:7,year:2022},company:`Askona Tech`,role:`Frontend-разработчик (React)`,location:`Москва`,description:`Высоконагруженный e-commerce портал, разработка UI-кита, менторинг и рефакторинг легаси.`},{id:`585-junior`,period:`2017 — 2020`,start:{month:10,year:2017},end:{month:3,year:2020},company:`585 Holding`,role:`Младший разработчик, HTML-верстальщик`,location:`Москва`,description:`Кроссбраузерная вёрстка, миграция на React, оптимизация скорости загрузки с ~7с до ~1.5с.`}],Le=o(E)`
    border-top: 1px solid ${({theme:e})=>e.colors.glassBorder};
    background: radial-gradient(60% 60% at 80% 20%, color-mix(in srgb, var(--accent) 6%, transparent), transparent), ${({theme:e})=>e.colors.backgroundSecondary};
`,Re=o.div`
    overflow: hidden;
    border: 1px solid ${({theme:e})=>e.colors.glassBorder};
    border-radius: 1rem;
    background: ${({theme:e})=>e.colors.surface};
`,ze=o(p.div)`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
    gap: 0.5rem;
    padding: 1.25rem;
    overflow-wrap: anywhere;
    transition: background 200ms ease;

    &:not(:last-child) {
        border-bottom: 1px solid ${({theme:e})=>e.colors.glassBorder};
    }

    &:hover {
        background: ${({theme:e})=>e.colors.surfaceHover};
    }

    & > :nth-child(2) {
        text-align: right;
    }

    & > :nth-child(3) {
        grid-column: 1 / -1;
    }

    ${_.greaterThan(`md`)`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 1.5rem;
        padding: 1.25rem 1.5rem;

        & > :nth-child(1) { grid-column: span 2; }

        & > :nth-child(2) { grid-column: span 3; text-align: left; }

        & > :nth-child(3) { grid-column: span 7; }
    `}
`,Be=o.div`
    color: ${({theme:e})=>e.colors.text};
    font-size: 1.25rem;
    line-height: 1.75rem;
    font-weight: 500;
`,Ve=o.div`
    color: ${({theme:e})=>e.colors.text};
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 500;
`,He=o.p`
    margin: 0.5rem 0 0;
    color: ${({theme:e})=>e.colors.textMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;

    ${_.greaterThan(`md`)`
        margin-top: 0.25rem;
    `}
`,Ue=o.ul`
    display: grid;
    gap: 0.25rem;
    margin: 0.5rem 0 0;
    padding-inline-start: 1.125rem;
    list-style-type: disc;
    color: ${({theme:e})=>e.colors.textMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;
`;function We(){return(0,v.jsx)(Le,{id:`experience`,children:(0,v.jsxs)(T,{children:[(0,v.jsx)(D,{children:(0,v.jsxs)(k,{children:[(0,v.jsx)(j,{children:`05`}),(0,v.jsx)(O,{children:`Опыт работы`})]})}),(0,v.jsx)(Re,{children:Ie.map(({id:e,period:t,company:n,role:r,location:i,description:a,highlights:o})=>(0,m.createElement)(ze,{...w,variants:C,key:e},(0,v.jsx)(A,{children:t}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(Be,{children:n}),i&&(0,v.jsx)(A,{children:i})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(Ve,{children:r}),(0,v.jsx)(He,{children:a}),o&&o.length>0&&(0,v.jsx)(Ue,{children:o.map(e=>(0,v.jsx)(`li`,{children:e},e))})]})))})]})})}var Ge=o.footer`
    ${({theme:e})=>f`
        border-top: 1px solid ${e.colors.footerBorder};
        color: ${e.colors.contrastTextMuted};
        background:
            radial-gradient(50% 80% at 80% 50%, color-mix(in srgb, var(--accent) 2%, transparent) 0%, transparent 100%),
            radial-gradient(40% 70% at 15% 50%, color-mix(in srgb, var(--accent-light) 1%, transparent) 0%, transparent 100%), ${e.colors.contrastBackground};
    `}
`,Ke=o(T)`
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;

    span {
        font-size: 14px;
        opacity: 0.5;
    }
`;function qe(){return(0,v.jsx)(Ge,{children:(0,v.jsx)(Ke,{children:(0,v.jsx)(`span`,{children:`© 2025 Довгань Евгений`})})})}function Je(e,t,{enabled:n=!0,excludeRef:r}={}){(0,m.useEffect)(()=>{if(!n)return;let i=n=>{n.target instanceof Node&&(e.current?.contains(n.target)||r?.current?.contains(n.target)||t())};return document.addEventListener(`pointerdown`,i),()=>document.removeEventListener(`pointerdown`,i)},[n,r,t,e])}var Ye=o.header`
    ${({theme:e})=>f`
        position: sticky;
        top: 0;
        z-index: ${e.zIndex.header};
        border-bottom: 1px solid ${e.colors.glassBorder};

        &::before {
            position: absolute;
            inset: 0;
            z-index: -1;
            background: ${e.colors.glassBackground};
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            content: '';
            pointer-events: none;
        }
    `}
`,Xe=o(T)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--header-bar-height);
    gap: 10px;
`,Ze=o.a`
    ${({theme:e})=>f`
        display: flex;
        align-items: center;
        gap: 10px;
        color: ${e.colors.text};
        font-size: 20px;
        line-height: 1.75rem;
        font-weight: 700;
        letter-spacing: -0.025em;
        white-space: nowrap;

        .icofont {
            font-size: inherit;
            transition: all 0.3s;
        }

        &:hover {
            .icofont {
                color: ${e.colors.accent};
            }
        }

        ${_.lessThan(`lg`)`
            font-size: 16px;
            line-height: 1.5rem;
        `}
    `}
`,Qe=o.nav`
    display: none;
    align-items: center;
    gap: 2rem;

    ${_.greaterThan(`lg`)`display: flex;`}
`,H=o.a`
    ${({theme:e})=>f`
        color: ${e.colors.textMuted};
        font-size: 14px;
        letter-spacing: 0.01em;
        font-weight: 500;
        transition: color 200ms ease;

        &:hover {
            color: ${e.colors.accent};
        }
    `}
`,$e=o.div`
    display: flex;
    align-items: center;
    gap: 0.375rem;

    ${_.greaterThan(`lg`)`gap: 0.5rem;`}
`,et=o.a`
    ${({theme:e})=>f`
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        height: 2rem;
        border: 1px solid ${e.colors.controlBorder};
        border-radius: 0.75rem;
        padding: 0 0.625rem;
        color: ${e.colors.text};
        background: ${e.colors.controlBackground};
        font-size: 0.6875rem;
        font-weight: 500;
        transition: border-color 200ms ease;
        white-space: nowrap;

        &:hover {
            border-color: ${e.colors.accent};
        }

        ${_.greaterThan(`lg`)`
            height: 2.25rem;
            padding: 0 1.5rem;
            font-size: 0.875rem;
        `}
    `}
`,tt=o.span`
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: ${({theme:e})=>e.colors.accent};
`,U=o.button`
    ${({theme:e})=>f`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border: 1px solid ${e.colors.controlBorder};
        border-radius: 0.75rem;
        color: ${e.colors.textMuted};
        background: ${e.colors.controlBackground};
        cursor: pointer;

        &:hover {
            border-color: ${e.colors.accent};
            color: ${e.colors.accent};
        }

        ${_.greaterThan(`lg`)`
            width: 2.25rem;
            height: 2.25rem;
        `}
    `}
`,nt=o(U)`
    border: 0;
    background: transparent;
    width: fit-content;
    height: 2rem;
    padding-left: 5px;

    ${_.greaterThan(`lg`)`display: none;`}
`,rt=o.span`
    ${({$isOpen:e})=>f`
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        width: 1.125rem;

        &::before,
        &::after,
        span {
            display: block;
            width: 100%;
            height: 1px;
            content: '';
            background: currentColor;
            transition:
                transform 240ms ease,
                opacity 240ms ease;
        }

        &::before {
            transform: ${e?`translateY(0.3125rem) rotate(45deg)`:`none`};
        }

        span {
            opacity: ${+!e};
        }

        &::after {
            transform: ${e?`translateY(-0.3125rem) rotate(-45deg)`:`none`};
        }
    `}
`,W=o(T)`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`,it=o.nav`
    ${({theme:e,$isOpen:t})=>f`
        position: absolute;
        top: calc(100% + 1px);
        left: 0;
        width: 100%;
        border-top: 1px solid ${e.colors.glassBorder};
        padding: 1rem 0;
        background: ${e.colors.glassBackground};
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        opacity: ${+!!t};
        visibility: ${t?`visible`:`hidden`};
        min-height: ${t?`0px`:`200px`};
        pointer-events: ${t?`auto`:`none`};
        border-top: none;
        border-bottom: 1px solid ${e.colors.controlBorder};
        z-index: -200;
        transition: all 0.2s;

        ${W} {
            transform: translateY(${t?`0`:`-0.4rem`});
        }

        ${_.greaterThan(`lg`)`
            visibility: hidden;
            pointer-events: none;
        `};
    `}
`,G=[[`Проекты`,`#work`],[`Обо мне`,`#about`],[`Стек`,`#stack`],[`Опыт`,`#experience`],[`Контакты`,`#contact`]];function at({isLightTheme:e,onToggleTheme:t}){let[n,r]=(0,m.useState)(!1),i=(0,m.useRef)(null),a=(0,m.useRef)(null),o=(0,m.useCallback)(()=>r(!1),[]);return Je(a,o,{enabled:n,excludeRef:i}),(0,v.jsxs)(Ye,{children:[(0,v.jsxs)(Xe,{children:[(0,v.jsxs)(Ze,{href:`#`,children:[(0,v.jsx)(V,{icon:`filled-logo`}),`Довгань Евгений`]}),(0,v.jsx)(Qe,{"aria-label":`Основная навигация`,children:G.map(([e,t])=>(0,v.jsx)(H,{href:t,children:e},t))}),(0,v.jsxs)($e,{children:[(0,v.jsxs)(et,{href:`#contact`,"aria-label":`На связи — перейти к контактам`,children:[(0,v.jsx)(tt,{}),(0,v.jsx)(`span`,{children:`На связи`})]}),(0,v.jsx)(U,{type:`button`,"aria-label":e?`Включить тёмную тему`:`Включить светлую тему`,onClick:t,children:(0,v.jsx)(V,{icon:e?`outline-dark`:`outline-light`,size:18})}),(0,v.jsx)(nt,{ref:i,type:`button`,"aria-label":n?`Закрыть меню`:`Открыть меню`,"aria-controls":`mobile-navigation`,"aria-expanded":n,onClick:()=>r(e=>!e),children:(0,v.jsx)(rt,{"aria-hidden":`true`,$isOpen:n,children:(0,v.jsx)(`span`,{})})})]})]}),(0,v.jsx)(it,{ref:a,id:`mobile-navigation`,"aria-label":`Мобильная навигация`,"aria-hidden":!n,$isOpen:n,children:(0,v.jsx)(W,{children:G.map(([e,t])=>(0,v.jsx)(H,{href:t,onClick:o,children:e},t))})})]})}var ot=o.section`
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid ${({theme:e})=>e.colors.glassBorder};
    background:
        radial-gradient(65% 60% at 78% 20%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%),
        radial-gradient(50% 50% at 15% 85%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 55%), ${({theme:e})=>e.gradients.hero};
`,st=o(T)`
    position: relative;
    display: grid;
    grid-template-columns: 1fr;
    align-items: center;
    gap: 24px;

    padding-top: 2.5rem;
    padding-bottom: 3rem;

    ${_.greaterThan(`sm`)`
        
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        
    `}

    ${_.greaterThan(`md`)`
        padding-top: 5rem;
        padding-bottom: 5rem;
        align-items: start;
    `}
`,ct=o(A)`
    font-size: 0.6875rem;
    line-height: 1.03125rem;
    letter-spacing: 0.05em;

    ${_.lessThan(`md-l`)`
        font-size: 0.625rem;
        line-height: 0.9375rem;
    `}
`,lt=o(A)`
    border: 0;
    padding: 0;
    background: transparent;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    text-transform: uppercase;
`,ut=o.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    ${_.lessThan(`md-l`)`gap: 1.5rem;`}
`,dt=o.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;

    ${_.lessThan(`md-l`)`
        gap: 0.375rem 0.75rem;
    `}
`,ft=o.span`
    width: 0.625rem;
    height: 0.625rem;
    border: 1px solid ${({theme:e})=>e.colors.accent};
    border-radius: 50%;
    background: color-mix(in srgb, var(--accent) 25%, transparent);
`,pt=o.h1`
    margin: 0;
    color: ${({theme:e})=>e.colors.text};
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    line-height: clamp(2.25rem, 6vw, 3.75rem);
    font-weight: 600;
    letter-spacing: -0.0278em;

    ${_.greaterThan(`md`)`
        letter-spacing: -0.04em;
    `}
`,mt=o.p`
    max-width: 42ch;
    margin: 0;
    color: ${({theme:e})=>e.colors.textMuted};
    font-size: 1rem;
    line-height: 1.5;

    ${_.greaterThan(`md`)`
        font-size: 1.125rem;
    `}
`,ht=o.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem;
    padding-top: 0.5rem;

    ${_.lessThan(`md-l`)`
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
        padding-top: 0;
    `}
`,K=o.div`
    position: relative;
    height: 80%;
    aspect-ratio: 1;
    transform: scale(0.9);
    border: 1px solid color-mix(in srgb, var(--accent-light) 70%, transparent);
    border-radius: 0.75rem;
    transition: transform 500ms ease;

    ${_.lessThan(`md-l`)`
        height: 76%;
    `}
`,q=o.div`
    position: absolute;
    inset: -1rem;
    border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
    border-radius: 0.75rem;
    transition: transform 500ms ease;
`,gt=o.svg`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    transition: transform 500ms ease;
`,_t=o.svg`
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    transition: transform 1500ms ease;

    @keyframes rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }

    animation-name: rotate;
    animation-duration: 30s;
    animation-iteration-count: infinite;
    animation-timing-function: linear;
`,vt=o.div`
    position: relative;
    height: 15rem;
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 1.5rem;
    background-color: ${({theme:e})=>e.colors.glassBackground};
    width: 100%;

    &:hover {
        ${K} {
            transform: scale(1);
        }

        ${q} {
            transform: rotate(45deg);
        }
    }

    ${A} {
        font-size: 10px;
    }

    ${_.greaterThan(`sm`)`
        margin-top: 0;
        grid-column: 7 / span 6;
        max-width: 23.25rem;        
    `}

    ${_.greaterThan(`md`)`
        height: 18rem;
        grid-column: 8 / span 6;
    `}

    ${_.greaterThan(`lg`)`
        grid-column: 8 / span 4;
    `}
`,yt=o.div`
    ${_.greaterThan(`sm`)`
        grid-column: 1 / span 6;
    `}
`,bt=o.svg`
    position: absolute;
    top: -6rem;
    right: 0;
    width: 680px;
    height: 520px;
    pointer-events: none;
    opacity: 0.45;
`,xt=o.img`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 1px solid ${({theme:e})=>e.colors.accent};
    border-radius: 0.75rem;
    opacity: 0.9;
`,St=o.div`
    position: absolute;
    inset: 1.25rem;
    border: 1px dashed ${({theme:e})=>e.colors.glassBorder};
    border-radius: 0.75rem;
`,Ct=o.div`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
`;function wt(){let e=s();return(0,v.jsxs)(ot,{id:`top`,children:[(0,v.jsxs)(bt,{"aria-hidden":`true`,viewBox:`0 0 680 520`,fill:`none`,children:[(0,v.jsx)(`circle`,{cx:`520`,cy:`180`,r:`240`,stroke:`var(--accent-dark)`,strokeDasharray:`3 5`,strokeWidth:`1`}),(0,v.jsx)(`path`,{d:`M 140 500 C 260 320, 420 140, 680 90`,stroke:e.colors.accent,strokeOpacity:`0.32`,strokeWidth:`1`})]}),(0,v.jsxs)(st,{children:[(0,v.jsx)(yt,{children:(0,v.jsxs)(ut,{children:[(0,v.jsxs)(dt,{children:[(0,v.jsx)(ft,{}),(0,v.jsx)(ct,{children:`REACT / TYPESCRIPT / JAVASCRIPT`})]}),(0,v.jsxs)(pt,{children:[`FRONTEND-`,(0,v.jsx)(`br`,{}),`РАЗРАБОТЧИК`]}),(0,v.jsx)(mt,{children:`Разрабатываю веб-интерфейсы, которые быстро загружаются и легко развивать.`}),(0,v.jsxs)(ht,{children:[(0,v.jsxs)(lt,{children:[(0,v.jsx)(`span`,{children:`+`}),` ОТКРЫТ К УДАЛЁННОЙ РАБОТЕ`]}),(0,v.jsxs)(L,{variant:e.name===`dark`?`primary`:`dark`,href:`#work`,children:[`Проекты `,(0,v.jsx)(V,{icon:`outline-arrow-down`,size:18})]})]})]})}),(0,v.jsxs)(vt,{children:[(0,v.jsxs)(gt,{"aria-hidden":`true`,viewBox:`0 0 320 288`,fill:`none`,children:[(0,v.jsx)(`path`,{d:`M -20 260 C 80 220, 140 60, 340 20`,stroke:`var(--accent-dark)`,strokeDasharray:`4 4`,strokeWidth:`1`}),(0,v.jsx)(`circle`,{cx:`160`,cy:`144`,r:`136`,stroke:`var(--accent-dark)`,strokeDasharray:`2 4`,strokeWidth:`1`}),(0,v.jsx)(`line`,{stroke:e.colors.accent,strokeOpacity:`0.18`,strokeWidth:`1`,x1:`0`,x2:`320`,y1:`144`,y2:`144`}),(0,v.jsx)(`line`,{stroke:e.colors.accent,strokeOpacity:`0.18`,strokeWidth:`1`,x1:`160`,x2:`160`,y1:`0`,y2:`288`})]}),(0,v.jsx)(_t,{viewBox:`0 0 320 288`,children:(0,v.jsx)(`circle`,{cx:`160`,cy:`144`,r:`160`,fill:`none`,stroke:e.colors.accent,strokeDasharray:`571.77 245.04`,strokeOpacity:`0.55`,strokeWidth:`1.25`,transform:`rotate(80 160 144)`})}),(0,v.jsx)(Ct,{children:(0,v.jsxs)(K,{children:[(0,v.jsx)(q,{}),(0,v.jsx)(St,{}),(0,v.jsx)(xt,{src:`/portfolio-ed/img/resume-2.jpg`,alt:`Евгений Довгань — фронтенд-разработчик`})]})}),(0,v.jsx)(A,{style:{position:`absolute`,top:12,left:16},children:`00.00`}),(0,v.jsx)(A,{style:{position:`absolute`,top:12,right:16,color:e.colors.accent},children:`X: 1200`}),(0,v.jsx)(A,{style:{position:`absolute`,bottom:12,left:16},children:`Y: 0720`}),(0,v.jsx)(A,{style:{position:`absolute`,bottom:12,right:16},children:`SYS.OK`})]})]})]})}var Tt=o(j)`
    border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
    border-radius: 0.75rem;
    padding: 0.125rem 0.5rem;
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    font-size: 0.6875rem;
`,Et=o(A)`
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    line-height: 1.2;
`,Dt=o(A)`
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
`,Ot=o.a`
    ${({theme:e})=>f`
        color: ${e.colors.text};
        border-bottom: 1px solid ${e.colors.accent};
        font-size: 0.875rem;

        &:hover {
            color: ${e.colors.accent};
        }
    `}
`,kt=o.div`
    display: flex;
    flex-direction: column;
    gap: 3rem;

    ${_.greaterThan(`md`)`gap: 5rem;`}
`,At=o(p.article)`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
    align-items: start;
    padding-top: 0;

    &:first-child {
        padding-top: 0;
        border-top: 0;
    }

    &:not(:first-child) {
        padding-top: 2.5rem;
        border-top: 1px solid ${({theme:e})=>e.colors.glassBorder};
    }

    ${_.greaterThan(`md`)`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 2rem;

        &:not(:first-child) { padding-top: 3rem; }
    `}

    ${_.greaterThan(`xl`)`
        gap: 3rem;
    `}
`,jt=o(p.div)`
    ${({$reverse:e})=>f`
        display: flex;
        flex-direction: column;
        gap: 1.25rem;

        ${_.greaterThan(`md`)`
            gap: 1.5rem;
            grid-column: span 5;
            ${e&&`grid-column: 8 / span 5; grid-row: 1;`}
        `}
    `}
`,Mt=o(p.div)`
    ${({$reverse:e,theme:t})=>f`
        order: 2;
        padding: 0.625rem;
        overflow: hidden;
        border: 1px solid ${t.colors.glassBorder};
        border-radius: 1rem;
        background: ${t.colors.surface};

        &:hover,
        &:focus-within {
            border-color: color-mix(in srgb, var(--accent) 45%, ${t.colors.glassBorder});
        }

        ${_.greaterThan(`md`)`
            order: initial;
            padding: 0.8125rem;
            grid-column: 6 / span 7;
            ${e&&`grid-column: 1 / span 7; grid-row: 1;`}
        `}
    `}
`,J=o.img`
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 0.75rem;
    pointer-events: none;
`,Nt=o.a`
    display: block;
    border-radius: 0.75rem;

    &:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
    }
`,Pt=o.div`
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    gap: 0.5rem;
    padding-bottom: 0.875rem;
    border-bottom: 1px solid ${({theme:e})=>e.colors.glassBorder};

    ${A} {
        font-size: 0.6875rem;
    }
`,Ft=o.div`
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: max-content 1fr auto;
    align-items: center;
    gap: 0.5rem;
`,It=o.span`
    display: none;
    width: 0.375rem;
    height: 0.375rem;
    border-radius: 50%;
    background: ${({theme:e})=>e.colors.accent};

    ${_.greaterThan(`sm`)`
        display: inline-block;
    `}
`,Lt=o.h3`
    margin: 0.25rem 0 0;
    color: ${({theme:e})=>e.colors.text};
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 500;
    letter-spacing: -0.03em;
`,Rt=o.p`
    margin: 0.25rem 0 0;
    color: ${({theme:e})=>e.colors.textMuted};
    font-size: 0.75rem;
    line-height: 1rem;
    letter-spacing: 0.02em;
`,zt=o.p`
    margin: 0;
    color: ${({theme:e})=>e.colors.textMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;

    ${_.greaterThan(`md`)`
        font-size: 1rem;
        line-height: 1.5rem;
    `}
`,Bt=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem 0.5rem;

    ${_.greaterThan(`md`)`
        gap: 0.5rem;
    `}
`,Vt=o.div`
    display: flex;
    align-items: center;
    gap: 1.5rem;
`,Ht=o.a`
    ${({theme:e})=>f`
        color: ${e.colors.textMuted};
        font-size: 0.875rem;
        transition: color 200ms ease;

        &:hover {
            color: ${e.colors.accent};
        }
    `}
`,Y=[{id:`medanketa`,title:`Medanketa`,subtitle:`Медицинские анкеты и аналитика`,description:`Список и прохождение анкет, статистика, шаблоны и справочники. Интеграция API, оптимизация загрузки и рефакторинг.`,stack:[`React`,`TypeScript`,`Vite`,`TanStack Query`,`styled-components`,`ESLint`,`Prettier`],category:`Healthcare`,meta:`Platform`,githubUrl:`https://github.com/rmxway/medanketa`,demoUrl:`https://medanketa.com/`,accent:`purple`,previewImage:`./img/medanketa.jpg`},{id:`green-shop`,category:`E-commerce`,meta:`Storefront`},{id:`askona`,title:`Askona`,subtitle:`Аскона Тех — разработка и поддержка сайта`,description:`Каталог, фильтры, карточка товара, подборщики, UI Kit, менторинг фронтенда, Agile/Scrum и ускорение загрузки страниц.`,stack:[`React`,`TypeScript`,`UI Kit`,`Адаптивная вёрстка`],category:`Retail`,meta:`High-load`,demoUrl:`https://www.askona.ru/`,accent:`cyan`,previewImage:`./img/askona.jpg`},{id:`diving-center`,category:`Recreation`,meta:`Diving Center`},{id:`sokolinayaohota`,category:`Hospitality`,meta:`Restaurant Website`},{id:`simpletrading`,category:`FinTech`,meta:`Data Viz`},{id:`stories`,category:`Social network`,title:`Stories`,subtitle:`Виджет историй в духе мессенджеров и соцсетей`,description:`Демо виджета историй в стиле соцсетей: превью с кольцом прогресса, полноэкранный просмотр с автопереключением, навигация по тапам и клавиатуре, двухпальцевый zoom активной истории, режим просмотра зрителей и запоминание просмотренных в localStorage. Настроил ESLint/Prettier, написал README с инструкцией по запуску — код готов к передаче в команду.`,stack:[`Next.js`,`TypeScript`,`styled-components`,`Framer Motion`,`ESLint`,`Prettier`],githubUrl:`https://github.com/rmxway/stories`,demoUrl:`https://stories-widget.vercel.app/`,accent:`violet`,previewImage:`./img/stories.jpg`},{id:`react-notes`,category:`Productivity`,meta:`Notes & Tasks`,title:`React Notes`,subtitle:`Заметки и задачи на FSD`,description:`CRUD заметок, фильтры, сортировка, оптимистичные обновления React Query, NextAuth и Firestore. FSD-архитектура для масштабирования.`,stack:[`Next.js 14`,`TypeScript`,`FSD`,`styled-components`,`Redux Toolkit`,`TanStack Query`,`NextAuth`,`Vitest`,`Framer Motion`,`ESLint`,`Prettier`],githubUrl:`https://github.com/rmxway/react-notes`,demoUrl:`https://react-notes-service.vercel.app`,accent:`indigo`,previewImage:`./img/notes.jpg`},{id:`itguru-test`,category:`E-commerce`,meta:`Product Table`,title:`Products table`,subtitle:`Тестовое задание от itGuru`,description:`Авторизация DummyJSON, таблица товаров с пагинацией, поиск, сортировка, оптимистичное добавление в кэш React Query. React Hook Form + Yup: валидация форм с обработкой ошибок и состояний загрузки`,info:`login: emilys, password: emilyspass`,stack:[`React 19`,`TypeScript`,`Vite 7`,`TanStack Query`,`axios`,`React Hook Form`,`Yup`],githubUrl:`https://github.com/rmxway/itguru-test`,demoUrl:`https://rmxway.github.io/itguru-test/`,accent:`sky`,previewImage:`./img/itguru.jpg`},{id:`zoloto585`,category:`Retail`,meta:`Jewelry Catalog`,title:`585 Holding`,subtitle:`Ювелирный ритейл`,description:`От вёрстки до React: формы с валидацией, каталоги, карточки товаров, рефакторинг и оптимизация скорости загрузки.`,stack:[`React`,`Webpack`,`SCSS`,`Формы и валидация`],demoUrl:`https://zoloto585.ru/`,accent:`yellow`,previewImage:`./img/gold.jpg`}];function X(e,t){return!e||/^https?:\/\//i.test(e)?e:t+e.replace(/^(?:\.\/|\/)+/,``)}function Ut(e,t){if(!t||typeof t!=`object`||!(`id`in t)||t.id!==e||!(`title`in t)||typeof t.title!=`string`||!t.title.trim())throw Error(`Invalid project: ${e}`);let n={...t},r={id:e,title:t.title};for(let e of[`category`,`meta`,`subtitle`,`description`,`info`])typeof n[e]==`string`&&(r[e]=n[e]);for(let e of[`githubUrl`,`demoUrl`])typeof n[e]==`string`&&/^https?:\/\//i.test(n[e])&&(r[e]=n[e]);return Array.isArray(n.stack)&&(r.stack=n.stack.filter(e=>typeof e==`string`)),typeof n.previewImage==`string`&&(r.previewImage=X(n.previewImage,`${R(e)}/public/`)),r}var Wt=Y.map(e=>e.title===void 0?e:{...e,previewImage:X(e.previewImage,`/portfolio-ed/`)});function Gt(){let[e,t]=(0,m.useState)(Wt);return(0,m.useEffect)(()=>{let e=new AbortController;async function n(n){try{let r=await fetch(Te(n),{signal:e.signal});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=Ut(n,await r.json());e.signal.aborted||t(e=>e.map(e=>e.id===n?{...e,...i}:e))}catch{e.signal.aborted||t(e=>e.filter(e=>e.id!==n))}}for(let e of Y)e.title===void 0&&n(e.id);return()=>e.abort()},[]),e}function Kt(){let e=Gt();return(0,v.jsx)(E,{id:`work`,children:(0,v.jsxs)(T,{children:[(0,v.jsxs)(D,{$large:!0,children:[(0,v.jsxs)(k,{children:[(0,v.jsx)(j,{children:`02`}),(0,v.jsx)(O,{children:`Проекты`})]}),(0,v.jsxs)(Dt,{children:[(0,v.jsx)(It,{}),`2020 — 2025`]})]}),(0,v.jsx)(kt,{children:e.map((e,t)=>{let{id:n,title:r}=e;if(r===void 0)return(0,v.jsx)(`p`,{children:`Загрузка…`},n);let{category:i,meta:a,subtitle:o,description:s,stack:c,demoUrl:l,githubUrl:u,previewImage:d}=e,f=t%2==1;return(0,m.createElement)(At,{...w,variants:S,key:n,$reverse:f},(0,v.jsxs)(jt,{variants:C,$reverse:f,children:[(0,v.jsxs)(Pt,{children:[(0,v.jsxs)(Ft,{children:[(0,v.jsx)(Tt,{children:String(t+1).padStart(2,`0`)}),i&&(0,v.jsx)(Et,{children:i}),a&&(0,v.jsx)(A,{children:a})]}),(0,v.jsx)(Lt,{children:r}),o&&(0,v.jsx)(Rt,{children:o})]}),s&&(0,v.jsx)(zt,{children:s}),!!c?.length&&(0,v.jsx)(Bt,{children:c.map(e=>(0,v.jsx)(M,{children:e},e))}),(l||u)&&(0,v.jsxs)(Vt,{children:[l&&(0,v.jsxs)(Ot,{href:l,target:`_blank`,rel:`noopener noreferrer`,children:[`Демо `,(0,v.jsx)(V,{icon:`filled-link`,size:10})]}),u&&(0,v.jsx)(Ht,{href:u,target:`_blank`,rel:`noopener noreferrer`,children:`GitHub`})]})]}),d&&(0,v.jsx)(Mt,{variants:C,$reverse:f,children:l?(0,v.jsx)(Nt,{href:l,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Открыть демо проекта «${r}»`,children:(0,v.jsx)(J,{src:d,alt:``,loading:`lazy`})}):(0,v.jsx)(J,{src:d,alt:`Превью проекта «${r}»`,loading:`lazy`})}))})})]})})}var Z=o(p.create(ue))`
    min-width: 0;
    padding: 1.25rem;
    transition: border-color 200ms ease;

    ${_.greaterThan(`lg`)`
        padding: 1.5rem;
    `}

    &:hover {
        border-color: color-mix(in srgb, var(--accent) 60%, transparent);
    }
`,qt=o(Z)`
    ${_.greaterThan(`md`)`grid-column: span 12;`}
    ${_.greaterThan(`lg`)`grid-column: span 7;`}
`,Jt=o(Z)`
    ${_.greaterThan(`md`)`grid-column: span 7;`}
    ${_.greaterThan(`lg`)`grid-column: span 5;`}
`,Yt=o(Z)`
    ${_.greaterThan(`md`)`grid-column: span 5;`}
    ${_.greaterThan(`lg`)`grid-column: span 5;`}
`,Xt=o(Z)`
    ${_.greaterThan(`md`)`grid-column: span 12;`}
    ${_.greaterThan(`lg`)`grid-column: span 7;`}
`,Zt=o(M)`
    color: ${({theme:e})=>e.colors.text};
    background: ${({theme:e})=>e.colors.surfaceMuted};
    font-size: 0.75rem;
    line-height: 1.25rem;
    padding: 0.4375rem 0.9375rem;

    ${_.greaterThan(`md`)`
        font-size: 0.875rem;
        padding: 0.375rem 0.875rem;
    `}
`,Qt=o.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;

    ${_.greaterThan(`md`)`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 1.5rem;
    `}
`,Q=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.25rem;

    ${_.greaterThan(`md`)`
        margin-bottom: 1.5rem;
    `}

    & > span:first-child {
        display: flex;
        align-items: center;
        line-height: 1;
    }
`,$t=o.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;

    ${_.greaterThan(`md`)`grid-template-columns: repeat(3, 1fr);`}
`,en=o.div`
    ${({$dashed:e,theme:t})=>f`
        min-width: 0;
        justify-content: center;
        padding: 0.75rem;
        border: 1px ${e?`dashed`:`solid`} ${t.colors.glassBorder};
        border-radius: 0.75rem;
        display: flex;
        flex-direction: column;
        background-color: ${t.colors.surfaceMuted};

        &:hover {
            border-color: color-mix(in srgb, var(--accent) 60%, transparent);
        }

        ${_.greaterThan(`lg`)`
            padding: 0.875rem;
        `}

        ${e&&f`
                align-items: center;
                justify-content: center;
                color: ${t.colors.textMuted};
                background-color: ${t.colors.background};
            `}
    `}
`,tn=o(A)`
    ${({theme:e,$accent:t})=>f`
        display: block;
        margin-bottom: 0.25rem;
        font-size: 0.625rem;
        line-height: 0.875rem;
        color: ${t?e.colors.accent:e.colors.textSecondary};
    `}
`,nn=o.div`
    display: inline-block;
    font-size: ${({$tiny:e,$small:t})=>e?`.6875rem`:t?`1rem`:`1.25rem`};
    line-height: ${({$tiny:e,$small:t})=>e?`.875rem`:t?`1.5rem`:`1.75rem`};
    font-weight: ${({$tiny:e})=>e?400:500};

    ${_.greaterThan(`md`)`
        font-size: ${({$tiny:e})=>e?`.6875rem`:`1rem`};
        line-height: ${({$tiny:e})=>e?`.875rem`:`1.5rem`};
    `}
`,rn=o.div`
    display: flex;
    flex-direction: column;
    gap: 0;
`,an=o.div`
    ${({theme:e})=>f`
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.625rem 0;
        border-bottom: 1px solid ${e.colors.glassBorder};
        color: ${e.colors.text};
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;

        ${_.greaterThan(`md`)`
            font-size: 1rem;
            line-height: 1.5rem;
        `}
    `}
`,on=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
`,sn=o.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.625rem;

    ${_.greaterThan(`md`)`grid-template-columns: repeat(3, 1fr);`}
`,cn=o.span`
    ${({theme:e,$active:t})=>f`
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background: ${t?e.colors.accent:e.colors.textMuted};
        transition: 0.2s all;
    `}
`,ln=o.div`
    ${({theme:e,$active:t})=>f`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        border: 1px solid ${t?`color-mix(in srgb, var(--accent) 50%, transparent)`:e.colors.glassBorder};
        border-radius: 0.75rem;
        min-height: 2.375rem;
        padding: 0.5rem 0.75rem;
        color: ${t?e.colors.accent:e.colors.text};
        background: ${t?`color-mix(in srgb, var(--accent) 10%, transparent)`:e.colors.surfaceMuted};
        font-size: 0.875rem;

        ${_.greaterThan(`md`)`
            padding-inline: 0.875rem;
        `}

        &:hover ${cn} {
            background: ${e.colors.accent};
        }
    `}
`,un=[[`UI БИБЛИОТЕКА`,`React`],[`ТИПИЗАЦИЯ`,`TypeScript`],[`ЯЗЫК`,`JavaScript`],[`РАЗМЕТКА`,`HTML5`],[`СТИЛИ`,`CSS3`],[``,`ES6+ / DOM`]],dn=[[`TanStack Query`,`Серверный стейт`],[`Redux Toolkit`,`Клиентский стор`],[`FSD (Feature-Sliced)`,`Методология`],[`REST API`,`Интеграция`]],fn=[`Tailwind CSS`,`Styled-components`,`SCSS`,`CSS Modules`,`Figma`],$=`AI-Assisted`,pn=[`Vite`,`Webpack`,`Git`,`Jest`,`Storybook`,$];function mn(){return(0,v.jsx)(E,{id:`stack`,children:(0,v.jsxs)(T,{children:[(0,v.jsxs)(D,{children:[(0,v.jsxs)(k,{children:[(0,v.jsx)(j,{children:`04`}),(0,v.jsx)(O,{children:`Технологии`})]}),(0,v.jsx)(A,{children:`МОДУЛЬНАЯ СИСТЕМА`})]}),(0,v.jsxs)(Qt,{children:[(0,v.jsxs)(qt,{...w,variants:C,children:[(0,v.jsxs)(Q,{children:[(0,v.jsx)(j,{children:(0,v.jsx)(V,{icon:`outline-code`,size:20})}),(0,v.jsx)(A,{children:`ОСНОВНОЙ СТЕК`})]}),(0,v.jsx)($t,{children:un.map(([e,t],n)=>(0,v.jsxs)(en,{$dashed:n===5,children:[e&&(0,v.jsx)(tn,{$accent:n<2,children:e}),(0,v.jsx)(nn,{$small:n>=3&&n<5,$tiny:n===5,children:t})]},t))})]}),(0,v.jsxs)(Jt,{...w,variants:C,children:[(0,v.jsxs)(Q,{$compact:!0,children:[(0,v.jsx)(j,{children:(0,v.jsx)(V,{icon:`outline-layer`,size:20})}),(0,v.jsx)(A,{children:`СОСТОЯНИЕ`})]}),(0,v.jsx)(rn,{children:dn.map(([e,t])=>(0,v.jsxs)(an,{children:[(0,v.jsx)(`span`,{children:e}),(0,v.jsx)(A,{children:t})]},e))})]}),(0,v.jsxs)(Yt,{...w,variants:C,children:[(0,v.jsxs)(Q,{$compact:!0,children:[(0,v.jsx)(j,{children:(0,v.jsx)(V,{icon:`outline-grid`,size:20})}),(0,v.jsx)(A,{children:`ДИЗАЙН-СИСТЕМЫ`})]}),(0,v.jsx)(on,{children:fn.map(e=>(0,v.jsx)(Zt,{children:e},e))})]}),(0,v.jsxs)(Xt,{...w,variants:C,children:[(0,v.jsxs)(Q,{$compact:!0,children:[(0,v.jsx)(j,{children:(0,v.jsx)(V,{icon:`outline-cpu`,size:20})}),(0,v.jsx)(A,{children:`СБОРКА И АВТОМАТИЗАЦИЯ`})]}),(0,v.jsx)(sn,{children:pn.map(e=>(0,v.jsxs)(ln,{$active:e===$,children:[e,(0,v.jsx)(cn,{$active:e===$})]},e))})]})]})]})})}var hn=`portfolio-theme`;function gn(){let[e,t]=(0,m.useState)(()=>{try{return window.localStorage.getItem(hn)===`light`}catch{return!1}});return{isLightTheme:e,toggleTheme:()=>{let n=!e;t(n);try{window.localStorage.setItem(hn,n?`light`:`dark`)}catch{}}}}function _n(){let{isLightTheme:e,toggleTheme:t}=gn();return(0,v.jsx)(u,{theme:e?se:oe,children:(0,v.jsxs)(le,{children:[(0,v.jsx)(at,{isLightTheme:e,onToggleTheme:t}),(0,v.jsx)(wt,{}),(0,v.jsx)(Kt,{}),(0,v.jsx)(Se,{}),(0,v.jsx)(mn,{}),(0,v.jsx)(We,{}),(0,v.jsx)(Fe,{}),(0,v.jsx)(qe,{})]})})}(0,te.createRoot)(document.getElementById(`root`)).render((0,v.jsx)(m.StrictMode,{children:(0,v.jsx)(()=>(0,v.jsx)(ae,{children:(0,v.jsx)(_n,{})}),{})}));