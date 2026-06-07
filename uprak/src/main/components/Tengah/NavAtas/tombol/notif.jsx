import bell from "../../../../../assets/pic/notification.png"
import { useApp } from "../../../../context/AppContext"

export default function Notif() {
    const { setActiveTab, unreadNotifs } = useApp()

    return (
        <div style={{ position: "relative" }}>
            <button
                onClick={() => setActiveTab("notifikasi")}
                className="bg-amber-3 w-10 h-10 rounded-4xl border border-amber-50 hover:cursor-pointer active:bg-amber-50"
            >
                <img className="w-6 h-6 mx-auto" src={bell} alt="Notifikasi" />
            </button>
            {unreadNotifs > 0 && (
                <span style={{
                    position: "absolute", top: "-4px", right: "-4px",
                    background: "linear-gradient(135deg, #f5576c 0%, #ff6f91 100%)",
                    color: "#fff", fontSize: "9px", fontWeight: "700",
                    fontFamily: "Lexend", borderRadius: "8px",
                    minWidth: "16px", height: "16px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "0 4px", boxShadow: "0 2px 6px rgba(245,87,108,0.5)",
                }}>{unreadNotifs > 9 ? "9+" : unreadNotifs}</span>
            )}
        </div>
    )
}