/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F7F6F1',
        surface: '#ffffff',
        'surface-2': '#EFECE3',
        line: '#E7E3D8',
        gold: '#141414',
        cyan: '#2727F2',
        'cyan-dim': 'rgba(76,79,242,0.10)',
        lime: '#DBDDFF',
        txt: '#161616',
        muted: '#6b6f76',
        'muted-2': '#9a9da3',
        wa: '#25d366',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '22px',
      },
      maxWidth: {
        wrap: '1180px',
      },
      boxShadow: {
        main: '0 20px 45px rgba(20,20,16,0.08)',
        lg: '0 30px 70px rgba(20,20,16,0.12)',
      },
    },
  },
  plugins: [],
}

