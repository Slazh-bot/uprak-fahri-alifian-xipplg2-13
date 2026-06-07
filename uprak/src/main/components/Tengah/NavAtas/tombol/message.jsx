import email from "../../../../../assets/pic/message.png"
import { useApp } from "../../../../context/AppContext"

export default function Message() {
    const { setActiveTab, unreadMessages } = useApp()

    return (
        <div style={{ position: "relative" }}>
            <button
                onClick={() => setActiveTab("pesan")}
                className="bg-amber-3 w-10 h-10 rounded-4xl border border-amber-50 transition duration-75 hover:cursor-pointer hover:bg-amber-50 active:bg-amber-50"
            >
                <img className="w-5 h-5 mx-auto" src={email} alt="Pesan" />
            </button>
            {unreadMessages > 0 && (
                <span style={{
                    position: "absolute", top: "-4px", right: "-4px",
                    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                    color: "#fff", fontSize: "9px", fontWeight: "700",
                    fontFamily: "Lexend", borderRadius: "8px",
                    minWidth: "16px", height: "16px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "0 4px", boxShadow: "0 2px 6px rgba(79,172,254,0.5)",
                }}>{unreadMessages > 9 ? "9+" : unreadMessages}</span>
            )}
        </div>
    )
}