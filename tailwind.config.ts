import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // Dark GitHub Colors
        background: '#0d1117',
        foreground: '#c9d1d9',
        card: '#161b22',
        'card-foreground': '#c9d1d9',
        popover: '#161b22',
        'popover-foreground': '#c9d1d9',
        primary: '#58a6ff',
        'primary-foreground': '#ffffff',
        secondary: '#21262d',
        'secondary-foreground': '#c9d1d9',
        muted: '#21262d',
        'muted-foreground': '#8b949e',
        accent: '#1f2937',
        'accent-foreground': '#58a6ff',
        destructive: '#f85149',
        'destructive-foreground': '#ffffff',
        border: '#30363d',
        input: '#21262d',
        ring: '#58a6ff',
        chart: {
          '1': '#58a6ff',
          '2': '#3fb950',
          '3': '#d29922',
          '4': '#f85149',
          '5': '#a371f7'
        },
        sidebar: {
          DEFAULT: '#161b22',
          foreground: '#c9d1d9',
          primary: '#58a6ff',
          'primary-foreground': '#ffffff',
          accent: '#21262d',
          'accent-foreground': '#58a6ff',
          border: '#30363d',
          ring: '#58a6ff'
        },
        // Additional Dark GitHub colors
        github: {
          black: '#0d1117',
          white: '#ffffff',
          gray: {
            '50': '#f0f6fc',
            '100': '#c9d1d9',
            '200': '#b1bac4',
            '300': '#8b949e',
            '400': '#6e7681',
            '500': '#484f58',
            '600': '#30363d',
            '700': '#21262d',
            '800': '#161b22',
            '900': '#0d1117'
          },
          blue: {
            '50': '#cae8ff',
            '100': '#a5d6ff',
            '200': '#79c0ff',
            '300': '#58a6ff',
            '400': '#388bfd',
            '500': '#1f6feb',
            '600': '#1158c7',
            '700': '#0d419d',
            '800': '#0c2e6b',
            '900': '#051d4d'
          },
          green: {
            '50': '#d2fedb',
            '100': '#a2f2b1',
            '200': '#7ee787',
            '300': '#56d364',
            '400': '#3fb950',
            '500': '#2ea043',
            '600': '#238636',
            '700': '#196c2e',
            '800': '#0f5323',
            '900': '#04260f'
          },
          red: {
            '50': '#ffdce5',
            '100': '#ffc1c9',
            '200': '#ffa198',
            '300': '#ff7b72',
            '400': '#f85149',
            '500': '#da3633',
            '600': '#b62324',
            '700': '#8e1519',
            '800': '#67060c',
            '900': '#490202'
          }
        }
      },
      borderRadius: {
        lg: '6px',
        md: '4px',
        sm: '2px'
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif', 'Apple Color Emoji', 'Segoe UI Emoji'],
        mono: ['SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', 'monospace']
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
