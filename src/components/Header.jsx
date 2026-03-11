function Header({ onCameraClick, activePage, onPageChange }) {
    return (
        <header style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            padding: "0 40px",
            height: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(20px)",
            borderBottom: "1.5px solid #e2e8f0",
            boxShadow: "0 4px 24px rgba(59,130,246,0.08)",
        }}>
            {/* Logo */}
            <div
                onClick={() => onPageChange("home")}
                style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                <div style={{
                    width: 44, height: 44,
                    background: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
                    borderRadius: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22,
                    boxShadow: "0 4px 16px rgba(59,130,246,0.35)",
                }}>✋</div>
                <div>
                    <div style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: 22, fontWeight: 800, letterSpacing: -0.8,
                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                        lineHeight: 1,
                    }}>SignVoice</div>
                    <div style={{
                        fontSize: 9, color: "#94a3b8", letterSpacing: 2.5,
                        fontWeight: 700, textTransform: "uppercase", marginTop: 3,
                    }}>TİD Sözlüğü</div>
                </div>
            </div>

            {/* Orta Nav */}
            <div style={{
                display: "flex", alignItems: "center", gap: 4,
                background: "#f1f5f9", borderRadius: 14, padding: "4px",
                border: "1.5px solid #e2e8f0",
            }}>
                {[
                    { label: "Sözlük", key: "home" },
                    { label: "Kategoriler", key: "categories" },
                    { label: "Hakkında", key: "about" },
                ].map((item) => (
                    <button
                        key={item.key}
                        onClick={() => onPageChange(item.key)}
                        style={{
                            padding: "7px 16px", borderRadius: 10, border: "none",
                            background: activePage === item.key ? "#fff" : "transparent",
                            color: activePage === item.key ? "#3b82f6" : "#64748b",
                            fontSize: 13, fontWeight: 700, cursor: "pointer",
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            boxShadow: activePage === item.key ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                            transition: "all 0.15s", letterSpacing: -0.2,
                        }}
                        onMouseEnter={e => {
                            if (activePage !== item.key) e.currentTarget.style.color = "#3b82f6"
                        }}
                        onMouseLeave={e => {
                            if (activePage !== item.key) e.currentTarget.style.color = "#64748b"
                        }}
                    >{item.label}</button>
                ))}
            </div>

            {/* Sağ */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    fontSize: 13, color: "#64748b", fontWeight: 600,
                    background: "#f1f5f9", padding: "7px 14px",
                    borderRadius: 10, border: "1.5px solid #e2e8f0",
                }}>
                    <span>✋</span><span>74 işaret</span>
                </div>
                <button
                    onClick={onCameraClick}
                    style={{
                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        border: "none", color: "#fff", padding: "10px 22px",
                        borderRadius: 12, cursor: "pointer", fontSize: 14, fontWeight: 700,
                        display: "flex", alignItems: "center", gap: 7,
                        boxShadow: "0 4px 16px rgba(59,130,246,0.35)",
                        transition: "all 0.2s", letterSpacing: -0.2,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = "translateY(-1px)"
                        e.currentTarget.style.boxShadow = "0 8px 24px rgba(59,130,246,0.45)"
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = "translateY(0)"
                        e.currentTarget.style.boxShadow = "0 4px 16px rgba(59,130,246,0.35)"
                    }}
                >📸 Kamera Modu</button>
            </div>
        </header>
    )
}

export default Header