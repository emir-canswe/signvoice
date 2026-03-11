function About() {
    return (
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>

            {/* Başlık */}
            <div style={{
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                borderRadius: 24, padding: "40px",
                marginBottom: 24, position: "relative", overflow: "hidden",
            }}>
                <div style={{
                    position: "absolute", top: -40, right: -40,
                    width: 200, height: 200, borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>✋</div>
                    <h1 style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: 36, fontWeight: 800,
                        color: "#fff", letterSpacing: -1,
                        marginBottom: 12,
                    }}>SignVoice Nedir?</h1>
                    <p style={{
                        color: "rgba(255,255,255,0.85)",
                        fontSize: 16, lineHeight: 1.8, fontWeight: 500,
                    }}>
                        SignVoice, işitme engelli bireylerin günlük hayatta iletişim kurmasını
                        kolaylaştırmak için geliştirilmiş bir Türk İşaret Dili uygulamasıdır.
                    </p>
                </div>
            </div>

            {/* Özellikler */}
            <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: 16, marginBottom: 24,
            }}>
                {[
                    { icon: "🔍", title: "Akıllı Arama", desc: "74 TİD işaretini kelime veya kategori ile anında arayın." },
                    { icon: "📸", title: "Kamera Modu", desc: "Gerçek zamanlı el hareketi algılama ile işaretleri tanıyın." },
                    { icon: "🔊", title: "Sesli Çıktı", desc: "Algılanan işaretleri Türkçe sesli olarak dinleyin." },
                    { icon: "💬", title: "Cümle Oluşturma", desc: "Birden fazla işareti birleştirerek tam cümle kurun." },
                ].map((f, i) => (
                    <div key={i} style={{
                        background: "#fff", border: "2px solid #e2e8f0",
                        borderRadius: 16, padding: "24px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}>
                        <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
                        <div style={{
                            fontFamily: "'Syne', sans-serif",
                            fontSize: 16, fontWeight: 800,
                            color: "#0f172a", marginBottom: 8,
                        }}>{f.title}</div>
                        <div style={{
                            fontSize: 13, color: "#64748b",
                            lineHeight: 1.7, fontWeight: 500,
                        }}>{f.desc}</div>
                    </div>
                ))}
            </div>

            {/* Proje Bilgisi */}
            <div style={{
                background: "#fff", border: "2px solid #e2e8f0",
                borderRadius: 16, padding: "28px",
                marginBottom: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}>
                <div style={{
                    fontSize: 10, color: "#3b82f6", fontWeight: 700,
                    letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16,
                }}>📋 Proje Bilgisi</div>
                {[
                    { label: "Proje Adı", value: "SignVoice" },
                    { label: "Kapsam", value: "Türk İşaret Dili (TİD)" },
                    { label: "İşaret Sayısı", value: "74+ TİD İşareti" },
                    { label: "Teknoloji", value: "React + Vite + Web Speech API" },
                    { label: "Platform", value: "Web & Mobil Uyumlu" },
                ].map((item, i) => (
                    <div key={i} style={{
                        display: "flex", justifyContent: "space-between",
                        alignItems: "center", padding: "12px 0",
                        borderBottom: i < 4 ? "1px solid #f1f5f9" : "none",
                    }}>
                        <span style={{ fontSize: 14, color: "#64748b", fontWeight: 600 }}>{item.label}</span>
                        <span style={{ fontSize: 14, color: "#0f172a", fontWeight: 700 }}>{item.value}</span>
                    </div>
                ))}
            </div>

            {/* Başarı Kriterleri */}
            <div style={{
                background: "#fff", border: "2px solid #e2e8f0",
                borderRadius: 16, padding: "28px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}>
                <div style={{
                    fontSize: 10, color: "#3b82f6", fontWeight: 700,
                    letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16,
                }}>🎯 Başarı Kriterleri</div>
                {[
                    "İşaret dili hareketleri %85+ doğrulukla tanınır",
                    "El hareketleri gerçek zamanlı işlenir",
                    "Ses çıktısı anlaşılır ve doğrudur",
                    "Uygulama tüm mobil cihazlarda çalışır",
                    "Kullanıcı arayüzü sade ve erişilebilirdir",
                ].map((item, i) => (
                    <div key={i} style={{
                        display: "flex", alignItems: "center", gap: 12,
                        padding: "10px 0",
                        borderBottom: i < 4 ? "1px solid #f1f5f9" : "none",
                    }}>
                        <div style={{
                            width: 22, height: 22, borderRadius: "50%",
                            background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 11, color: "#fff", fontWeight: 800, flexShrink: 0,
                        }}>✓</div>
                        <span style={{ fontSize: 14, color: "#334155", fontWeight: 500 }}>{item}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default About