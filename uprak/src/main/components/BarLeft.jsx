import logo from "../../assets/pic/logo.png"
import home from "../../assets/pic/home.png"
import message from "../../assets/pic/message.png"
import notif from "../../assets/pic/notification.png"
import { useApp } from "../context/AppContext"
import { useTheme } from "../context/ThemeContext"

const navItems = [
  { id: "beranda", label: "Beranda", icon: home },
  { id: "pesan", label: "Pesan", icon: message },
  { id: "notifikasi", label: "Notifikasi", icon: notif },
  { id: "post", label: "Post", icon: home }
]

export default function BarKiri() {

  const { activeTab, setActiveTab, unreadNotifs, unreadMessages } = useApp()
  const { currentTheme, setCurrentTheme, themes } = useTheme()

  return (

    <div className="BarKiri flex flex-col justify-between xl:w-60 xl:h-127 ml-3 my-6 rounded-2xl" >

      <div>
        <img className="w-27 h-13 mx-auto mt-10 mb-4" src={logo} alt="" />

        <div>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="flex w-45 mx-auto my-4 items-center gap-5 rounded-2xl border-2 px-4 py-3 text-left transition-all duration-200 cursor-pointer"
              style={{
                position: "relative",
                borderColor: activeTab === item.id ? "var(--accent-color)" : "rgba(255,255,255,0.08)",
                background: activeTab === item.id ? "var(--accent-gradient)" : "rgba(255,255,255,0.02)",
                color: activeTab === item.id ? "#ffffff" : "var(--text-muted)",
                boxShadow: activeTab === item.id ? "0 0 12px var(--glow-color)" : "none",
              }}
              onMouseEnter={(e) => {
                if (activeTab !== item.id) {
                  e.currentTarget.style.borderColor = "var(--accent-color)"
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)"
                  e.currentTarget.style.color = "var(--text-color)"
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== item.id) {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)"
                  e.currentTarget.style.color = "var(--text-muted)"
                }
              }}
            >
              <img className="w-7 h-7" src={item.icon} alt={item.label + " icon"} />

              <span className="font-medium font-Lexend">{item.label}</span>

              {item.id === "notifikasi" && unreadNotifs > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: "linear-gradient(135deg, #f5576c 0%, #ff6f91 100%)",
                  color: "#fff",
                  fontSize: "10px",
                  fontWeight: "700",
                  fontFamily: "Lexend, sans-serif",
                  borderRadius: "10px",
                  minWidth: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 5px",
                  boxShadow: "0 2px 8px rgba(245,87,108,0.5)",
                }}>
                  {unreadNotifs > 9 ? "9+" : unreadNotifs}
                </span>
              )}

              {item.id === "pesan" && unreadMessages > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                  color: "#fff",
                  fontSize: "10px",
                  fontWeight: "700",
                  fontFamily: "Lexend, sans-serif",
                  borderRadius: "10px",
                  minWidth: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 5px",
                  boxShadow: "0 2px 8px rgba(79,172,254,0.5)",
                }}>
                  {unreadMessages > 9 ? "9+" : unreadMessages}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Switcher Widget */}
      <div style={{
        padding: "16px 20px",
        marginBottom: "20px",
        borderTop: "1px solid var(--border-color)",
        fontFamily: "Lexend, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <div style={{
          color: "var(--text-muted)",
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "1px",
          marginBottom: "12px",
          textTransform: "uppercase"
        }}>
          🎨 Pilihlah Tema
        </div>
        <div style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center"
        }}>
          {Object.values(themes).map((t) => (
            <button
              key={t.id}
              onClick={() => setCurrentTheme(t.id)}
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: t.preview,
                border: currentTheme === t.id ? "3px solid #ffffff" : "2px solid rgba(255,255,255,0.15)",
                cursor: "pointer",
                boxShadow: currentTheme === t.id ? `0 0 12px ${t.preview}` : "none",
                transform: currentTheme === t.id ? "scale(1.15)" : "scale(1)",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                outline: "none"
              }}
              title={t.name}
              onMouseEnter={(e) => {
                if (currentTheme !== t.id) {
                  e.currentTarget.style.transform = "scale(1.1)"
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"
                }
              }}
              onMouseLeave={(e) => {
                if (currentTheme !== t.id) {
                  e.currentTarget.style.transform = "scale(1)"
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"
                }
              }}
            />
          ))}
        </div>
        <div style={{
          fontSize: "11px",
          color: "var(--text-color)",
          marginTop: "10px",
          fontWeight: "600",
          opacity: 0.9,
          letterSpacing: "0.5px"
        }}>
          {themes[currentTheme].name}
        </div>
      </div>

    </div>

  )
}