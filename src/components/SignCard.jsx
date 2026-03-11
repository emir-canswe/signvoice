const difficultyConfig = {
    "Kolay": { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
    "Orta": { color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
    "Zor": { color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
}

function SignCard({ sign, onClick }) {
    const d = difficultyConfig[sign.difficulty] || difficultyConfig["Kolay"]

    return (
        <div
            onClick={() => onClick(sign)}
            style={{
                background: "#fff",
                border: "2px solid #e2e8f0",
                borderRadius: 20,
                padding: "24px",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#3b82f6"
                e.currentTarget.style.transform = "translateY(-3px)"
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(59,130,246,0.15)"
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#e2e8f0"
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"
            }}
        >
            {/* Zorluk */}
            <div style={{
                position: "absolute",
                top: 16,
                right: 16,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 0.5,
                padding: "4px 10px",
                borderRadius: 20,
                background: d.bg,
                color: d.color,
                border: `1.5px solid ${d.border}`,
            }}>{sign.difficulty}</div>

            {/* Emoji */}
            <div style={{
                width: 56,
                height: 56,
                background: "linear-gradient(135deg, #eff6ff, #ecfeff)",
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                marginBottom: 16,
                border: "1.5px solid #bfdbfe",
            }}>{sign.emoji}</div>

            {/* Kelime */}
            <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 19,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 4,
                letterSpacing: -0.3,
            }}>{sign.word}</div>

            {/* Kategori */}
            <div style={{
                fontSize: 10,
                color: "#3b82f6",
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                marginBottom: 12,
            }}>{sign.category}</div>

            {/* Açıklama */}
            <div style={{
                fontSize: 13,
                color: "#64748b",
                lineHeight: 1.7,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                fontWeight: 500,
            }}>{sign.description}</div>

            {/* Alt gradient şerit */}
            <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 3,
                background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
                opacity: 0,
                transition: "opacity 0.2s",
            }} />
        </div>
    )
}

export default SignCard