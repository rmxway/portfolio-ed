import{a as e}from"./rolldown-runtime-DoHqwKmD.js";import{r as t,t as n}from"./vendor-DQX-IkjX.js";import{n as r}from"./vendor-CxM1ek2K.js";import{t as i}from"./vendor-CaX3kPK-.js";import{a,i as o,n as s,r as c,t as l}from"./vendor-BfYcD_au.js";import{t as u}from"./vendor-CijApbzx.js";import{t as ee}from"./vendor-Cnk0isMY.js";import{n as te,t as ne}from"./vendor-C0VowAKK.js";import{a as re,c as ie,d as ae,i as oe,l as d,n as f,o as p,r as m,s as h,t as g,u as _}from"./vendor-CgMo-5xT.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var v=e(t(),1),se=r(),ce=te(),le=ne();i.autoAddCss=!1;var y={xs:`320px`,sm:`576px`,md:`768px`,lg:`992px`,xl:`1200px`},ue={colors:{background:`#ffffff`,backgroundSecondary:`#f5f5f7`,text:`#201f1e`,textMuted:`#6e6e73`,textSecondary:`#8c8987`,primary:`#5715e5`,accent:`#5715e5`,accentHover:`#723fde`,success:`#34c759`,glassBorder:`rgba(0, 0, 0, 0.12)`,glassBackground:`rgba(255, 255, 255, 0.72)`,gray50:`#fcf7f7`,gray100:`#fbf4f4`,gray200:`#f1eeee`,gray300:`#e3dede`,gray400:`#c4bfbf`,gray500:`#a49d9d`,gray600:`#7a7575`,gray700:`#626060`,gray800:`#464343`,gray900:`#222020`},gradients:{hero:`linear-gradient(180deg, #f5f5f7 0%, #ffffff 45%, #e8eef8 100%)`,heroAccent:`radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 113, 227, 0.15), transparent)`,card:`linear-gradient(145deg, #ffffff 0%, #f5f5f7 100%)`},typography:{heroTitle:`clamp(2rem, 8vw, 3.5rem)`,sectionTitle:`clamp(1.8rem, 5vw, 2.6rem)`,lead:`clamp(1.125rem, 2vw, 1.375rem)`,body:`1.0625rem`},shadows:{sm:`0 2px 8px rgba(0, 0, 0, 0.06)`,md:`0 8px 24px rgba(0, 0, 0, 0.08)`,cardHover:`0 16px 40px rgba(0, 0, 0, 0.12)`},space:[`0`,`0.25rem`,`0.5rem`,`1rem`,`1.5rem`,`2rem`,`3rem`],radii:{sm:`6px`,md:`12px`,lg:`18px`,xl:`24px`,full:`9999px`},fonts:{body:`var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, sans-serif`,mono:`var(--font-geist-mono), ui-monospace, monospace`},zIndex:{header:100,modal:200}},de=s`  
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-snap-type: y proximity;
  }

  body {
    min-height: 100%;
    min-width: 320px;
    font-family: ${({theme:e})=>e.fonts.body};
    font-size: 16px;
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
`,b=l(y),fe={...ue,breakpoints:{...y}},x=n();function pe({children:e}){return(0,x.jsxs)(o,{theme:fe,children:[(0,x.jsx)(de,{}),e]})}var me=[{id:`freelance`,period:`Март 2023 — мая 2026`,start:{month:2,year:2023},end:{month:4,year:2026},company:`Фриланс`,role:`Frontend-разработчик (React / TypeScript)`,location:`Москва`,description:`Next.js, GraphQL, RTK, TanStack Query, деплой. Pet и временные проекты, тестовые задания, развитие существующих приложений с упором на современный стек + AI-инструменты.`,highlights:[`Medanketa: анкеты, статистика, шаблоны, справочники, API`,`Оптимизация производительности и рефакторинг`,`Green Shop, Diving Center, Simple Trading, React Notes, Соколиная охота`]},{id:`askona`,period:`Ноябрь 2020 — Август 2022`,start:{month:10,year:2020},end:{month:7,year:2022},company:`Аскона Тех`,role:`Frontend-разработчик (React)`,location:`Москва`,description:`Развитие интернет-магазина: каталог, фильтры, карточки, подборщики, мобильная версия.`,highlights:[`UI Kit и новые страницы на React + TypeScript`,`Менторинг коллег, code review, Agile/Scrum`,`Ускорение загрузки и рефакторинг legacy`]},{id:`585-junior`,period:`Ноябрь 2019 — Апрель 2020`,start:{month:10,year:2017},end:{month:3,year:2020},company:`585, Холдинг`,role:`Младший разработчик, HTML-верстальщик`,location:`Москва`,description:`Вёрстка по макетам, переход к современному фронтенду. Поддержка и развитие витрины под руководством senior-разработчика. Большой опыт вёрстки и оптимизации скорости загрузки страницы.`,highlights:[`PSD / Zeplin / Figma → HTML, LESS/SCSS, Pug, Webpack`,`Сокращение времени загрузки страницы с ~7 с до ~1.5 с`,`Формы с валидацией`,`Новые UI-блоки и страницы`,`Оптимизация скорости`]}],S=c.div`
    ${({theme:e})=>a`
        width: 100%;
        max-width: 1120px;
        margin-left: auto;
        margin-right: auto;
        padding-left: ${e.space[3]};
        padding-right: ${e.space[3]};

        ${b.greaterThan(`lg`)`
      padding-left: ${e.space[4]};
      padding-right: ${e.space[4]};
    `}
    `}
`,C=c.div`
    ${({theme:e,$direction:t=`row`,$inline:n=!1,$alignItems:r,$justifyContent:i,$gap:o,$flexWrap:s})=>a`
        display: ${n?`inline-flex`:`flex`};
        flex-direction: ${t};
        ${r!=null&&a`
                align-items: ${r};
            `}
        ${i!=null&&a`
                justify-content: ${i};
            `}
    ${o!=null&&a`
                gap: ${typeof o==`number`?e.space[o]:o};
            `}
    ${s!=null&&a`
                flex-wrap: ${s};
            `}
    `}
`,he=c.h1`
    ${({theme:e})=>a`
        font-size: ${e.typography.heroTitle};
        font-weight: 600;
        letter-spacing: -0.03em;
        line-height: 1.05;
        z-index: 1;
        color: ${e.colors.text};
    `}
`,w=c.h2`
    ${({theme:e})=>a`
        font-size: ${e.typography.sectionTitle};
        font-weight: 600;
        letter-spacing: -0.025em;
        line-height: 1.08;
        z-index: 1;
        color: ${e.colors.text};

        ${b.lessThan(`md`)`
      letter-spacing: -0.02em;
    `}
    `}
`,T=c.h3`
    ${({theme:e})=>a`
        font-size: 1.2rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.15;
        z-index: 1;
        color: ${e.colors.text};

        ${b.greaterThan(`md`)`
      font-size: 1.3rem;
    `}
    `}
`,E=c.p`
    ${({theme:e})=>a`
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
`,D=c.p`
    ${({theme:e})=>a`
        font-size: ${e.typography.body};
        line-height: 1.55;
        color: ${e.colors.textSecondary};
    `}
`,O=c.div`
    ${({theme:e})=>a`
        display: block;
        font-size: 0.85rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: ${e.colors.gray600};
        margin-bottom: ${e.space[2]};
    `}
`,k={hidden:{opacity:0,y:28},visible:{opacity:1,y:0,transition:{duration:.55,ease:[.22,1,.36,1]}}},A={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.06}}},j={hidden:{opacity:0,y:16},visible:{opacity:1,y:0,transition:{duration:.45,ease:[.22,1,.36,1]}}},M={hidden:{opacity:0,scale:.96},visible:{opacity:1,scale:1,transition:{duration:.5,ease:[.22,1,.36,1]}}},N=c(u.section)`
    position: relative;
    width: 100%;
`;function P({children:e,className:t,id:n}){return(0,x.jsx)(N,{id:n,className:t,initial:`hidden`,whileInView:`visible`,viewport:{once:!0,margin:`-80px`},variants:k,children:e})}var F=c.section`
    ${({theme:e})=>a`
        position: relative;
        padding: ${e.space[6]} 0;
        overflow: hidden;
        border-top: 1px solid ${e.colors.glassBorder};
        background-image: radial-gradient(${e.colors.background} 20%, ${e.colors.gray400});
    `}
`,I=c.ol`
    ${({theme:e})=>a`
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: ${e.space[4]};
        position: relative;

        ${b.greaterThan(`md`)`
            gap: ${e.space[5]};
        `}
    `}
`,L=c(u.li)`
    ${({theme:e})=>a`
        position: relative;

        &::before {
            content: '';
            position: absolute;
            left: 20px;
            top: 2rem;
            width: 8px;
            height: 8px;
            border-radius: ${e.radii.full};
            background: ${e.colors.gray700};
            box-shadow: 0 0 0 4px ${e.colors.glassBorder};
            z-index: 3;
        }

        &:not(:last-child)::after {
            content: '';
            position: absolute;
            left: 23px;
            top: 2rem;
            height: calc(100% + ${e.space[5]});
            // bottom: calc(-1 * ${e.space[4]} - 23px);
            width: 2px;
            background: ${e.colors.glassBorder};
            z-index: 1;
        }
    `}
`,R=c.article`
    ${({theme:e})=>a`
        padding: ${e.space[4]};
        border-radius: ${e.radii.lg};
        background: ${e.colors.background};
        border: 1px solid ${e.colors.glassBorder};
        box-shadow: ${e.shadows.sm};
        padding-left: ${e.space[6]};
        z-index: 0;
    `}
`,ge=c.div`
    ${({theme:e})=>a`
        max-width: 40rem;
        margin: 0 auto ${e.space[5]};
        text-align: center;
    `}
`,_e=c.p`
    ${({theme:e})=>a`
        font-size: 0.875rem;
        font-weight: 600;
        color: ${e.colors.textMuted};
        margin-bottom: ${e.space[2]};
    `}
`,ve=c(D)`
    ${({theme:e})=>a`
        margin-top: 0.25rem;
        color: ${e.colors.text};
    `}
`,ye=c(D)`
    ${({theme:e})=>a`
        margin-top: ${e.space[3]};
    `}
`,be=c.ul`
    ${({theme:e})=>a`
        margin: ${e.space[3]} 0 0;
        padding-left: 1.1rem;
        color: ${e.colors.textSecondary};
        font-size: ${e.typography.body};
        line-height: 1.55;
    `}
`;function z(e,t,n,r){let i=e%10,a=e%100;return i===1&&a!==11?t:i>=2&&i<=4&&(a<10||a>=20)?n:r}function xe(e,t){let n=e.year*12+e.month,r=new Date,i=t??{year:r.getFullYear(),month:r.getMonth()},a=i.year*12+i.month-n;if(a<=0)return`0 месяцев`;let o=Math.floor(a/12),s=a%12,c=o>0?`${o} ${z(o,`год`,`года`,`лет`)}`:``,l=s>0?`${s} ${z(s,`месяц`,`месяца`,`месяцев`)}`:``;return c&&l?`${c} ${l}`:c||l}function Se({item:e}){let t=xe(e.start,e.end);return(0,x.jsxs)(R,{children:[(0,x.jsxs)(_e,{children:[e.period,` ( `,t,` )`]}),(0,x.jsx)(T,{as:`h3`,children:e.company}),(0,x.jsxs)(ve,{as:`p`,children:[e.role,e.location?` · ${e.location}`:``]}),(0,x.jsx)(ye,{as:`p`,children:e.description}),(0,x.jsx)(be,{children:e.highlights.map(e=>(0,x.jsx)(`li`,{children:e},e))})]})}var B={indigo:`#6366f1`,emerald:`#16a34a`,amber:`#b45309`,yellow:`#fad233`,sky:`#0ea5e9`,purple:`#8b5cf6`,blue:`#0071e3`,cyan:`#00b9bf`,violet:`#7c3aed`},V=e=>`https://raw.githubusercontent.com/rmxway/${e}/refs/heads/master`,Ce=e=>`${V(e)}/${e}.json`;function we(){return(0,x.jsx)(F,{id:`experience`,children:(0,x.jsx)(S,{children:(0,x.jsxs)(P,{children:[(0,x.jsxs)(ge,{children:[(0,x.jsx)(w,{children:(0,x.jsx)(C,{as:`span`,$inline:!0,$alignItems:`center`,$gap:2,children:`Опыт работы`})}),(0,x.jsxs)(E,{children:[`5 лет коммерческой разработки от вёрстки до продуктового `,(0,x.jsx)(`span`,{children:`React и Next.js.`})]})]}),(0,x.jsx)(I,{children:me.map(e=>(0,x.jsx)(L,{variants:k,initial:`hidden`,whileInView:`visible`,viewport:{once:!0,margin:`-50px`},children:(0,x.jsx)(Se,{item:e})},e.id))})]})})})}var H=a`
    ${({theme:e,$variant:t})=>a`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: ${e.space[2]};
        min-height: 44px;
        padding: 0 ${e.space[4]};
        font-family: ${e.fonts.body};
        font-size: 1rem;
        font-weight: 500;
        line-height: 1.2;
        border-radius: ${e.radii.full};
        border: none;
        cursor: pointer;
        text-decoration: none;
        transition:
            background 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.2s ease;

        &:focus-visible {
            outline: 2px solid ${e.colors.accent};
            outline-offset: 3px;
        }

        ${t===`primary`&&a`
                color: #fff;
                background: ${e.colors.accent};

                &:hover {
                    background: ${e.colors.accentHover};
                }

                &:active {
                    transform: scale(0.98);
                }
            `}

        ${t===`secondary`&&a`
                color: ${e.colors.accent};
                background: transparent;
                box-shadow: inset 0 0 0 1px ${e.colors.accent};

                &:hover {
                    background: rgba(0, 113, 227, 0.06);
                }
            `}

    ${t===`ghost`&&a`
                color: ${e.colors.accent};
                background: transparent;

                &:hover {
                    color: ${e.colors.accentHover};
                }
            `}
    `}
`,Te=c.button`
    ${H}
`,Ee=c.a`
    ${H}
`;function U(e){let{children:t,className:n,variant:r=`primary`}=e;if(`href`in e&&e.href){let{href:i,target:a,rel:o}=e;return(0,x.jsx)(Ee,{href:i,target:a,rel:o,className:n,$variant:r,children:t})}let{type:i=`button`,disabled:a,onClick:o,...s}=e;return(0,x.jsx)(Te,{type:i,disabled:a,onClick:o,className:n,$variant:r,...s,children:t})}var W=(0,v.forwardRef)(function({pixels:e=18,style:t,...n},r){let i=e===void 0?t:{width:e,height:e,minWidth:e,minHeight:e,...t};return(0,x.jsx)(ee,{ref:r,style:i,...n})});function De(e){let t=e.trim();if(!t.startsWith(`#`))return null;let n=t.slice(1);return n.length===3?`#${n.split(``).map(e=>`${e}${e}`).join(``)}`:n.length===6?t:null}function G(e,t){let n=De(e);return n?`${n}${t}`:e}var Oe=c(u.div)`
    ${({theme:e,$accent:t})=>a`
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(180deg, ${e.colors.backgroundSecondary} 0%, ${e.colors.background} 45%, ${G(t,`22`)} 100%);
    `}
`,ke=c(u.div)`
    ${({$accent:e,$angle:t})=>a`
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(${t}deg, ${G(e,`29`)} 0%, ${G(e,`0d`)} 42%, transparent 72%);
    `}
`,Ae=c(u.div)`
    ${({$accent:e})=>a`
        position: absolute;
        width: min(60vw, 520px);
        height: min(60vw, 520px);
        top: -18%;
        right: -12%;
        border-radius: 50%;
        filter: blur(80px);
        background: radial-gradient(circle, ${G(e,`40`)}, transparent 70%);
        pointer-events: none;
    `}
`;function je({accent:e=`blue`,angle:t=130}){let n=B[e];return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Oe,{$accent:n,initial:{opacity:0},animate:{opacity:1},transition:{duration:.8}}),(0,x.jsx)(ke,{$accent:n,$angle:t,initial:{opacity:0},animate:{opacity:1},transition:{duration:1,delay:.1}}),(0,x.jsx)(Ae,{$accent:n,initial:{opacity:0,scale:.85},animate:{opacity:1,scale:1},transition:{duration:1.2,ease:[.22,1,.36,1]}})]})}var Me=c.a`
    ${({theme:e})=>a`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
        font-weight: 500;
        color: ${e.colors.accent};
        border-radius: ${e.radii.full};
        transition: color 0.2s ease;

        &:hover {
            color: ${e.colors.accentHover};
        }

        &:focus-visible {
            outline: 2px solid ${e.colors.accent};
            outline-offset: 3px;
        }
    `}
`;function K({href:e=void 0,children:t,target:n,rel:r}){return(0,x.jsx)(Me,{href:e,target:n,rel:r,children:t})}var Ne=c.footer`
    ${({theme:e})=>a`
        position: relative;
        padding: ${e.space[4]} 0 ${e.space[5]};
        background: linear-gradient(180deg, ${e.colors.gray600} 0%, ${e.colors.gray800} 100%);
    `}
`,Pe=c.div`
    ${({theme:e})=>a`
        display: grid;
        gap: ${e.space[5]};
        margin-top: ${e.space[5]};
        @media (min-width: 768px) {
            grid-template-columns: 2fr;
            align-items: start;
        }
    `}
`;c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        ${E}, ${w} {
            margin: 0;
            color: ${e.colors.gray200};
        }
    `}
`,c(D)`
    ${({theme:e})=>a`
        font-weight: 600;
        color: ${e.colors.gray200};
        margin: 0 0 ${e.space[2]};
    `}
`;var Fe=c.ul`
    ${({theme:e})=>a`
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: ${e.space[3]};
        grid-template-columns: 1fr;

        ${b.greaterThan(`sm`)`
            grid-template-columns: repeat(2, minmax(50px, 1fr));
        `}
    `}
`,q=c.li`
    ${({theme:e})=>a`
        border-radius: ${e.radii.lg};
        border: 1px solid ${e.colors.glassBorder};
        background-color: ${e.colors.gray700};
        box-shadow: ${e.shadows.sm};
        min-height: 130px;
        text-align: center;
        transition:
            box-shadow 0.25s ease,
            transform 0.25s ease,
            border-color 0.25s ease;

        &:hover {
            box-shadow: ${e.shadows.md};
            transform: translateY(-2px);
            border-color: ${e.colors.gray600};
        }

        a {
            display: flex;
            flex-direction: column;
            gap: ${e.space[2]};
            padding: ${e.space[4]};
            min-height: 100%;
            text-decoration: none;
            color: inherit;
            border-radius: inherit;
        }
    `}
`,J=c.span`
    ${({theme:e})=>a`
        display: flex;
        align-items: center;
        gap: ${e.space[2]};
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: ${e.colors.gray300};
    `}
`,Y=c.span`
    ${({theme:e})=>a`
        font-size: ${e.typography.body};
        font-weight: 500;
        color: ${e.colors.gray100};
        line-height: 1.4;
        word-break: break-word;
    `}
`,X=c.span`
    ${({theme:e})=>a`
        font-size: 0.8125rem;
        color: ${e.colors.gray400};
        line-height: 1.45;
    `}
`;c.div`
    ${({theme:e})=>a`
        color: ${e.colors.textMuted};
        border-radius: ${e.radii.lg};
        border: 1px solid ${e.colors.glassBorder};
        background-color: ${e.colors.gray100};
        padding: ${e.space[4]};
        display: flex;
        align-items: flex-start;
        gap: ${e.space[3]};
    `}
`;var Ie=c.div`
    ${({theme:e})=>a`
        height: 1px;
        background: linear-gradient(90deg, transparent, ${e.colors.gray700}, transparent);
        margin: ${e.space[5]} 0 ${e.space[3]};
    `}
`,Le=c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-wrap: wrap;
        gap: ${e.space[2]};
        align-items: center;
        justify-content: center;
        flex-direction: column;

        ${b.greaterThan(`sm`)`
            flex-direction: row;
            gap: ${e.space[2]} ${e.space[4]};
        `}
    `}
`,Z=c.span`
    ${({theme:e})=>a`
        display: inline-flex;
        align-items: center;
        gap: ${e.space[2]};
        font-size: 0.9375rem;
        font-weight: 500;
        color: ${e.colors.gray100};
    `}
`;function Re(){return(0,x.jsx)(Ne,{id:`contact`,children:(0,x.jsx)(S,{children:(0,x.jsx)(P,{children:(0,x.jsx)(Pe,{children:(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(Fe,{children:[(0,x.jsx)(q,{children:(0,x.jsxs)(K,{href:`mailto:rmxway@mail.ru`,children:[(0,x.jsx)(J,{children:(0,x.jsx)(W,{icon:h,pixels:22,"aria-hidden":!0})}),(0,x.jsx)(Y,{children:`rmxway@yandex.ru`}),(0,x.jsx)(X,{children:`Основной канал для откликов`})]})}),(0,x.jsx)(q,{children:(0,x.jsxs)(K,{href:`https://t.me/evgenydovgan`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,x.jsx)(J,{children:(0,x.jsx)(W,{icon:le.faTelegramPlane,pixels:22,"aria-hidden":!0})}),(0,x.jsx)(Y,{children:`@evgenydovgan`}),(0,x.jsx)(X,{children:`Быстрые вопросы, на связи`})]})}),(0,x.jsx)(q,{children:(0,x.jsxs)(K,{href:`tel:+79672295802`,children:[(0,x.jsx)(J,{children:(0,x.jsx)(W,{icon:ae,pixels:22,"aria-hidden":!0})}),(0,x.jsx)(Y,{children:`+7 (967) 229-58-02`}),(0,x.jsx)(X,{children:`До 22:00 по Москве`})]})}),(0,x.jsx)(q,{children:(0,x.jsxs)(K,{children:[(0,x.jsx)(J,{children:(0,x.jsx)(W,{icon:d,pixels:22,"aria-hidden":!0})}),(0,x.jsx)(Y,{children:`Россия, Москва`})]})})]}),(0,x.jsx)(Ie,{}),(0,x.jsxs)(Le,{children:[(0,x.jsx)(K,{href:`#top`,children:(0,x.jsxs)(Z,{children:[(0,x.jsx)(W,{icon:g,size:`sm`,"aria-hidden":!0}),`Наверх`]})}),(0,x.jsx)(K,{href:`#projects`,children:(0,x.jsxs)(Z,{children:[(0,x.jsx)(W,{icon:m,size:`sm`,"aria-hidden":!0}),`Проекты`]})}),(0,x.jsx)(K,{href:`#skills`,children:(0,x.jsxs)(Z,{children:[(0,x.jsx)(W,{icon:re,size:`sm`,"aria-hidden":!0}),`Навыки`]})}),(0,x.jsx)(K,{href:`#experience`,children:(0,x.jsxs)(Z,{children:[(0,x.jsx)(W,{icon:oe,size:`sm`,"aria-hidden":!0}),`Опыт`]})})]})]})})})})})}var ze=c.header`
    ${({theme:e})=>a`
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: ${e.space[6]} ${e.space[3]};

        ${b.greaterThan(`lg`)`
            padding: ${e.space[6]} ${e.space[4]};
            min-height: 100svh;
        `}
    `}
`,Be=c(u.div)`
    ${({theme:e})=>a`
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: ${e.space[6]};
    `}
`,Ve=c.div`
    ${({theme:e})=>a`
        display: grid;
        grid-template-columns: 1fr;
        align-items: center;
        gap: ${e.space[5]};

        ${b.greaterThan(`lg`)`
            grid-template-columns: 1fr 300px ;
            gap: ${e.space[6]};
        `}
    `}
`,He=c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-direction: column;
        gap: ${e.space[3]};
        text-align: center;

        ${b.greaterThan(`lg`)`
            text-align: left;
            align-items: flex-start;
            gap: ${e.space[6]};
        `}
    `}
`,Ue=c.ul`
    ${({theme:e})=>a`
        font-size: 1rem;
        font-weight: 600;
        color: ${e.colors.gray700};
        margin: 0;
        list-style-type: circle;
        padding: 10px 0;

        li {
            display: inline-block;
            background-color: ${e.colors.gray700}22;
            border-radius: 10px;
            margin-bottom: 10px;
            padding: 8px 12px;

            &:last-child {
                margin-bottom: 0;
            }
        }
    `}
`,We=c(u.div)`
    ${({theme:e})=>a`
        order: -1;
        justify-self: center;
        width: min(62vw, 220px);
        height: min(62vw, 220px);
        border-radius: ${e.radii.full};
        overflow: hidden;
        border: 1px solid ${e.colors.glassBorder};
        box-shadow: ${e.shadows.md};

        ${b.greaterThan(`lg`)`
            order: 0;
            justify-self: end;
            width: min(30vw, 300px);
            height: min(30vw, 300px);
        `}
    `}
`,Ge=c.img`
    width: 100%;
    height: 100%;
    background-position: center;
    pointer-events: none;
`,Ke=c.div`
    position: relative;
    z-index: 1;
    width: 100%;
`,qe=c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: ${e.space[2]};
        margin-top: ${e.space[2]};

        ${b.greaterThan(`lg`)`
            justify-content: flex-start;
        `}
    `}
`;function Je(){return(0,x.jsxs)(ze,{id:`top`,children:[(0,x.jsx)(je,{accent:`purple`,angle:130}),(0,x.jsx)(Ke,{children:(0,x.jsx)(S,{children:(0,x.jsx)(Be,{variants:A,initial:`hidden`,animate:`visible`,children:(0,x.jsxs)(Ve,{children:[(0,x.jsxs)(He,{children:[(0,x.jsx)(u.div,{variants:j,children:(0,x.jsx)(O,{children:`Frontend-разработчик (React / TypeScript)`})}),(0,x.jsx)(u.div,{variants:j,children:(0,x.jsx)(he,{children:`Довгань Евгений`})}),(0,x.jsxs)(u.div,{variants:j,children:[(0,x.jsxs)(E,{children:[`Основные направления работы:`,(0,x.jsxs)(Ue,{children:[(0,x.jsx)(`li`,{children:`Разработка современных веб-приложений`}),(0,x.jsx)(`li`,{children:`React, Next.js, Vue, REST API, GraphQL, Redux Toolkit, TanStack и т.д.`}),(0,x.jsx)(`li`,{children:`Оптимизация производительности`}),(0,x.jsx)(`li`,{children:`Интеграция AI для повышения эффективности`}),(0,x.jsx)(`li`,{children:`Работа в Figma (создание нового макета или работа в существующем)`})]})]}),(0,x.jsx)(E,{children:`Готов к задачам любого уровня: новые проекты, поддержка, доработка, рефакторинг, покрытие тестами. Быстро вникаю в чужой код и соблюдаю code style. Использую AI в разработке как инструмент, а не замену.`})]}),(0,x.jsx)(u.div,{variants:j,children:(0,x.jsxs)(qe,{children:[(0,x.jsxs)(U,{href:`#projects`,variant:`primary`,children:[(0,x.jsx)(W,{icon:ie,pixels:16,"aria-hidden":!0}),`Смотреть проекты`]}),(0,x.jsxs)(U,{href:`#contact`,variant:`secondary`,children:[(0,x.jsx)(W,{icon:_,pixels:16,"aria-hidden":!0}),`Связаться`]})]})})]}),(0,x.jsx)(We,{variants:j,children:(0,x.jsx)(Ge,{src:`./img/photo.jpg`,alt:`Довгань Евгений`})})]})})})})]})}var Ye=c(u.article)`
    ${({theme:e,$reversed:t})=>a`
        position: relative;
        display: grid;
        gap: ${e.space[6]};
        grid-template-columns: 1fr;
        background-color: #fff;
        z-index: 100;
        padding: ${e.space[5]};
        border-radius: ${e.radii.xl};
        box-shadow: 0 5px 30px rgba(0, 0, 0, 0.2);

        ${b.greaterThan(`lg`)`
            grid-template-columns: minmax(0, 1fr) minmax(100px, 300px);
            gap: ${e.space[6]};
            padding: calc(${e.space[6]} * 2);

            ${t&&a`
                    > *:first-child {
                        order: 2;
                    }

                    > *:last-child {
                        order: 1;
                    }
                `}
        `}
    `}
`,Q=c(u.div)`
    ${({theme:e})=>a`
        display: flex;
        flex-direction: column;
        gap: ${e.space[3]};

        ${E} {
            max-width: none;
        }
    `}
`,Xe=c.ul`
    ${({theme:e})=>a`
        display: flex;
        flex-wrap: wrap;
        gap: ${e.space[2]};
        list-style: none;
        margin: 0;
        padding: 0;
    `}
`,Ze=c.li`
    ${({theme:e})=>a`
        padding: ${e.space[1]} ${e.space[3]};
        font-size: 0.8125rem;
        font-weight: 500;
        color: ${e.colors.text};
        border-radius: ${e.radii.full};
        border: 1px solid ${e.colors.gray400};
    `}
`,Qe=c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-wrap: wrap;
        gap: ${e.space[2]};
        margin-top: ${e.space[2]};
    `}
`,$e=c.span`
    ${({theme:e})=>a`
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: ${e.colors.textMuted};
    `}
`,et=c(u.a)`
    ${({theme:e,$accent:t})=>a`
        position: relative;
        width: 100%;
        aspect-ratio: 1/1;
        border-radius: ${e.radii.xl};
        overflow: hidden;
        background: ${e.gradients.card};
        box-shadow: ${e.shadows.md};
        border: 1px solid ${e.colors.glassBorder};

        ${b.lessThan(`lg`)`
            margin-inline: auto;
            aspect-ratio: 6/4;
        `}

        &::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at 50% 30%, ${t}, transparent 95%);
            pointer-events: none;
        }
    `}
`,tt=c.img`
    ${({theme:e})=>a`
        position: absolute;
        width: calc(100% - 20px);
        height: calc(100% - 20px);
        border-radius: ${e.radii.lg};
        border: 1px solid ${e.colors.glassBorder};
        background: ${e.colors.glassBackground};
        margin: 10px;
        object-fit: cover;
        object-position: top center;
        -webkit-user-drag: none;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        pointer-events: none;
    `}
`;function nt({accent:e=`amber`,demoUrl:t,imageSrc:n,className:r}){let i=B[e];return(0,x.jsx)(et,{href:t??``,target:`_blank`,rel:`noopener noreferrer`,className:r,$accent:i,initial:`hidden`,whileInView:`visible`,viewport:{once:!0,margin:`-60px`},variants:M,"aria-hidden":!0,children:n?(0,x.jsx)(tt,{src:n,alt:``}):null})}var rt=function(e=``){let[t,n]=(0,v.useState)(),[r,i]=(0,v.useState)(``),[a,o]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let t=new AbortController;return(async()=>{o(!0);try{if(e==``)return;let r=await fetch(e,{signal:t.signal});if(r.ok){let e=await r.json();if(typeof e==`object`)n(e);else throw Error(`Error: Ошибка в типе данных`)}else throw Error(`Error: Ошибка сервера`)}catch(e){i(e.message)}finally{o(!1)}})(),()=>{t.abort()}},[e]),{data:t,error:r,loading:a}};function it(e){if(e===`pet`)return`Pet-проект`;if(e===`freelance`)return`Фриланс / продукт`;if(e===`test`)return`Тестовое задание`;if(e===`commercial`)return`Коммерческий проект`}var at=({project:e,headingId:t,reversed:n=!1,updateProject:r})=>{let{data:i,loading:a,error:o}=rt(e.title?``:Ce(e.id));return(0,v.useEffect)(()=>{!a&&i&&r(i),!a&&o&&r(e.id)},[a,e.id,o]),(0,x.jsxs)(Ye,{$reversed:n,variants:A,initial:`hidden`,whileInView:`visible`,viewport:{once:!0,margin:`-120px`},children:[o&&(0,x.jsx)(`p`,{children:o}),a?(0,x.jsx)(`p`,{children:`Loading...`}):e.title?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(Q,{variants:j,children:[(0,x.jsx)($e,{children:it(e.kind||`commercial`)}),(0,x.jsx)(w,{id:t,children:e.title}),(0,x.jsx)(T,{as:`p`,children:e.subtitle}),(0,x.jsx)(E,{children:e.description}),(0,x.jsx)(`span`,{children:e.info}),(0,x.jsx)(Xe,{children:e.stack?.map(e=>(0,x.jsx)(Ze,{children:e},e))}),(0,x.jsxs)(Qe,{children:[e.demoUrl?(0,x.jsxs)(U,{href:e.demoUrl,target:`_blank`,rel:`noopener noreferrer`,children:[(0,x.jsx)(W,{icon:f,pixels:18,"aria-hidden":!0}),`Посмотреть`]}):null,e.githubUrl?(0,x.jsxs)(U,{href:e.githubUrl,target:`_blank`,rel:`noopener noreferrer`,variant:`secondary`,children:[(0,x.jsx)(W,{icon:ce.faGithub,pixels:18,"aria-hidden":!0}),`GitHub`]}):null]})]}),(0,x.jsx)(Q,{variants:j,children:(0,x.jsx)(nt,{accent:e.accent,title:e.title,imageSrc:e.previewImage,demoUrl:e.demoUrl})})]}):(0,x.jsx)(`p`,{children:`Данные не найдены`})]},e.title)},ot=c.div`
    ${({theme:e})=>a`
        background: ${e.colors.backgroundSecondary};
        border-top: 1px solid ${e.colors.glassBorder};
        border-bottom: 1px solid ${e.colors.glassBorder};
    `}
`,st=c.div`
    ${({theme:e})=>a`
        padding: ${e.space[6]} 0;
        text-align: center;
        background-color: ${e.colors.background};
    `}
`,ct=c.div`
    ${({theme:e,$img:t})=>a`
        position: relative;
        min-height: 100svh;
        display: flex;
        align-items: center;
        padding: ${e.space[6]} 0;
        border-top: 1px solid ${e.colors.glassBorder};
        background: ${e.colors.gray50};
        ${t&&t.length>0&&a`
                background-image: url(${t});
                background-size: cover;
                background-position: top center;
            `}

        &:before {
            content: '';
            background-image: linear-gradient(180deg, #0004, #fff);
            position: absolute;
            inset: -1px;
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            z-index: 0;
        }

        ${b.lessThan(`lg`)`
            padding: ${e.space[5]} 0;
            min-height: auto;
        `}
    `}
`,lt=[{id:`medanketa`,title:`Medanketa`,subtitle:`Медицинские анкеты и аналитика`,description:`Список и прохождение анкет, статистика, шаблоны и справочники. Интеграция API, оптимизация загрузки и рефакторинг.`,stack:[`React`,`TypeScript`,`Vite`,`TanStack Query`,`styled-components`,`ESLint`,`Prettier`],kind:`commercial`,githubUrl:`https://github.com/rmxway/medanketa`,demoUrl:`https://medanketa.com/`,accent:`purple`,previewImage:`./img/medanketa.jpg`},{id:`green-shop`},{id:`askona`,title:`Askona`,subtitle:`Аскона Тех — разработка и поддержка сайта`,description:`Каталог, фильтры, карточка товара, подборщики, UI Kit, менторинг фронтенда, Agile/Scrum и ускорение загрузки страниц.`,stack:[`React`,`TypeScript`,`UI Kit`,`Адаптивная вёрстка`],kind:`commercial`,demoUrl:`https://www.askona.ru/`,accent:`cyan`,previewImage:`./img/askona.jpg`},{id:`diving-center`},{id:`sokolinayaohota`},{id:`simpletrading`},{id:`react-notes`,title:`React Notes`,subtitle:`Заметки и задачи на FSD`,description:`CRUD заметок, фильтры, сортировка, оптимистичные обновления React Query, NextAuth и Firestore. FSD-архитектура для масштабирования.`,stack:[`Next.js 14`,`TypeScript`,`FSD`,`styled-components`,`Redux Toolkit`,`TanStack Query`,`NextAuth`,`Vitest`,`Framer Motion`,`ESLint`,`Prettier`],kind:`pet`,githubUrl:`https://github.com/rmxway/react-notes`,demoUrl:`https://react-notes-service.vercel.app`,accent:`indigo`,previewImage:`./img/notes.jpg`},{id:`itguru-test`,title:`Products table`,subtitle:`Тестовое задание от itGuru`,description:`Авторизация DummyJSON, таблица товаров с пагинацией, поиск, сортировка, оптимистичное добавление в кэш React Query. React Hook Form + Yup: валидация форм с обработкой ошибок и состояний загрузки`,info:`login: emilys, password: emilyspass`,stack:[`React 19`,`TypeScript`,`Vite 7`,`TanStack Query`,`axios`,`React Hook Form`,`Yup`],kind:`test`,githubUrl:`https://github.com/rmxway/itguru-test`,demoUrl:`https://rmxway.github.io/itguru-test/`,accent:`sky`,previewImage:`./img/itguru.jpg`},{id:`zoloto585`,title:`Золото 585`,subtitle:`Холдинг 585 — ювелирный ритейл`,description:`От вёрстки до React: формы с валидацией, каталоги, карточки товаров, рефакторинг и оптимизация скорости загрузки.`,stack:[`React`,`Webpack`,`SCSS`,`Формы и валидация`],kind:`commercial`,demoUrl:`https://zoloto585.ru/`,accent:`yellow`,previewImage:`./img/gold.jpg`}];function ut(){let[e,t]=(0,v.useState)(lt),n=e=>{t(typeof e==`string`?t=>t.filter(t=>t.id!==e):t=>t.map(t=>{let n=`${V(e.id)}/public/${e.previewImage}`||``,r={...e,previewImage:n};return t.id===e.id?r:t}))};return(0,x.jsxs)(ot,{id:`projects`,children:[(0,x.jsx)(st,{children:(0,x.jsx)(S,{children:(0,x.jsxs)(P,{id:`projects-intro`,children:[(0,x.jsx)(w,{children:(0,x.jsxs)(C,{as:`span`,$inline:!0,$alignItems:`center`,$gap:2,children:[(0,x.jsx)(W,{icon:p,pixels:18,"aria-hidden":!0}),`Проекты`]})}),(0,x.jsxs)(E,{children:[`От свежих pet-проектов и продуктовой разработки до крупного `,(0,x.jsx)(`span`,{children:`e-commerce`}),`.`]})]})})}),e.map(e=>(0,x.jsx)(ct,{"aria-labelledby":`project-${e.id}-title`,$img:e.previewImage,children:(0,x.jsx)(S,{children:(0,x.jsx)(at,{headingId:`project-${e.id}-title`,project:e,updateProject:n})})},e.id))]})}var dt=[{id:`core`,title:`Основной стек`,items:[`React`,`Next.js`,`TypeScript / JS`,`HTML5`,`CSS3`]},{id:`state`,title:`Состояние и данные`,items:[`Redux Toolkit`,`TanStack Query`,`MobX`,`GraphQL`,`REST API`]},{id:`style`,title:`Стили и UI`,items:[`Figma`,`Адаптивная вёрстка`,`Styled-components`,`SCSS / LESS`,`CSS Modules`,`Tailwind`,`Bootstrap`,`MUI`]},{id:`quality`,title:`Качество и инструменты`,items:[`Git`,`Vite / Webpack`,`ESLint`,`Prettier`,`Storybook`,`Jest`,`React Testing Library`,`Docker`,`CI/CD`]},{id:`process`,title:`Процессы`,items:[`Jira`,`Agile/Scrum`,`Code Review`,`Postman`,`AI-ассистенты`]}],ft=c.span`
    ${({theme:e})=>a`
        display: inline-flex;
        align-items: center;
        padding: ${e.space[2]} ${e.space[3]};
        font-size: 0.875rem;
        font-weight: 500;
        background-color: ${e.colors.background};
        border: 1px solid ${e.colors.glassBorder};
        border-radius: ${e.radii.full};
        box-shadow: ${e.shadows.sm};
    `}
`,$=c.div`
    ${({theme:e})=>a`
        display: flex;
        position: relative;
        flex-direction: column;
        gap: ${e.space[3]};
        padding: ${e.space[4]};
        border-radius: ${e.radii.lg};
        background-color: ${e.colors.gray200};
        border: 1px solid ${e.colors.glassBorder};
        box-shadow: ${e.shadows.sm};
    `}
`,pt=c.div`
    ${({theme:e})=>a`
        display: flex;
        flex-wrap: wrap;
        gap: ${e.space[2]};
        z-index: 1;
    `}
`;function mt({label:e}){return(0,x.jsx)(ft,{children:e})}function ht({category:e}){return(0,x.jsxs)($,{children:[(0,x.jsx)(T,{as:`h2`,children:e.title}),(0,x.jsx)(pt,{children:e.items.map(e=>(0,x.jsx)(mt,{label:e},e))})]})}var gt=c.section`
    ${({theme:e})=>a`
        position: relative;
        padding: ${e.space[6]} 0;
        background: ${e.colors.background};
    `}
`,_t=c.div`
    ${({theme:e})=>a`
        display: grid;
        gap: ${e.space[4]};

        ${b.greaterThan(`md`)`
      grid-template-columns: repeat(2, minmax(0, 1fr));
    `}

        ${b.greaterThan(`lg`)`
      grid-template-columns: repeat(3, minmax(0, 1fr));
    `}
    `}
`,vt=c.div`
    ${({theme:e})=>a`
        max-width: 40rem;
        margin: 0 auto ${e.space[5]};
        text-align: center;
    `}
`;function yt(){return(0,x.jsx)(gt,{id:`skills`,children:(0,x.jsx)(S,{children:(0,x.jsxs)(P,{children:[(0,x.jsx)(vt,{children:(0,x.jsx)(w,{children:(0,x.jsx)(C,{as:`span`,$inline:!0,$alignItems:`center`,$gap:2,children:`Навыки`})})}),(0,x.jsx)(_t,{children:dt.map((e,t)=>(0,x.jsx)(ht,{category:e,num:t},e.id))})]})})})}var bt=c.main`
    ${({theme:e})=>a`
        min-height: 100vh;
        min-height: 100svh;
        background: ${e.colors.background};
    `}
`;function xt(){return(0,x.jsxs)(bt,{children:[(0,x.jsx)(Je,{}),(0,x.jsx)(ut,{}),(0,x.jsx)(yt,{}),(0,x.jsx)(we,{}),(0,x.jsx)(Re,{})]})}(0,se.createRoot)(document.getElementById(`root`)).render((0,x.jsx)(v.StrictMode,{children:(0,x.jsx)(()=>(0,x.jsx)(pe,{children:(0,x.jsx)(xt,{})}),{})}));