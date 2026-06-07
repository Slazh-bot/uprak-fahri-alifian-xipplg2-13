import { useState } from "react"
import { useApp, formatTime } from "../../../context/AppContext"

export default function PostView() {

    const {
        myPosts, handleCreatePost, comments, likes, userLiked,
        handleComment, handleLike,
    } = useApp()

    const [postText, setPostText] = useState("")
    const [expandedComments, setExpandedComments] = useState({})
    const [commentInputs, setCommentInputs] = useState({})

    const charLimit = 280

    function submitPost() {
        if (!postText.trim()) return
        handleCreatePost(postText.trim())
        setPostText("")
    }

    function handleKeyDown(e) {
        if (e.key === "Enter" && e.ctrlKey) submitPost()
    }

    function toggleComments(postId) {
        setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }))
    }

    function submitComment(postId) {
        const text = (commentInputs[postId] || "").trim()
        if (!text) return
        handleComment(postId, text)
        setCommentInputs(prev => ({ ...prev, [postId]: "" }))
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
                        ✍️ Buat Post
                    </span>
                    <span style={{ color: "#8899a6", fontSize: "12px", fontFamily: "Lexend" }}>
                        {myPosts.length} post
                    </span>
                </div>

                {/* Create post area */}
                <div style={{
                    background: "rgba(255,255,255,0.04)", borderRadius: "16px",
                    padding: "16px", border: "1px solid rgba(255,255,255,0.08)",
                    marginBottom: "20px",
                }}>
                    <div style={{ display: "flex", gap: "12px" }}>
                        <div style={{
                            width: "42px", height: "42px", borderRadius: "50%",
                            background: "linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: "white", fontSize: "16px", flexShrink: 0,
                        }}>👤</div>
                        <div style={{ flex: 1 }}>
                            <textarea
                                placeholder="Apa yang sedang kamu pikirkan? ✨"
                                value={postText}
                                onChange={(e) => setPostText(e.target.value.substring(0, charLimit))}
                                onKeyDown={handleKeyDown}
                                rows={3}
                                style={{
                                    width: "100%", padding: "12px", borderRadius: "12px",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    background: "rgba(255,255,255,0.03)",
                                    color: "#fff", fontSize: "14px", fontFamily: "Lexend",
                                    outline: "none", resize: "none", lineHeight: "1.5",
                                    boxSizing: "border-box",
                                }}
                            />
                            <div style={{
                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                marginTop: "10px",
                            }}>
                                <span style={{
                                    fontSize: "11px", fontFamily: "Lexend",
                                    color: postText.length > charLimit * 0.9 ? "#f5576c" : "#657786",
                                }}>{postText.length}/{charLimit}</span>
                                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                    <span style={{ color: "#657786", fontSize: "11px", fontFamily: "Lexend" }}>
                                        Ctrl+Enter
                                    </span>
                                    <button
                                        onClick={submitPost}
                                        disabled={!postText.trim()}
                                        style={{
                                            padding: "8px 24px", borderRadius: "20px", border: "none",
                                            background: postText.trim()
                                                ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                                : "rgba(255,255,255,0.1)",
                                            color: postText.trim() ? "#fff" : "#657786",
                                            fontWeight: "700", fontSize: "13px", fontFamily: "Lexend",
                                            cursor: postText.trim() ? "pointer" : "not-allowed",
                                            transition: "all 0.25s ease",
                                            boxShadow: postText.trim() ? "0 2px 12px rgba(102,126,234,0.4)" : "none",
                                        }}
                                        onMouseEnter={(e) => {
                                            if (postText.trim()) {
                                                e.target.style.transform = "scale(1.05)"
                                                e.target.style.boxShadow = "0 4px 20px rgba(102,126,234,0.6)"
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = "scale(1)"
                                            e.target.style.boxShadow = postText.trim() ? "0 2px 12px rgba(102,126,234,0.4)" : "none"
                                        }}
                                    >Post</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Posts List */}
                {myPosts.length > 0 && (
                    <div style={{
                        marginBottom: "12px", paddingBottom: "8px",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                        <span style={{ color: "#8899a6", fontSize: "13px", fontFamily: "Lexend", fontWeight: "600" }}>
                            📋 Post Saya
                        </span>
                    </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {myPosts.map(post => {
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
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                                    <div style={{
                                        width: "36px", height: "36px", borderRadius: "50%",
                                        background: "linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white", fontSize: "14px", flexShrink: 0,
                                    }}>👤</div>
                                    <div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                            <span style={{ color: "#fff", fontWeight: "600", fontSize: "13px", fontFamily: "Lexend" }}>
                                                Anda
                                            </span>
                                            <span style={{
                                                fontSize: "9px", background: "linear-gradient(135deg, #ffd700, #ff8c00)",
                                                color: "#000", padding: "1px 6px", borderRadius: "8px",
                                                fontWeight: "700", fontFamily: "Lexend",
                                            }}>YOU</span>
                                        </div>
                                        <span style={{ color: "#657786", fontSize: "11px", fontFamily: "Lexend" }}>
                                            {formatTime(post.timestamp)}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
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
                                </div>

                                {/* Comments */}
                                {isExpanded && (
                                    <div style={{
                                        marginTop: "12px", paddingTop: "12px",
                                        borderTop: "1px solid rgba(255,255,255,0.05)",
                                    }}>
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
                                                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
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
                                                }}
                                            >Kirim</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}

                    {myPosts.length === 0 && (
                        <div style={{
                            textAlign: "center", padding: "30px", color: "#657786",
                            fontFamily: "Lexend", fontSize: "14px",
                        }}>
                            Belum ada post. Tulis sesuatu di atas! ✨
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
