import { useEffect } from "react"
import { useApp, getInitials, getAvatarColor, formatTime } from "../../../context/AppContext"

export default function NotifikasiView() {

    const {
        notifications, markNotificationsRead, setActiveTab,
    } = useApp()

    // Mark all as read when viewing
    useEffect(() => {
        if (notifications.some(n => !n.read)) {
            const timer = setTimeout(() => {
                markNotificationsRead()
            }, 1500) // Mark read after 1.5s of viewing
            return () => clearTimeout(timer)
        }
    }, [notifications, markNotificationsRead])

    function getNotifIcon(type) {
        switch (type) {
            case "bot_chat": return "💬"
            case "welcome": return "🎉"
            default: return "🔔"
        }
    }

    function getNotifLabel(type) {
        switch (type) {
            case "bot_chat": return "mengirim pesan"
            case "welcome": return "menyapa kamu"
            default: return "notifikasi baru"
        }
    }

    function handleNotifClick(notif) {
        if (notif.type === "bot_chat" || notif.type === "welcome") {
            setActiveTab("pesan")
        }
    }

    return (
        <div className="Container xl:w-170 xl:h-108 mt-5 ml-10 border-2 rounded-2xl" style={{ overflowY: "auto" }}>
            <div style={{ padding: "16px" }}>

                {/* Header */}
                <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    marginBottom: "16px", paddingBottom: "12px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}>
                    <span style={{ color: "#fff", fontWeight: "700", fontSize: "16px", fontFamily: "Lexend" }}>
                        🔔 Notifikasi
                    </span>
                    <span style={{ color: "#8899a6", fontSize: "12px", fontFamily: "Lexend" }}>
                        {notifications.filter(n => !n.read).length} belum dibaca
                    </span>
                </div>

                {/* Info about even hour */}
                <div style={{
                    background: "rgba(102,126,234,0.1)", borderRadius: "12px",
                    padding: "10px 14px", marginBottom: "16px",
                    border: "1px solid rgba(102,126,234,0.2)",
                    display: "flex", alignItems: "center", gap: "8px",
                }}>
                    <span style={{ fontSize: "14px" }}>ℹ️</span>
                    <span style={{
                        color: "#a5b4fc", fontSize: "11px", fontFamily: "Lexend",
                    }}>
                        Bot yang kamu follow akan mengirim pesan otomatis setiap jam genap (00, 02, 04, ..., 22)
                    </span>
                </div>

                {/* Notification list */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {notifications.map(notif => (
                        <div
                            key={notif.id}
                            onClick={() => handleNotifClick(notif)}
                            className="postCard"
                            style={{
                                display: "flex", alignItems: "flex-start", gap: "12px",
                                padding: "14px 16px", borderRadius: "14px",
                                background: notif.read
                                    ? "rgba(255,255,255,0.03)"
                                    : "rgba(102,126,234,0.08)",
                                border: notif.read
                                    ? "1px solid rgba(255,255,255,0.04)"
                                    : "1px solid rgba(102,126,234,0.15)",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = notif.read
                                    ? "rgba(255,255,255,0.06)"
                                    : "rgba(102,126,234,0.12)"
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = notif.read
                                    ? "rgba(255,255,255,0.03)"
                                    : "rgba(102,126,234,0.08)"
                            }}
                        >
                            {/* Avatar */}
                            <div style={{ position: "relative", flexShrink: 0 }}>
                                <div style={{
                                    width: "42px", height: "42px", borderRadius: "50%",
                                    background: getAvatarColor(notif.fromUserId),
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "white", fontWeight: "700", fontSize: "13px", fontFamily: "Lexend",
                                }}>{getInitials(notif.fromUserName)}</div>
                                {/* Notification type icon */}
                                <div style={{
                                    position: "absolute", bottom: "-2px", right: "-2px",
                                    width: "20px", height: "20px", borderRadius: "50%",
                                    background: "#0f121e", display: "flex",
                                    alignItems: "center", justifyContent: "center",
                                    fontSize: "10px",
                                }}>{getNotifIcon(notif.type)}</div>
                            </div>

                            {/* Content */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ marginBottom: "4px" }}>
                                    <span style={{
                                        color: "#fff", fontWeight: "600", fontSize: "13px", fontFamily: "Lexend",
                                    }}>{notif.fromUserName}</span>
                                    <span style={{
                                        color: "#8899a6", fontSize: "12px", fontFamily: "Lexend", marginLeft: "6px",
                                    }}>{getNotifLabel(notif.type)}</span>
                                </div>
                                <p style={{
                                    color: "#c8d6e5", fontSize: "13px", fontFamily: "Lexend",
                                    margin: "0 0 4px 0", lineHeight: "1.4",
                                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                                }}>{notif.content}</p>
                                <span style={{
                                    color: "#657786", fontSize: "11px", fontFamily: "Lexend",
                                }}>{formatTime(notif.timestamp)}</span>
                            </div>

                            {/* Unread indicator */}
                            {!notif.read && (
                                <div style={{
                                    width: "8px", height: "8px", borderRadius: "50%",
                                    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                                    flexShrink: 0, marginTop: "6px",
                                    boxShadow: "0 0 8px rgba(79,172,254,0.5)",
                                }} />
                            )}
                        </div>
                    ))}

                    {notifications.length === 0 && (
                        <div style={{
                            textAlign: "center", padding: "40px",
                        }}>
                            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔔</div>
                            <h2 style={{
                                color: "#657786", fontFamily: "Lexend", fontSize: "16px", fontWeight: "600",
                            }}>Belum ada notifikasi</h2>
                            <p style={{
                                color: "#4a5568", fontFamily: "Lexend", fontSize: "13px", marginTop: "8px",
                            }}>Follow seseorang dan tunggu jam genap untuk menerima notifikasi bot!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
