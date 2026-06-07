import { useState, useRef } from "react";
import kacaPem from "../../../assets/pic/search.png"
import TaMain from "./NavAtas/tombol/taMain";
import { useApp, getInitials, getAvatarColor } from "../../context/AppContext";
import BerandaView from "./views/BerandaView";
import PesanView from "./views/PesanView";
import PostView from "./views/PostView";
import NotifikasiView from "./views/NotifikasiView";

export default function Container() {

    const searchRef = useRef()
    const searchAreaRef = useRef()
    let [value, setValue] = useState("")
    let [enter, setEnter] = useState(false)
    const [foundUser, setFoundUser] = useState(null)
    const [searchError, setSearchError] = useState("")

    const {
        users, activeTab, followedUsers,
        handleFollow, handleUnfollow,
    } = useApp()

    function isFollowed(userId) {
        return followedUsers.some(u => u.id === userId)
    }

    function doSearch() {
        if (value.trim() !== "") {
            setEnter(true)
            setSearchError("")
            const id = parseInt(value.trim())
            if (isNaN(id)) {
                setSearchError("Masukkan ID berupa angka!")
                setFoundUser(null)
                return
            }
            const user = users.find(u => u.id === id)
            if (user) {
                setFoundUser(user)
                setSearchError("")
            } else {
                setFoundUser(null)
                setSearchError("User tidak ditemukan!")
            }
        } else {
            setEnter(false)
            setFoundUser(null)
            setSearchError("")
        }
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") doSearch()
    }

    function doFollow(user) {
        handleFollow(user)
        setFoundUser(null)
        setEnter(false)
        setValue("")
    }

    const searchStyle = {
        visibility: enter ? "visible" : "hidden",
    };

    // View router
    function renderView() {
        switch (activeTab) {
            case "beranda": return <BerandaView searchRef={searchRef} />
            case "pesan": return <PesanView />
            case "post": return <PostView />
            case "notifikasi": return <NotifikasiView />
            default: return <BerandaView searchRef={searchRef} />
        }
    }

    return (
        <div>

            {/* Nav */}
            <div className="flex">

                {/* Search */}
                <div className="flex absolute z-10 xl:mt-6.5  "  >
                    <div className="iconKaca w-12 ml-10 h-12 border-2 border-gray-500 flex  justify-center  "  >
                        <img src={kacaPem} className="  w-5 h-5  my-3.5  " alt="" />
                    </div>
                    <input
                        className="search border-2  w-85 h-12  text-amber-50 "
                        id="input"
                        placeholder="cari berdasarkan id"
                        type="text"
                        onChange={(e) => setValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        ref={searchRef}
                        value={value}
                    />
                    <div className="enter hover:cursor-pointer border-2 border-gray-500 text bg-amber-50 w-15 h-12 grid align-middle " >
                        <button onClick={doSearch} className="hover:cursor-pointer w-full h-full">search</button>
                    </div>
                </div>
                {/* Search */}

                <TaMain />
            </div>

            {/* Search Result Area */}
            <div className="searchArea z-10 absolute ml-11 " style={searchStyle} ref={searchAreaRef} >
                {searchError && (
                    <div style={{
                        padding: "14px 18px",
                        color: "#ff6b6b",
                        fontSize: "14px",
                        fontFamily: "Lexend, sans-serif",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                    }}>
                        <span style={{ fontSize: "16px" }}>⚠️</span> {searchError}
                    </div>
                )}

                {foundUser && (
                    <div style={{
                        padding: "14px 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        borderRadius: "16px",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div style={{
                                width: "44px", height: "44px", borderRadius: "50%",
                                background: getAvatarColor(foundUser.id),
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: "white", fontWeight: "700", fontSize: "14px",
                                fontFamily: "Lexend, sans-serif", flexShrink: 0,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                            }}>
                                {getInitials(foundUser.name)}
                            </div>
                            <div>
                                <div style={{
                                    color: "#ffffff", fontWeight: "600", fontSize: "14px",
                                    fontFamily: "Lexend, sans-serif", lineHeight: "1.3",
                                }}>{foundUser.name}</div>
                                <div style={{
                                    color: "#8899a6", fontSize: "12px",
                                    fontFamily: "Lexend, sans-serif",
                                }}>@{foundUser.username.toLowerCase()}</div>
                            </div>
                        </div>

                        {isFollowed(foundUser.id) ? (
                            <button
                                onClick={() => handleUnfollow(foundUser.id)}
                                style={{
                                    padding: "6px 18px", borderRadius: "20px",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    background: "transparent", color: "#ffffff",
                                    fontWeight: "600", fontSize: "13px",
                                    fontFamily: "Lexend, sans-serif", cursor: "pointer",
                                    transition: "all 0.2s ease", whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = "rgba(255,70,70,0.15)"
                                    e.target.style.borderColor = "#ff4646"
                                    e.target.style.color = "#ff4646"
                                    e.target.textContent = "Unfollow"
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = "transparent"
                                    e.target.style.borderColor = "rgba(255,255,255,0.2)"
                                    e.target.style.color = "#ffffff"
                                    e.target.textContent = "Following"
                                }}
                            >Following</button>
                        ) : (
                            <button
                                onClick={() => doFollow(foundUser)}
                                style={{
                                    padding: "6px 18px", borderRadius: "20px", border: "none",
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    color: "#ffffff", fontWeight: "700", fontSize: "13px",
                                    fontFamily: "Lexend, sans-serif", cursor: "pointer",
                                    transition: "all 0.25s ease",
                                    boxShadow: "0 2px 12px rgba(102,126,234,0.4)",
                                    whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = "scale(1.05)"
                                    e.target.style.boxShadow = "0 4px 20px rgba(102,126,234,0.6)"
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = "scale(1)"
                                    e.target.style.boxShadow = "0 2px 12px rgba(102,126,234,0.4)"
                                }}
                            >Follow</button>
                        )}
                    </div>
                )}
            </div>

            {/* View Content */}
            {renderView()}

        </div>
    )
}