function CategoryFilter({ categories, selected, onSelect }) {
    return (
        <div style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            margin: "20px 0",
        }}>
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    style={{
                        padding: "8px 18px",
                        borderRadius: 24,
                        border: selected === cat ? "2px solid #3b82f6" : "2px solid #e2e8f0",
                        background: selected === cat
                            ? "linear-gradient(135deg, #3b82f6, #06b6d4)"
                            : "#fff",
                        color: selected === cat ? "#fff" : "#64748b",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        boxShadow: selected === cat
                            ? "0 4px 12px rgba(59,130,246,0.3)"
                            : "0 1px 4px rgba(0,0,0,0.04)",
                        letterSpacing: -0.2,
                    }}
                    onMouseEnter={e => {
                        if (selected !== cat) {
                            e.currentTarget.style.borderColor = "#3b82f6"
                            e.currentTarget.style.color = "#3b82f6"
                            e.currentTarget.style.background = "#eff6ff"
                        }
                    }}
                    onMouseLeave={e => {
                        if (selected !== cat) {
                            e.currentTarget.style.borderColor = "#e2e8f0"
                            e.currentTarget.style.color = "#64748b"
                            e.currentTarget.style.background = "#fff"
                        }
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    )
}

export default CategoryFilter