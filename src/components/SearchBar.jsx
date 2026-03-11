function SearchBar({ query, onChange }) {
    return (
        <div style={{ position: "relative", width: "100%" }}>
            <span style={{
                position: "absolute",
                left: 18,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 16,
                pointerEvents: "none",
                opacity: 0.5,
            }}>🔍</span>
            <input
                type="text"
                placeholder="İşaret ara... (örn: merhaba, yardım, teşekkür)"
                value={query}
                onChange={e => onChange(e.target.value)}
                style={{
                    width: "100%",
                    padding: "16px 48px",
                    borderRadius: 16,
                    border: "2px solid #e2e8f0",
                    background: "#fff",
                    color: "#0f172a",
                    fontSize: 15,
                    fontWeight: 500,
                    transition: "all 0.2s",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    boxShadow: "0 2px 12px rgba(59,130,246,0.06)",
                }}
                onFocus={e => {
                    e.target.style.borderColor = "#3b82f6"
                    e.target.style.boxShadow = "0 0 0 4px rgba(59,130,246,0.1)"
                }}
                onBlur={e => {
                    e.target.style.borderColor = "#e2e8f0"
                    e.target.style.boxShadow = "0 2px 12px rgba(59,130,246,0.06)"
                }}
            />
            {query && (
                <button
                    onClick={() => onChange("")}
                    style={{
                        position: "absolute",
                        right: 14,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "#f1f5f9",
                        border: "none",
                        color: "#64748b",
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        cursor: "pointer",
                        fontSize: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                    }}
                >×</button>
            )}
        </div>
    )
}

export default SearchBar