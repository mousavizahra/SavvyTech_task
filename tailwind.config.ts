import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",  
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['VazirFont', 'sans-serif'],
      },
      fontSize: {
        medium: ['16px', '24px'],
        bold: ['20px', '28px'],
      },
      fontWeight: {
        medium: '400',
        bold: '500',
      },
      colors: {
        primary: {
          900: '#000D1A',
          800: '#00172D',
          700: '#002140',
          600: '#002B53',
          500: '#003366',
          400: '#39638C',
          300: '#7293B2',
          200: '#ABC3D8',
          100: '#E5F2FF',
          DEFAULT: '#002140',
        },
        accent: {
          900: '#0F0B0B',
          800: '#3B3231',
          700: '#675957',
          600: '#93807D',
          500: '#BFA5A4',
          400: '#CCB8B7',
          300: '#D9CBCA',
          200: '#E6DEDD',
          100: '#F4F0F0',
          DEFAULT: '#BFA5A4',
        },
        dominant: {
          900: '#0B0B0E',
          800: '#33333A',
          700: '#5B5B66',
          600: '#838392',
          500: '#AAA9BC',
          400: '#BCBBCA',
          300: '#CECDD8',
          200: '#E0DFE6',
          100: '#F1F1F4',
          DEFAULT: '#3E4253',
        },
        danger: '#FF0000',
        switch: '#78788052',
        success: '#27ae60',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
