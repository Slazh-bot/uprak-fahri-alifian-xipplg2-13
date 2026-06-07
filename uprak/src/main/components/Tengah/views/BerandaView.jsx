import { useState } from "react"
import { useApp, getInitials, getAvatarColor, formatTime } from "../../../context/AppContext"
import plus from "../../../../assets/pic/plus.png"

export default function BerandaView({ searchRef }) {

    const {
        allPosts, followedUsers, comments, likes, userLiked,
        handleComment, handleLike, handleUnfollow,
    } = useApp()

    const [expandedComments, setExpandedComments] = useState({})
    const [commentInputs, setCommentInputs] = useState({})

    function toggleComments(postId) {
        setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }))
    }

    function submitComment(postId) {
        const text = (commentInputs[postId] || "").trim()
        if (!text) return
        handleComment(postId, text)
        setCommentInputs(prev => ({ ...prev, [postId]: "" }))
    }

    if (followedUsers.length === 0 && allPosts.length === 0) {
        return (
            <div className="Container xl:w-170 xl:h-108 mt-5 bg-gray-500 ml-10 border-2 border-gray-400 rounded-2xl grid">
                <div className="my-auto mx-auto w-105">
                    <button className="plus w-10 h-10 ml-45 bg-amber-100" onClick={() => searchRef?.current?.focus()}>
                        <img src={plus} alt="" className="w-5 h-5 mx-auto my-auto" />
                    </button>
                    <h1 className="text-gray-600 font-bold font-Lexend">kamu belum memiliki teman/belum membuat post</h1>
                </div>
            </div>
        )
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
                    <span style={{ color: "#fff", fontWeight: "700", fontSize: "16px", fontFamily: "Lexend, sans-serif" }}>
                        📰 Timeline
                    </span>
                    <span style={{ color: "#8899a6", fontSize: "12px", fontFamily: "Lexend, sans-serif" }}>
                        Following {followedUsers.length} user{followedUsers.length !== 1 ? "s" : ""}
                    </span>
                </div>

                {/* Following chips */}
                {followedUsers.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                        {followedUsers.map(user => (
                            <div key={user.id} style={{
                                display: "flex", alignItems: "center", gap: "6px",
                                padding: "4px 12px 4px 4px", borderRadius: "20px",
                                background: "rgba(102,126,234,0.15)",
                                border: "1px solid rgba(102,126,234,0.3)",
                            }}>
                                <div style={{
                                    width: "24px", height: "24px", borderRadius: "50%",
                                    background: getAvatarColor(user.id),
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "white", fontWeight: "700", fontSize: "9px", fontFamily: "Lexend",
                                }}>{getInitials(user.name)}</div>
                                <span style={{ color: "#c8d6e5", fontSize: "12px", fontFamily: "Lexend", fontWeight: "500" }}>
                                    @{user.username.toLowerCase()}
                                </span>
                                <button
                                    onClick={() => handleUnfollow(user.id)}
                                    style={{
                                        background: "none", border: "none", color: "#8899a6",
                                        cursor: "pointer", fontSize: "14px", padding: "0 2px", lineHeight: "1",
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = "#ff4646"}
                                    onMouseLeave={(e) => e.target.style.color = "#8899a6"}
                                    title={`Unfollow ${user.name}`}
                                >✕</button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Posts */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {allPosts.map(post => {
                        const postComments = comments[post.id] || []
                        const likeCount = likes[post.id] || 0
                        const isLiked = userLiked.includes(post.id)
                        const isExpanded = expandedComments[post.id]

                        return (
                            <div key={post.id} className="postCard" style={{
                                background: "rgba(255,255,255,0.04)", borderRadius: "16px",
                                padding: "16px", border: "1px solid rgba(255,255,255,0.06)",
                                transition: "all 0.25s ease",
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = "rgba(255,255,255,0.07)"
                                    e.currentTarget.style.borderColor = "rgba(102,126,234,0.2)"
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "rgba(255,255,255,0.04)"
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"
                                }}
                            >
                                {/* Post header */}
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                                    <div style={{
                                        width: "38px", height: "38px", borderRadius: "50%",
                                        background: post.isBot ? getAvatarColor(post.userId) : "linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white", fontWeight: "700", fontSize: "12px", fontFamily: "Lexend",
                                        flexShrink: 0,
                                    }}>
                                        {post.isBot ? getInitials(post.userName) : "👤"}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                            <span style={{ color: "#fff", fontWeight: "600", fontSize: "13px", fontFamily: "Lexend" }}>
                                                {post.userName}
                                            </span>
                                            <span style={{ color: "#8899a6", fontSize: "12px", fontFamily: "Lexend" }}>
                                                @{(post.username || "me").toLowerCase()}
                                            </span>
                                            {!post.isBot && (
                                                <span style={{
                                                    fontSize: "9px", background: "linear-gradient(135deg, #ffd700, #ff8c00)",
                                                    color: "#000", padding: "1px 6px", borderRadius: "8px",
                                                    fontWeight: "700", fontFamily: "Lexend",
                                                }}>YOU</span>
                                            )}
                                        </div>
                                        <div style={{ color: "#657786", fontSize: "11px", fontFamily: "Lexend" }}>
                                            {post.company ? `${post.company} · ` : ""}{formatTime(post.timestamp)}
                                        </div>
                                    </div>
                                </div>

                                {/* Post content */}
                                <p style={{
                                    color: "#d1d5db", fontSize: "14px", fontFamily: "Lexend",
                                    lineHeight: "1.6", margin: "0 0 12px 0",
                                }}>{post.content}</p>

                                {/* Actions */}
                                <div style={{
                                    display: "flex", alignItems: "center", gap: "24px",
                                    paddingTop: "8px", borderTop: "1px solid rgba(255,255,255,0.05)",
                                }}>
                                    <button onClick={() => handleLike(post.id)} style={{
                                        background: "none", border: "none",
                                        color: isLiked ? "#f43f5e" : "#8899a6",
                                        fontSize: "12px", fontFamily: "Lexend", cursor: "pointer",
                                        display: "flex", alignItems: "center", gap: "5px",
                                        transition: "all 0.2s", padding: "4px 0",
                                    }}>
                                        {isLiked ? "❤️" : "🤍"} {likeCount}
                                    </button>
                                    <button onClick={() => toggleComments(post.id)} style={{
                                        background: "none", border: "none", color: "#8899a6",
                                        fontSize: "12px", fontFamily: "Lexend", cursor: "pointer",
                                        display: "flex", alignItems: "center", gap: "5px",
                                        transition: "color 0.2s", padding: "4px 0",
                                    }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = "#667eea"}
                                        onMouseLeave={(e) => e.currentTarget.style.color = "#8899a6"}
                                    >
                                        💬 {postComments.length}
                                    </button>
                                    <button style={{
                                        background: "none", border: "none", color: "#8899a6",
                                        fontSize: "12px", fontFamily: "Lexend", cursor: "pointer",
                                        display: "flex", alignItems: "center", gap: "5px",
                                        transition: "color 0.2s", padding: "4px 0",
                                    }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = "#43e97b"}
                                        onMouseLeave={(e) => e.currentTarget.style.color = "#8899a6"}
                                    >
                                        🔄 Share
                                    </button>
                                </div>

                                {/* Comments section */}
                                {isExpanded && (
                                    <div style={{
                                        marginTop: "12px", paddingTop: "12px",
                                        borderTop: "1px solid rgba(255,255,255,0.05)",
                                    }}>
                                        {/* Existing comments */}
                                        {postComments.map(cmt => (
                                            <div key={cmt.id} style={{
                                                display: "flex", gap: "8px", marginBottom: "10px",
                                                padding: "8px 12px", borderRadius: "12px",
                                                background: "rgba(255,255,255,0.03)",
                                            }}>
                                                <div style={{
                                                    width: "28px", height: "28px", borderRadius: "50%",
                                                    background: "linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)",
                                                    display: "flex", alignItems: "center", justifyContent: "center",
                                                    color: "white", fontSize: "10px", flexShrink: 0,
                                                }}>👤</div>
                                                <div>
                                                    <div style={{
                                                        display: "flex", alignItems: "center", gap: "6px",
                                                    }}>
                                                        <span style={{ color: "#fff", fontWeight: "600", fontSize: "12px", fontFamily: "Lexend" }}>
                                                            {cmt.userName}
                                                        </span>
                                                        <span style={{ color: "#657786", fontSize: "10px", fontFamily: "Lexend" }}>
                                                            {formatTime(cmt.timestamp)}
                                                        </span>
                                                    </div>
                                                    <p style={{ color: "#c8d6e5", fontSize: "13px", fontFamily: "Lexend", margin: "2px 0 0 0" }}>
                                                        {cmt.content}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Comment input */}
                                        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                                            <input
                                                type="text"
                                                placeholder="Tulis komentar..."
                                                value={commentInputs[post.id] || ""}
                                                onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                                                onKeyDown={(e) => { if (e.key === "Enter") submitComment(post.id) }}
                                                style={{
                                                    flex: 1, padding: "8px 14px", borderRadius: "20px",
                                                    border: "1px solid rgba(255,255,255,0.1)",
                                                    background: "rgba(255,255,255,0.05)",
                                                    color: "#fff", fontSize: "13px", fontFamily: "Lexend",
                                                    outline: "none",
                                                }}
                                            />
                                            <button
                                                onClick={() => submitComment(post.id)}
                                                style={{
                                                    padding: "8px 16px", borderRadius: "20px", border: "none",
                                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                    color: "#fff", fontWeight: "600", fontSize: "12px",
                                                    fontFamily: "Lexend", cursor: "pointer",
                                                    transition: "transform 0.2s",
                                                }}
                                                onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                                                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                                            >Kirim</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}

                    {allPosts.length === 0 && (
                        <div style={{
                            textAlign: "center", padding: "40px", color: "#657786",
                            fontFamily: "Lexend", fontSize: "14px",
                        }}>
                            Belum ada postingan. Buat post pertamamu! ✨
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
