import { useState } from "react"
import { signs, categories } from "../data/signs"
import SearchBar from "../components/SearchBar"
import CategoryFilter from "../components/CategoryFilter"
import SignCard from "../components/SignCard"
import SignModal from "../components/SignModal"
import Header from "../components/Header"
import CameraView from "../components/CameraView"
import Categories from "./Categories"
import About from "./About"

function Home() {
    const [query, setQuery] = useState("")
    const [category, setCategory] = useState("Tümü")
    const [selected, setSelected] = useState(null)
    const [showCamera, setShowCamera] = useState(false)
    const [activePage, setActivePage] = useState("home")

    const filtered = signs.filter(s => {
        const matchQuery =
            s.word.toLowerCase().includes(query.toLowerCase()) ||
            s.description.toLowerCase().includes(query.toLowerCase()) ||
            s.usage.toLowerCase().includes(query.toLowerCase())
        const matchCat = category === "Tümü" || s.category === category
        return matchQuery && matchCat
    })

    return (
        <div style={{ minHeight: "100vh", background: "#f0f4ff" }}>
            <Header
                onCameraClick={() => setShowCamera(true)}
                activePage={activePage}
                onPageChange={setActivePage}
            />

            {/* Kategoriler Sayfası */}
            {activePage === "categories" && <Categories />}

            {/* Hakkında Sayfası */}
            {activePage === "about" && <About />}

            {/* Ana Sayfa */}
            {activePage === "home" && (
                <>
                    {/* Hero */}
                    <div style={{
                        background: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
                        padding: "64px 24px",
                        textAlign: "center",
                        position: "relative",
                        overflow: "hidden",
                    }}>
                        <div style={{
                            position: "absolute", top: -60, right: -60,
                            width: 300, height: 300, borderRadius: "50%",
                            background: "rgba(255,255,255,0.07)",
                        }} />
                        <div style={{
                            position: "absolute", bottom: -80, left: -40,
                            width: 240, height: 240, borderRadius: "50%",
                            background: "rgba(255,255,255,0.05)",
                        }} />

                        <div style={{ position: "relative", zIndex: 1 }}>
                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: 6,
                                background: "rgba(255,255,255,0.2)",
                                border: "1px solid rgba(255,255,255,0.3)",
                                borderRadius: 20, padding: "6px 16px", marginBottom: 20,
                            }}>
                                <span style={{ fontSize: 12 }}>✋</span>
                                <span style={{
                                    fontSize: 11, color: "#fff", fontWeight: 700,
                                    letterSpacing: 2, textTransform: "uppercase",
                                }}>Türk İşaret Dili</span>
                            </div>

                            <h1 style={{
                                fontFamily: "'Syne', sans-serif",
                                fontSize: "clamp(36px, 6vw, 64px)",
                                fontWeight: 800, color: "#fff",
                                lineHeight: 1.1, letterSpacing: -1.5,
                                marginBottom: 16,
                                textShadow: "0 2px 20px rgba(0,0,0,0.1)",
                            }}>
                                İşaret Dilini<br />Keşfet & Öğren
                            </h1>

                            <p style={{
                                fontSize: 17, color: "rgba(255,255,255,0.85)",
                                maxWidth: 440, margin: "0 auto 40px",
                                lineHeight: 1.7, fontWeight: 500,
                            }}>
                                {signs.length} TİD işareti, kamera ile gerçek zamanlı algılama ve sesli çıktı desteği.
                            </p>

                            <div style={{
                                display: "inline-flex", gap: 0,
                                background: "rgba(255,255,255,0.15)",
                                border: "1px solid rgba(255,255,255,0.25)",
                                borderRadius: 16, overflow: "hidden",
                                backdropFilter: "blur(10px)",
                            }}>
                                {[
                                    { num: "74+", label: "İşaret" },
                                    { num: "10", label: "Kategori" },
                                    { num: "AI", label: "Algılama" },
                                ].map((s, i) => (
                                    <div key={i} style={{
                                        padding: "16px 32px",
                                        borderRight: i < 2 ? "1px solid rgba(255,255,255,0.2)" : "none",
                                        textAlign: "center",
                                    }}>
                                        <div style={{
                                            fontFamily: "'Syne', sans-serif",
                                            fontSize: 24, fontWeight: 800,
                                            color: "#fff", lineHeight: 1, marginBottom: 4,
                                        }}>{s.num}</div>
                                        <div style={{
                                            fontSize: 10, color: "rgba(255,255,255,0.7)",
                                            fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase",
                                        }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* İçerik */}
                    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
                        <SearchBar query={query} onChange={setQuery} />
                        <CategoryFilter
                            categories={categories}
                            selected={category}
                            onSelect={setCategory}
                        />

                        <div style={{
                            fontSize: 13, color: "#94a3b8",
                            fontWeight: 600, marginBottom: 24, letterSpacing: 0.2,
                        }}>
                            {filtered.length} işaret bulundu
                            {query && <span style={{ color: "#3b82f6" }}> — "{query}"</span>}
                        </div>

                        {filtered.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "80px 20px", color: "#94a3b8" }}>
                                <div style={{ fontSize: 48, marginBottom: 16 }}>🤷</div>
                                <div style={{ fontSize: 16, fontWeight: 600 }}>
                                    "{query}" için sonuç bulunamadı.
                                </div>
                            </div>
                        ) : (
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                                gap: 16,
                            }}>
                                {filtered.map(sign => (
                                    <SignCard key={sign.id} sign={sign} onClick={setSelected} />
                                ))}
                            </div>
                        )}
                    </div>

                    <SignModal sign={selected} onClose={() => setSelected(null)} />
                </>
            )}

            {showCamera && <CameraView onClose={() => setShowCamera(false)} />}
        </div>
    )
}

export default Home