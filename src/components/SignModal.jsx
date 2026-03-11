import { useEffect } from "react"

const difficultyConfig = {
    "Kolay": { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
    "Orta": { color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
    "Zor": { color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
}

function SignModal({ sign, onClose }) {
    useEffect(() => {
        const handler = e => e.key === "Escape" && onClose()
        window.addEventListener("keydown", handler)
        return () => window.removeEventListener("keydown", handler)
    }, [onClose])

    if (!sign) return null

    const d = difficultyConfig[sign.difficulty] || difficultyConfig["Kolay"]

    const speak = () => {
        const utterance = new SpeechSynthesisUtterance(sign.word)
        utterance.lang = "tr-TR"
        window.speechSynthesis.speak(utterance)
    }

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(15,23,42,0.5)",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
                padding: 20,
            }}
        >
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    background: "#fff",
                    borderRadius: 24,
                    padding: 32,
                    maxWidth: 460,
                    width: "100%",
                    boxShadow: "0 32px 80px rgba(59,130,246,0.2)",
                    border: "2px solid #e2e8f0",
                }}
            >
                {/* Üst */}
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 24,
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{
                            width: 72,
                            height: 72,
                            background: "linear-gradient(135deg, #eff6ff, #ecfeff)",
                            border: "2px solid #bfdbfe",
                            borderRadius: 20,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 36,
                        }}>{sign.emoji}</div>
                        <div>
                            <div style={{
                                fontFamily: "'Syne', sans-serif",
                                fontSize: 28,
                                fontWeight: 800,
                                color: "#0f172a",
                                letterSpacing: -0.5,
                                lineHeight: 1,
                                marginBottom: 8,
                            }}>{sign.word}</div>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                <span style={{
                                    fontSize: 11,
                                    color: "#3b82f6",
                                    fontWeight: 700,
                                    letterSpacing: 1,
                                    textTransform: "uppercase",
                                    background: "#eff6ff",
                                    padding: "3px 10px",
                                    borderRadius: 20,
                                    border: "1.5px solid #bfdbfe",
                                }}>{sign.category}</span>
                                <span style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: d.color,
                                    background: d.bg,
                                    padding: "3px 10px",
                                    borderRadius: 20,
                                    border: `1.5px solid ${d.border}`,
                                }}>{sign.difficulty}</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: "#f1f5f9",
                            border: "none",
                            color: "#64748b",
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            cursor: "pointer",
                            fontSize: 18,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            transition: "all 0.15s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "#e2e8f0"}
                        onMouseLeave={e => e.currentTarget.style.background = "#f1f5f9"}
                    >×</button>
                </div>

                {/* Nasıl Yapılır */}
                <div style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 14,
                    padding: "16px 20px",
                    marginBottom: 12,
                }}>
                    <div style={{
                        fontSize: 10,
                        color: "#3b82f6",
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        marginBottom: 8,
                    }}>📋 Nasıl Yapılır</div>
                    <div style={{
                        fontSize: 14,
                        color: "#334155",
                        lineHeight: 1.8,
                        fontWeight: 500,
                    }}>{sign.description}</div>
                </div>

                {/* Kullanım */}
                <div style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 14,
                    padding: "16px 20px",
                    marginBottom: 20,
                }}>
                    <div style={{
                        fontSize: 10,
                        color: "#3b82f6",
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        marginBottom: 8,
                    }}>💡 Kullanım Alanı</div>
                    <div style={{
                        fontSize: 14,
                        color: "#334155",
                        lineHeight: 1.8,
                        fontWeight: 500,
                    }}>{sign.usage}</div>
                </div>

                {/* Buton */}
                <button
                    onClick={speak}
                    style={{
                        width: "100%",
                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        border: "none",
                        color: "#fff",
                        padding: "14px",
                        borderRadius: 14,
                        fontSize: 15,
                        fontWeight: 700,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        boxShadow: "0 4px 20px rgba(59,130,246,0.3)",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        letterSpacing: -0.2,
                        transition: "all 0.2s",
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = "translateY(-1px)"
                        e.currentTarget.style.boxShadow = "0 8px 24px rgba(59,130,246,0.4)"
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = "translateY(0)"
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(59,130,246,0.3)"
                    }}
                >🔊 Sesli Oku</button>
            </div>
        </div>
    )
}

export default SignModal