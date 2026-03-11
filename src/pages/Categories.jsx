import { useState } from "react"
import { signs, categories } from "../data/signs"
import SignCard from "../components/SignCard"
import SignModal from "../components/SignModal"

function Categories() {
    const [selected, setSelected] = useState(null)
    const realCategories = categories.filter(c => c !== "Tümü")

    return (
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 24px" }}>
            <h2 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 32, fontWeight: 800,
                color: "#0f172a", letterSpacing: -1,
                marginBottom: 8,
            }}>Kategoriler</h2>
            <p style={{ color: "#64748b", fontSize: 15, fontWeight: 500, marginBottom: 40 }}>
                İşaretleri kategorilere göre keşfet.
            </p>

            {realCategories.map(cat => {
                const catSigns = signs.filter(s => s.category === cat)
                return (
                    <div key={cat} style={{ marginBottom: 48 }}>
                        {/* Kategori başlığı */}
                        <div style={{
                            display: "flex", alignItems: "center",
                            gap: 12, marginBottom: 20,
                        }}>
                            <div style={{
                                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                                borderRadius: 10, padding: "6px 16px",
                                color: "#fff", fontSize: 13, fontWeight: 700,
                                letterSpacing: 0.5,
                            }}>{cat}</div>
                            <div style={{
                                fontSize: 13, color: "#94a3b8", fontWeight: 600,
                            }}>{catSigns.length} işaret</div>
                            <div style={{
                                flex: 1, height: 1,
                                background: "linear-gradient(90deg, #e2e8f0, transparent)",
                            }} />
                        </div>

                        {/* Kartlar */}
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                            gap: 12,
                        }}>
                            {catSigns.map(sign => (
                                <SignCard key={sign.id} sign={sign} onClick={setSelected} />
                            ))}
                        </div>
                    </div>
                )
            })}

            <SignModal sign={selected} onClose={() => setSelected(null)} />
        </div>
    )
}

export default Categories