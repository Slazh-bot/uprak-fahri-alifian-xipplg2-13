import { useState, useEffect, useRef } from "react"
import { useApp, getInitials, getAvatarColor, formatTime } from "../../../context/AppContext"

export default function PesanView() {

    const {
        followedUsers, messages,
        handleSendMessage, markMessagesRead,
    } = useApp()

    const [selectedBot, setSelectedBot] = useState(null)
    const [inputMsg, setInputMsg] = useState("")
    const chatEndRef = useRef(null)

    // Auto-select first followed user if none selected
    useEffect(() => {
        if (!selectedBot && followedUsers.length > 0) {
            setSelectedBot(followedUsers[0])
        }
        // If selected bot is unfollowed, reset
        if (selectedBot && !followedUsers.find(u => u.id === selectedBot.id)) {
            setSelectedBot(followedUsers[0] || null)
        }
    }, [followedUsers, selectedBot])

    // Mark messages as read when viewing
    useEffect(() => {
        if (selectedBot) {
            markMessagesRead(String(selectedBot.id))
        }
    }, [selectedBot, messages, markMessagesRead])

    // Auto-scroll to bottom of chat
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [selectedBot, messages])

    function sendMsg() {
        if (!inputMsg.trim() || !selectedBot) return
        handleSendMessage(String(selectedBot.id), inputMsg.trim())
        setInputMsg("")
    }

    const botMessages = selectedBot ? (messages[String(selectedBot.id)] || []) : []

    // Get unread count per bot
    function getUnreadCount(botId) {
        const msgs = messages[String(botId)] || []
        return msgs.filter(m => m.fromBot && !m.read).length
    }

    if (followedUsers.length === 0) {
        return (
            <div className="Container xl:w-170 xl:h-108 mt-5 ml-10 border-2 rounded-2xl grid">
                <div style={{
                    margin: "auto", textAlign: "center", padding: "40px",
                }}>
                    <div style={{ fontSize: "48px", marginBottom: "16px" }}>💬</div>
                    <h2 style={{
                        color: "#657786", fontFamily: "Lexend", fontSize: "16px", fontWeight: "600",
                    }}>Belum ada pesan</h2>
                    <p style={{
                        color: "#4a5568", fontFamily: "Lexend", fontSize: "13px", marginTop: "8px",
                    }}>Follow seseorang untuk mulai menerima pesan!</p>
                </div>
            </div>
        )
    }

    return (
        <div className="Container xl:w-170 xl:h-108 mt-5 ml-10 border-2 rounded-2xl" style={{
            display: "flex", overflow: "hidden",
        }}>

            {/* Contact List - Left Panel */}
            <div style={{
                width: "200px", borderRight: "1px solid rgba(255,255,255,0.08)",
                overflowY: "auto", flexShrink: 0,
            }}>
                <div style={{
                    padding: "16px 14px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}>
                    <span style={{
                        color: "#fff", fontWeight: "700", fontSize: "14px", fontFamily: "Lexend",
                    }}>💬 Pesan</span>
                </div>

                {followedUsers.map(user => {
                    const isActive = selectedBot?.id === user.id
                    const lastMsg = (messages[String(user.id)] || []).slice(-1)[0]
                    const unread = getUnreadCount(user.id)

                    return (
                        <button
                            key={user.id}
                            onClick={() => setSelectedBot(user)}
                            style={{
                                width: "100%", padding: "12px 14px", border: "none",
                                background: isActive ? "rgba(102,126,234,0.15)" : "transparent",
                                cursor: "pointer", display: "flex", alignItems: "center",
                                gap: "10px", textAlign: "left",
                                borderBottom: "1px solid rgba(255,255,255,0.04)",
                                transition: "background 0.2s",
                                position: "relative",
                            }}
                            onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.05)" }}
                            onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent" }}
                        >
                            <div style={{
                                width: "36px", height: "36px", borderRadius: "50%",
                                background: getAvatarColor(user.id),
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: "white", fontWeight: "700", fontSize: "11px", fontFamily: "Lexend",
                                flexShrink: 0,
                            }}>{getInitials(user.name)}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{
                                    color: "#fff", fontWeight: "600", fontSize: "12px",
                                    fontFamily: "Lexend", whiteSpace: "nowrap",
                                    overflow: "hidden", textOverflow: "ellipsis",
                                }}>{user.name.split(" ")[0]}</div>
                                {lastMsg && (
                                    <div style={{
                                        color: "#657786", fontSize: "10px", fontFamily: "Lexend",
                                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                                    }}>{lastMsg.content.substring(0, 25)}...</div>
                                )}
                            </div>
                            {unread > 0 && (
                                <span style={{
                                    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                                    color: "#fff", fontSize: "9px", fontWeight: "700",
                                    borderRadius: "8px", minWidth: "16px", height: "16px",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    padding: "0 4px",
                                }}>{unread}</span>
                            )}
                        </button>
                    )
                })}
            </div>

            {/* Chat Area - Right Panel */}
            <div style={{
                flex: 1, display: "flex", flexDirection: "column",
            }}>
                {selectedBot ? (
                    <>
                        {/* Chat header */}
                        <div style={{
                            padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)",
                            display: "flex", alignItems: "center", gap: "10px",
                        }}>
                            <div style={{
                                width: "34px", height: "34px", borderRadius: "50%",
                                background: getAvatarColor(selectedBot.id),
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: "white", fontWeight: "700", fontSize: "11px", fontFamily: "Lexend",
                            }}>{getInitials(selectedBot.name)}</div>
                            <div>
                                <div style={{ color: "#fff", fontWeight: "600", fontSize: "14px", fontFamily: "Lexend" }}>
                                    {selectedBot.name}
                                </div>
                                <div style={{ color: "#8899a6", fontSize: "11px", fontFamily: "Lexend" }}>
                                    @{selectedBot.username.toLowerCase()} · {selectedBot.company?.name || ""}
                                </div>
                            </div>
                        </div>

                        {/* Messages */}
                        <div style={{
                            flex: 1, overflowY: "auto", padding: "16px",
                            display: "flex", flexDirection: "column", gap: "8px",
                        }}>
                            {botMessages.length === 0 && (
                                <div style={{
                                    textAlign: "center", color: "#657786", fontFamily: "Lexend",
                                    fontSize: "13px", marginTop: "40px",
                                }}>Belum ada pesan dengan {selectedBot.name.split(" ")[0]}</div>
                            )}
                            {botMessages.map(msg => (
                                <div key={msg.id} style={{
                                    display: "flex",
                                    justifyContent: msg.fromBot ? "flex-start" : "flex-end",
                                    animation: "postFadeIn 0.2s ease-out",
                                }}>
                                    <div style={{
                                        maxWidth: "75%", padding: "10px 14px", borderRadius: "16px",
                                        background: msg.fromBot
                                            ? "rgba(255,255,255,0.08)"
                                            : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                        borderBottomLeftRadius: msg.fromBot ? "4px" : "16px",
                                        borderBottomRightRadius: msg.fromBot ? "16px" : "4px",
                                    }}>
                                        <p style={{
                                            color: "#fff", fontSize: "13px", fontFamily: "Lexend",
                                            margin: 0, lineHeight: "1.5",
                                        }}>{msg.content}</p>
                                        <span style={{
                                            color: msg.fromBot ? "#657786" : "rgba(255,255,255,0.6)",
                                            fontSize: "10px", fontFamily: "Lexend",
                                            display: "block", marginTop: "4px",
                                            textAlign: msg.fromBot ? "left" : "right",
                                        }}>{formatTime(msg.timestamp)}</span>
                                    </div>
                                </div>
                            ))}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Message input */}
                        <div style={{
                            padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.08)",
                            display: "flex", gap: "8px",
                        }}>
                            <input
                                type="text"
                                placeholder="Ketik pesan..."
                                value={inputMsg}
                                onChange={(e) => setInputMsg(e.target.value)}
                                onKeyDown={(e) => { if (e.key === "Enter") sendMsg() }}
                                style={{
                                    flex: 1, padding: "10px 16px", borderRadius: "24px",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    background: "rgba(255,255,255,0.05)",
                                    color: "#fff", fontSize: "13px", fontFamily: "Lexend",
                                    outline: "none",
                                }}
                            />
                            <button
                                onClick={sendMsg}
                                style={{
                                    padding: "10px 20px", borderRadius: "24px", border: "none",
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    color: "#fff", fontWeight: "700", fontSize: "13px",
                                    fontFamily: "Lexend", cursor: "pointer",
                                    transition: "transform 0.2s, box-shadow 0.2s",
                                    boxShadow: "0 2px 12px rgba(102,126,234,0.3)",
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = "scale(1.05)"
                                    e.target.style.boxShadow = "0 4px 20px rgba(102,126,234,0.5)"
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = "scale(1)"
                                    e.target.style.boxShadow = "0 2px 12px rgba(102,126,234,0.3)"
                                }}
                            >Kirim</button>
                        </div>
                    </>
                ) : (
                    <div style={{
                        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#657786", fontFamily: "Lexend", fontSize: "14px",
                    }}>Pilih kontak untuk mulai chat</div>
                )}
            </div>
        </div>
    )
}
