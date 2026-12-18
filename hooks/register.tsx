import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// Near-future hacker HUD: black glass, signal yellow, cyan and red.
const { theme, problems } = makeColors({
  label: 'Neon HUD',
  only: 'dark',
  roles: { accent: '#f3e600', danger: '#ff003c', success: '#00f0a0', warning: '#ffb000', pro: '#00f0ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0a0c',
        'surface-1': '#101215',
        'surface-2': '#15181c',
        'surface-3': '#1b1f24',
        'text-primary': '#eefbff',
        'text-secondary': '#b9d4dc',
        'text-muted': '#8aa5ad',
      },
    },
  },
})

// A slow scene: grid, HUD brackets, a dim skyline and one scanline sweeping down.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.sweep { animation: sweep 14s linear infinite; }
@keyframes sweep { from { transform: translateY(-120px); } to { transform: translateY(1100px); } }
.blink { animation: blink 4s ease-in-out infinite; }
@keyframes blink { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.9; } }
.drift { animation: drift 30s linear infinite; }
@keyframes drift { from { transform: translateX(0); } to { transform: translateX(-80px); } }
</style>
<defs>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M40 0H0V40" fill="none" stroke="#f3e600" stroke-opacity="0.11" stroke-width="1"/>
</pattern>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
<rect width="4" height="1" fill="#ffffff" fill-opacity="0.025"/>
</pattern>
<radialGradient id="vig" cx="50%" cy="45%" r="75%">
<stop offset="0" stop-color="#0a0a0c" stop-opacity="0"/>
<stop offset="1" stop-color="#000000" stop-opacity="0.7"/>
</radialGradient>
<linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#00f0ff" stop-opacity="0"/>
<stop offset="0.5" stop-color="#00f0ff" stop-opacity="0.12"/>
<stop offset="1" stop-color="#00f0ff" stop-opacity="0"/>
</linearGradient>
<linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ff003c" stop-opacity="0"/>
<stop offset="1" stop-color="#ff003c" stop-opacity="0.3"/>
</linearGradient>
</defs>
<rect width="1600" height="1000" fill="#0a0a0c"/>
<rect width="1600" height="1000" fill="url(#grid)"/>
<rect y="640" width="1600" height="360" fill="url(#glow)"/>
<g class="drift">
<path d="M0 1000V820h60v-60h40v90h30V700h50v150h28v-80h44V640h36v200h24V760h52V620h20v-30h22v30h18v220h40V720h44v120h30V660h56v170h26V730h40v90h34V600h44v240h30V720h50v280zM1040 1000V780h50v-70h40v120h28V660h46v170h30V740h48V610h22v-26h20v26h20v230h36V700h52v140h28V680h50v-40h40v120h60v220z" fill="#06060a"/>
<g fill="#00f0ff" fill-opacity="0.55">
<rect x="186" y="720" width="6" height="4"/><rect x="200" y="760" width="6" height="4"/><rect x="420" y="650" width="6" height="4"/><rect x="434" y="700" width="6" height="4"/><rect x="1150" y="690" width="6" height="4"/><rect x="1400" y="720" width="6" height="4"/>
</g>
<g fill="#f3e600" fill-opacity="0.5">
<rect x="300" y="680" width="6" height="4"/><rect x="560" y="700" width="6" height="4"/><rect x="760" y="640" width="6" height="4"/><rect x="1270" y="650" width="6" height="4"/>
</g>
</g>
<g fill="none" stroke-width="3">
<path d="M40 110V40H110" stroke="#f3e600" stroke-opacity="0.7"/>
<path d="M1490 40H1560V110" stroke="#f3e600" stroke-opacity="0.7"/>
<path d="M40 890V960H110" stroke="#00f0ff" stroke-opacity="0.5"/>
<path d="M1490 960H1560V890" stroke="#00f0ff" stroke-opacity="0.5"/>
</g>
<g class="blink">
<rect x="130" y="52" width="10" height="10" fill="#ff003c"/>
</g>
<g fill="#f3e600" fill-opacity="0.35">
<rect x="150" y="54" width="120" height="6"/><rect x="280" y="54" width="40" height="6"/><rect x="1330" y="54" width="140" height="6"/>
</g>
<g class="sweep">
<rect y="0" width="1600" height="120" fill="url(#band)"/>
<rect y="60" width="1600" height="1" fill="#00f0ff" fill-opacity="0.18"/>
</g>
<rect width="1600" height="1000" fill="url(#scan)"/>
<rect width="1600" height="1000" fill="url(#vig)"/>
</svg>`

const STYLE: ThemeStyle = {
  Heading: { color: '#f3e600', fontFamily: ['mono'], letterSpacing: 1 },
  UserMessage: {
    color: '#0a0a0c',
    backgroundColor: '#f3e600',
    fontWeight: 'semibold',
    paddingX: 16,
    paddingY: 10,
    shadow: { y: 0, blur: 14, color: '#f3e60040' },
    fill: {
      vector: {
        viewBox: 48,
        slice: 16,
        paths: [{ d: 'M0 0H48V36L36 48H0Z', color: '#f3e600' }],
      },
    },
  },
  AssistantMessage: {
    color: '#eefbff',
    backgroundColor: '#111418',
    paddingX: 16,
    paddingY: 12,
    fill: {
      vector: {
        viewBox: 48,
        slice: 16,
        paths: [
          { d: 'M0 0H40L48 8V48H0Z', color: '#111418' },
          { d: 'M0.5 0.5H39.8L47.5 8.2V47.5H0.5Z', strokeWidth: 1, color: '#00f0ff66' },
          { d: 'M0 0H14V2H2V14H0Z', color: '#00f0ff' },
        ],
      },
    },
  },
  ToolUse: {
    color: '#00f0ff',
    fontFamily: ['code'],
    backgroundColor: '#0d181c',
    borderColor: '#00f0ff44',
    radius: 0,
    paddingX: 10,
  },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'neon-hud', glass: { blur: 8, tint: '#0a0a0c', opacity: 0.72 } },
  overrideColorScheme: 'dark',
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set({ ...BASE, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'neon-hud') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A dark hacker HUD grid with a slow cyan scanline over a dim city skyline" />
  })
}
