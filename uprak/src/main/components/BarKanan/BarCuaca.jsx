import { useState, useEffect } from "react"
import BgCuaca from "../../../assets/pic/BgCuaca.jpg"

export default function BarCuaca() {
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let isMounted = true
        const apiKey = "5b6136fceddb450188350457260706"
        const city = "Jakarta"
        
        fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
            .then(res => {
                if (!res.ok) throw new Error("Gagal memuat cuaca")
                return res.json()
            })
            .then(data => {
                if (isMounted) {
                    setWeather(data)
                    setLoading(false)
                }
            })
            .catch(err => {
                if (isMounted) {
                    setError(err.message)
                    setLoading(false)
                }
            })

        return () => {
            isMounted = false
        }
    }, [])

    return (
        <div className="BarCuaca lg:w-70 xl:w-70 xl:h-38 rounded-2xl relative overflow-hidden font-Lexend" style={{
            position: "relative",
            minHeight: "152px"
        }}>
            {/* Background Image */}
            <img 
                className="brightness-40 rounded-2xl xl:w-73 xl:h-37.5 object-cover" 
                src={BgCuaca} 
                alt="Weather Background" 
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 1
                }}
            />

            {/* Content Overlay */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 2,
                background: "rgba(5, 8, 20, 0.45)",
                backdropFilter: "blur(2px)",
                padding: "12px 16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#ffffff"
            }}>
                {loading ? (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: "13px" }}>
                        Memuat cuaca...
                    </div>
                ) : error ? (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: "12px", color: "#ff6b6b" }}>
                        ⚠️ {error}
                    </div>
                ) : (
                    <>
                        {/* Top: Location & Icon */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div>
                                <div style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "0.5px" }}>
                                    {weather.location.name}
                                </div>
                                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)" }}>
                                    {weather.location.country}
                                </div>
                            </div>
                            {weather.current.condition.icon && (
                                <img 
                                    src={`https:${weather.current.condition.icon}`} 
                                    alt={weather.current.condition.text}
                                    style={{ width: "36px", height: "36px", marginTop: "-6px" }}
                                />
                            )}
                        </div>

                        {/* Bottom: Temp & Info */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                            <div>
                                <div style={{ fontSize: "28px", fontWeight: "800", lineHeight: "1" }}>
                                    {Math.round(weather.current.temp_c)}°C
                                </div>
                                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.85)", marginTop: "4px", fontWeight: "500" }}>
                                    {weather.current.condition.text}
                                </div>
                            </div>
                            <div style={{ fontSize: "10px", textAlign: "right", color: "rgba(255,255,255,0.7)" }}>
                                <div>💨 {weather.current.wind_kph} km/h</div>
                                <div style={{ marginTop: "2px" }}>💧 {weather.current.humidity}% hum</div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}