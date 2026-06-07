import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react"

const AppContext = createContext()

// localStorage keys
const SK = {
    followedUsers: "uprak_followedUsers",
    myPosts: "uprak_myPosts",
    comments: "uprak_comments",
    likes: "uprak_likes",
    userLiked: "uprak_userLiked",
    messages: "uprak_messages",
    notifications: "uprak_notifications",
    lastNotifHour: "uprak_lastNotifHour",
}

function load(key, fallback) {
    try {
        const v = localStorage.getItem(key)
        return v ? JSON.parse(v) : fallback
    } catch { return fallback }
}

function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)) }
    catch (e) { console.error("localStorage save error:", e) }
}

// Helper functions
export function getInitials(name) {
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
}

export function getAvatarColor(id) {
    const colors = [
        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
        "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
        "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
        "linear-gradient(135deg, #f5576c 0%, #ff6f91 100%)",
        "linear-gradient(135deg, #4facfe 0%, #6dd5fa 100%)",
    ]
    return colors[((id || 1) - 1) % colors.length]
}

export function formatTime(isoString) {
    const diff = Date.now() - new Date(isoString).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return "baru saja"
    if (mins < 60) return `${mins}m lalu`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}j lalu`
    const days = Math.floor(hrs / 24)
    return `${days}h lalu`
}

// Random bot chat messages
const BOT_CHAT_MESSAGES = [
    "Halo! Apa kabar hari ini? 😊",
    "Lagi ngapain nih? 🤔",
    "Udah makan belum? Jangan lupa makan ya! 🍕",
    "Cuaca hari ini gimana di tempatmu? ☀️",
    "Semangat ya! Kamu pasti bisa! 💪",
    "Ada project baru gak? Share dong! 🚀",
    "Jangan lupa istirahat ya, jangan kebanyakan ngoding 😄",
    "Weekend nanti mau ngapain? 🎉",
    "Baru aja nemu bug yang aneh banget 🐛",
    "Coding sambil dengerin musik itu the best! 🎵",
    "Udah push code hari ini? 😂",
    "Hai! Lagi online ya? Chat yuk! 💬",
    "Tips: selalu backup data penting! 💾",
    "Besok mau collab project gak? 🤝",
    "Lagi belajar framework baru nih, seru! 📚",
    "Mau sharing tips coding gak? 🧑‍💻",
    "Jangan lupa commit sebelum pulang! 🏠",
    "Kopi dulu biar fokus ☕",
    "Hari ini produktif banget gak? 📈",
    "Yuk bikin project bareng! 🎯",
]

// Post templates for bot posts
const POST_TEMPLATES = [
    "Hari ini cuaca sangat cerah! ☀️ Semoga hari kalian menyenangkan.",
    "Baru saja selesai ngoding project baru 💻 React memang keren!",
    "Makan siang dulu guys 🍜 Jangan lupa istirahat ya!",
    "Weekend vibes 🎶 Dengerin musik sambil santai.",
    "Tips coding: Jangan lupa commit sebelum pulang! 😂",
    "Baru belajar hal baru hari ini 📚 Never stop learning!",
    "Kopi dulu biar semangat ☕ Siapa yang suka kopi juga?",
    "Sunset hari ini bagus banget 🌅 Nature is beautiful.",
    "Selesai workout 💪 Jaga kesehatan itu penting!",
    "Sharing is caring ❤️ Bantu sesama developer ya.",
    "Deploy berhasil tanpa bug! 🎉 Rasanya lega banget.",
    "Lagi explore tempat baru 🗺️ Adventure awaits!",
    "Debugging itu seni 🎨 Butuh kesabaran dan kreativitas.",
    "Akhirnya selesai juga project yang kemarin 🥳",
    "Siapa yang suka dark mode? 🌙 Mata jadi lebih nyaman!",
]

// Welcome messages when following
const WELCOME_MESSAGES = [
    "Halo! Terima kasih sudah follow aku! 🎉 Senang berkenalan denganmu!",
    "Hey! Makasih ya udah follow! 😊 Semoga kita bisa sering ngobrol!",
    "Wah ada teman baru! 🥳 Terima kasih sudah follow, salam kenal!",
]


export function AppProvider({ children }) {
    // API data
    const [users, setUsers] = useState([])

    // Navigation
    const [activeTab, setActiveTab] = useState("beranda")

    // Persisted state (lazy init from localStorage)
    const [followedUsers, setFollowedUsers] = useState(() => load(SK.followedUsers, []))
    const [myPosts, setMyPosts] = useState(() => load(SK.myPosts, []))
    const [comments, setComments] = useState(() => load(SK.comments, {}))
    const [likes, setLikes] = useState(() => load(SK.likes, {}))
    const [userLiked, setUserLiked] = useState(() => load(SK.userLiked, []))
    const [messages, setMessages] = useState(() => load(SK.messages, {}))
    const [notifications, setNotifications] = useState(() => load(SK.notifications, []))

    // Bot posts (generated, not persisted)
    const [botPosts, setBotPosts] = useState([])

    // Unread counts
    const unreadNotifs = notifications.filter(n => !n.read).length
    const unreadMessages = Object.values(messages).reduce((sum, msgs) => {
        return sum + msgs.filter(m => m.fromBot && !m.read).length
    }, 0)

    // ---- Fetch users from API ----
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(r => r.json())
            .then(d => setUsers(d))
            .catch(e => console.error("Fetch users error:", e))
    }, [])

    // ---- Persist to localStorage ----
    useEffect(() => save(SK.followedUsers, followedUsers), [followedUsers])
    useEffect(() => save(SK.myPosts, myPosts), [myPosts])
    useEffect(() => save(SK.comments, comments), [comments])
    useEffect(() => save(SK.likes, likes), [likes])
    useEffect(() => save(SK.userLiked, userLiked), [userLiked])
    useEffect(() => save(SK.messages, messages), [messages])
    useEffect(() => save(SK.notifications, notifications), [notifications])

    // ---- Generate bot posts when followedUsers change ----
    useEffect(() => {
        if (followedUsers.length === 0) {
            setBotPosts([])
            return
        }
        const posts = []
        followedUsers.forEach((user, idx) => {
            const count = 2 + (idx % 2) // 2-3 posts per bot
            for (let i = 0; i < count; i++) {
                const tIdx = (idx * 3 + i) % POST_TEMPLATES.length
                const hoursAgo = Math.floor(Math.random() * 47) + 1
                posts.push({
                    id: `bot-${user.id}-${i}`,
                    userId: user.id,
                    userName: user.name,
                    username: user.username,
                    company: user.company?.name || "",
                    content: POST_TEMPLATES[tIdx],
                    timestamp: new Date(Date.now() - hoursAgo * 3600000).toISOString(),
                    isBot: true,
                })
            }
        })
        setBotPosts(posts)
    }, [followedUsers])

    // ---- Even-hour bot notification timer ----
    const followedRef = useRef(followedUsers)
    followedRef.current = followedUsers

    useEffect(() => {
        const check = () => {
            const fu = followedRef.current
            if (fu.length === 0) return

            const now = new Date()
            const hour = now.getHours()
            if (hour % 2 === 0) {
                const last = load(SK.lastNotifHour, -1)
                if (last !== hour) {
                    // Pick 1-2 random followed bots
                    const count = Math.min(fu.length, 1 + Math.floor(Math.random() * 2))
                    const shuffled = [...fu].sort(() => Math.random() - 0.5)
                    const chosen = shuffled.slice(0, count)

                    const newNotifs = []
                    const newMsgs = {}

                    chosen.forEach(bot => {
                        const msg = BOT_CHAT_MESSAGES[Math.floor(Math.random() * BOT_CHAT_MESSAGES.length)]
                        const ts = now.toISOString()

                        // Add notification
                        newNotifs.push({
                            id: `notif-${bot.id}-${Date.now()}-${Math.random()}`,
                            type: "bot_chat",
                            fromUserId: bot.id,
                            fromUserName: bot.name,
                            fromUsername: bot.username,
                            content: msg,
                            timestamp: ts,
                            read: false,
                        })

                        // Add message
                        const botId = String(bot.id)
                        if (!newMsgs[botId]) newMsgs[botId] = []
                        newMsgs[botId].push({
                            id: `msg-${bot.id}-${Date.now()}-${Math.random()}`,
                            fromBot: true,
                            content: msg,
                            timestamp: ts,
                            read: false,
                        })
                    })

                    // Update state
                    setNotifications(prev => [...newNotifs, ...prev])
                    setMessages(prev => {
                        const updated = { ...prev }
                        for (const [botId, msgs] of Object.entries(newMsgs)) {
                            updated[botId] = [...(updated[botId] || []), ...msgs]
                        }
                        return updated
                    })

                    save(SK.lastNotifHour, hour)
                }
            }
        }

        check()
        const interval = setInterval(check, 60000)
        return () => clearInterval(interval)
    }, [])

    // ---- Handlers ----

    const handleFollow = useCallback((user) => {
        setFollowedUsers(prev => {
            if (prev.find(u => u.id === user.id)) return prev
            return [...prev, user]
        })

        // Welcome message
        const welcomeMsg = WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)]
        const ts = new Date().toISOString()
        const botId = String(user.id)

        setMessages(prev => ({
            ...prev,
            [botId]: [
                ...(prev[botId] || []),
                {
                    id: `msg-welcome-${user.id}-${Date.now()}`,
                    fromBot: true,
                    content: welcomeMsg,
                    timestamp: ts,
                    read: false,
                }
            ]
        }))

        setNotifications(prev => [{
            id: `notif-welcome-${user.id}-${Date.now()}`,
            type: "welcome",
            fromUserId: user.id,
            fromUserName: user.name,
            fromUsername: user.username,
            content: welcomeMsg,
            timestamp: ts,
            read: false,
        }, ...prev])
    }, [])

    const handleUnfollow = useCallback((userId) => {
        setFollowedUsers(prev => prev.filter(u => u.id !== userId))
        // Keep messages/notifications for history
    }, [])

    const handleCreatePost = useCallback((content) => {
        const post = {
            id: `my-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            userId: "me",
            userName: "Anda",
            username: "me",
            content,
            timestamp: new Date().toISOString(),
            isBot: false,
        }
        setMyPosts(prev => [post, ...prev])
    }, [])

    const handleComment = useCallback((postId, content) => {
        const comment = {
            id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            userId: "me",
            userName: "Anda",
            content,
            timestamp: new Date().toISOString(),
        }
        setComments(prev => ({
            ...prev,
            [postId]: [...(prev[postId] || []), comment],
        }))
    }, [])

    const handleLike = useCallback((postId) => {
        setUserLiked(prev => {
            if (prev.includes(postId)) {
                return prev.filter(id => id !== postId)
            }
            return [...prev, postId]
        })
        setLikes(prev => {
            const current = prev[postId] || 0
            const isLiked = (load(SK.userLiked, [])).includes(postId)
            return {
                ...prev,
                [postId]: isLiked ? Math.max(0, current - 1) : current + 1,
            }
        })
    }, [])

    const handleSendMessage = useCallback((botId, content) => {
        const msg = {
            id: `msg-me-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            fromBot: false,
            content,
            timestamp: new Date().toISOString(),
            read: true,
        }
        setMessages(prev => ({
            ...prev,
            [botId]: [...(prev[botId] || []), msg],
        }))
    }, [])

    const markNotificationsRead = useCallback(() => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    }, [])

    const markMessagesRead = useCallback((botId) => {
        setMessages(prev => ({
            ...prev,
            [botId]: (prev[botId] || []).map(m => ({ ...m, read: true })),
        }))
    }, [])

    // Compute all timeline posts
    const allPosts = [...myPosts, ...botPosts].sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    )

    // Initialize random like counts for bot posts
    useEffect(() => {
        if (botPosts.length === 0) return
        setLikes(prev => {
            const updated = { ...prev }
            botPosts.forEach(p => {
                if (!(p.id in updated)) {
                    updated[p.id] = Math.floor(Math.random() * 150) + 5
                }
            })
            return updated
        })
    }, [botPosts])

    const value = {
        // Data
        users,
        activeTab, setActiveTab,
        followedUsers,
        myPosts,
        botPosts,
        allPosts,
        comments,
        likes,
        userLiked,
        messages,
        notifications,
        unreadNotifs,
        unreadMessages,

        // Actions
        handleFollow,
        handleUnfollow,
        handleCreatePost,
        handleComment,
        handleLike,
        handleSendMessage,
        markNotificationsRead,
        markMessagesRead,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
    const ctx = useContext(AppContext)
    if (!ctx) throw new Error("useApp must be inside AppProvider")
    return ctx
}
