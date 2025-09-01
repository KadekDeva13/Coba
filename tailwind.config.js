/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  safelist: [
    'animate-room-in-next','animate-room-out-next','animate-room-in-prev','animate-room-out-prev',
    'animate-title-in-next','animate-title-out-next','animate-title-in-prev','animate-title-out-prev',
    'animate-underline-grow','animate-kenburns-soft',
  ],
  theme: {
    extend: {
      keyframes: {
        'title-in-next': {
          '0%':  { opacity: '0', transform: 'translateX(calc(-50% + 24px))', filter: 'blur(2px)', letterSpacing: '.04em' },
          '100%':{ opacity: '1', transform: 'translateX(-50%)',              filter: 'blur(0)',    letterSpacing: '.02em' },
        },
        'title-out-next': {
          '0%':  { opacity: '1', transform: 'translateX(-50%)',              filter: 'blur(0)' },
          '100%':{ opacity: '0', transform: 'translateX(calc(-50% - 24px))', filter: 'blur(2px)' },
        },
        'title-in-prev': {
          '0%':  { opacity: '0', transform: 'translateX(calc(-50% - 24px))', filter: 'blur(2px)', letterSpacing: '.04em' },
          '100%':{ opacity: '1', transform: 'translateX(-50%)',              filter: 'blur(0)',    letterSpacing: '.02em' },
        },
        'title-out-prev': {
          '0%':  { opacity: '1', transform: 'translateX(-50%)',              filter: 'blur(0)' },
          '100%':{ opacity: '0', transform: 'translateX(calc(-50% + 24px))', filter: 'blur(2px)' },
        },
        'underline-grow': {
          '0%':   { transform: 'translateX(-50%) scaleX(0)', opacity: '0' },
          '100%': { transform: 'translateX(-50%) scaleX(1)', opacity: '1' },
        },
        'kenburns-soft': {
          '0%':   { transform: 'scale(1) translateZ(0)' },
          '100%': { transform: 'scale(1.04) translateZ(0)' },
        },

        roomInNext: {
          '0%':   { opacity: '0', transform: 'translateX(28px) scale(.98)', filter: 'brightness(.95)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)',      filter: 'brightness(1)'  },
        },
        roomOutNext: {
          '0%':   { opacity: '1', transform: 'translateX(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateX(-28px) scale(.98)' },
        },
        roomInPrev: {
          '0%':   { opacity: '0', transform: 'translateX(-28px) scale(.98)', filter: 'brightness(.95)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)',       filter: 'brightness(1)'  },
        },
        roomOutPrev: {
          '0%':   { opacity: '1', transform: 'translateX(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateX(28px) scale(.98)' },
        },
      },
      animation: {
        'title-in-next':  'title-in-next .45s cubic-bezier(.2,.7,.2,1) both',
        'title-out-next': 'title-out-next .32s ease both',
        'title-in-prev':  'title-in-prev .45s cubic-bezier(.2,.7,.2,1) both',
        'title-out-prev': 'title-out-prev .32s ease both',
        'underline-grow': 'underline-grow .45s ease-out .08s both',
        'kenburns-soft':  'kenburns-soft 6s ease-out both',

        'room-in-next':   'roomInNext .5s cubic-bezier(.2,.7,.2,1) both',
        'room-out-next':  'roomOutNext .35s ease both',
        'room-in-prev':   'roomInPrev .5s cubic-bezier(.2,.7,.2,1) both',
        'room-out-prev':  'roomOutPrev .35s ease both',
      },
    },
  },
  plugins: [],
}
