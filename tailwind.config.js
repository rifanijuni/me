module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,html}"
    ],
    theme: {
        extend: {
            colors: {
                'neon': '#00f0ff',
                'cyber': '#ff00aa',
                'matrix': '#00ff88',
                'void': '#0a0a0a',
                'glass': 'rgba(255, 255, 255, 0.1)',
                'dark-glass': 'rgba(0, 0, 0, 0.3)',
            },
            fontFamily: {
                'sans': ['"Inter"', 'sans-serif'],
                'mono': ['"Fira Code"', 'monospace'],
            },
            animation: {
                'morph': 'morph 8s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'gradient': 'gradient 8s linear infinite',
                'reveal': 'reveal 1.5s cubic-bezier(0.2, 1, 0.3, 1) forwards',
                'slide': 'slide 1s cubic-bezier(0.2, 1, 0.3, 1) forwards',
                'scale': 'scale 1s cubic-bezier(0.2, 1, 0.3, 1) forwards',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'text-gradient': 'textGradient 8s linear infinite',
                'spin-slow': 'spin 20s linear infinite',
                'bounce-slow': 'bounce 3s infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                // Removed typing and blink animations`
            },
            keyframes: {
                morph: {
                    '0%, 100%': { 
                        borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%',
                        transform: 'rotate(0deg) scale(1)'
                    },
                    '25%': { 
                        borderRadius: '30% 60% 70% 40%/50% 60% 30% 60%',
                        transform: 'rotate(90deg) scale(1.1)'
                    },
                    '50%': { 
                        borderRadius: '50% 50% 50% 50%/50% 50% 50% 50%',
                        transform: 'rotate(180deg) scale(0.9)'
                    },
                    '75%': { 
                        borderRadius: '70% 30% 50% 50%/40% 70% 60% 30%',
                        transform: 'rotate(270deg) scale(1.05)'
                    }
                },
                float: {
                    '0%, 100%': { 
                        transform: 'translateY(0) translateX(0) rotate(0deg)' 
                    },
                    '25%': { 
                        transform: 'translateY(-20px) translateX(10px) rotate(5deg)' 
                    },
                    '50%': { 
                        transform: 'translateY(-30px) translateX(-5px) rotate(-3deg)' 
                    },
                    '75%': { 
                        transform: 'translateY(-10px) translateX(-10px) rotate(3deg)' 
                    }
                },
                gradient: {
                    '0%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                    '100%': { backgroundPosition: '0% 50%' }
                },
                reveal: {
                    '0%': { transform: 'translateY(30px)', opacity: 0 },
                    '100%': { transform: 'translateY(0)', opacity: 1 }
                },
                slide: {
                    '0%': { transform: 'translateX(-30px)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 }
                },
                scale: {
                    '0%': { transform: 'scale(0.8)', opacity: 0 },
                    '100%': { transform: 'scale(1)', opacity: 1 }
                },
                textGradient: {
                    '0%, 100%': { 'background-position': '0% 50%' },
                    '50%': { 'background-position': '100% 50%' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' },
                    '100%': { boxShadow: '0 0 30px rgba(255, 0, 170, 0.8)' }
                },
            }
        }
    },
    plugins: [],
}