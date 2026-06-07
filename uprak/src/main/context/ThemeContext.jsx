import { createContext, useContext, useState, useEffect } from "react"

const ThemeContext = createContext()

export const THEMES = {
    space: {
        id: "space",
        name: "Deep Space",
        preview: "#667eea",
        colors: {
            "--app-bg": "#02040D",
            "--card-bg": "#050814",
            "--container-bg": "#070b0e",
            "--border-color": "rgba(98, 98, 98, 0.185)",
            "--shadow-color": "rgba(30, 53, 255, 0.24)",
            "--accent-color": "#667eea",
            "--accent-gradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            "--text-color": "#ffffff",
            "--text-muted": "#8899a6",
            "--glow-color": "rgba(102, 126, 234, 0.4)"
        }
    },
    cyberpunk: {
        id: "cyberpunk",
        name: "Neon Cyberpunk",
        preview: "#ff007f",
        colors: {
            "--app-bg": "#0a0412",
            "--card-bg": "#120524",
            "--container-bg": "#15072a",
            "--border-color": "rgba(255, 0, 128, 0.25)",
            "--shadow-color": "rgba(255, 0, 128, 0.35)",
            "--accent-color": "#ff007f",
            "--accent-gradient": "linear-gradient(135deg, #ff007f 0%, #7928ca 100%)",
            "--text-color": "#ffffff",
            "--text-muted": "#a78bfa",
            "--glow-color": "rgba(255, 0, 127, 0.5)"
        }
    },
    emerald: {
        id: "emerald",
        name: "Emerald Forest",
        preview: "#10b981",
        colors: {
            "--app-bg": "#010705",
            "--card-bg": "#031611",
            "--container-bg": "#051d17",
            "--border-color": "rgba(16, 185, 129, 0.25)",
            "--shadow-color": "rgba(16, 185, 129, 0.3)",
            "--accent-color": "#10b981",
            "--accent-gradient": "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            "--text-color": "#ffffff",
            "--text-muted": "#a7f3d0",
            "--glow-color": "rgba(16, 185, 129, 0.4)"
        }
    },
    sunset: {
        id: "sunset",
        name: "Solar Flare",
        preview: "#f97316",
        colors: {
            "--app-bg": "#0d0202",
            "--card-bg": "#1b0505",
            "--container-bg": "#220707",
            "--border-color": "rgba(249, 115, 22, 0.3)",
            "--shadow-color": "rgba(249, 115, 22, 0.4)",
            "--accent-color": "#f97316",
            "--accent-gradient": "linear-gradient(135deg, #f97316 0%, #ec4899 100%)",
            "--text-color": "#ffffff",
            "--text-muted": "#fbcfe8",
            "--glow-color": "rgba(249, 115, 22, 0.5)"
        }
    }
}

const STORAGE_KEY = "uprak_theme"

export function ThemeProvider({ children }) {
    const [currentTheme, setCurrentTheme] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY)
            return saved && THEMES[saved] ? saved : "space"
        } catch {
            return "space"
        }
    })

    useEffect(() => {
        const themeConfig = THEMES[currentTheme]
        if (!themeConfig) return

        // Apply theme color properties as CSS variables to root element
        const root = document.documentElement
        Object.entries(themeConfig.colors).forEach(([key, val]) => {
            root.style.setProperty(key, val)
        })

        try {
            localStorage.setItem(STORAGE_KEY, currentTheme)
        } catch (e) {
            console.error("Failed to save theme to localStorage:", e)
        }
    }, [currentTheme])

    return (
        <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, themes: THEMES }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider")
    }
    return context
}
