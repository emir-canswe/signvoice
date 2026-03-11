import { useEffect, useRef, useState } from "react"
import { signs } from "../data/signs"

function CameraView({ onClose }) {
    const videoRef = useRef(null)
    const canvasRef = useRef(null)
    const [status, setStatus] = useState("starting")
    const [sentence, setSentence] = useState([])
    const [lastDetected, setLastDetected] = useState(null)
    const [isListening, setIsListening] = useState(false)
    const [handDetected, setHandDetected] = useState(false)
    const intervalRef = useRef(null)
    const handsRef = useRef(null)
    const streamRef = useRef(null)
    const currentLandmarksRef = useRef(null)
    const lastWordRef = useRef(null)

    const detectGesture = (landmarks) => {
        const tips = [4, 8, 12, 16, 20]
        const bases = [3, 6, 10, 14, 18]

        const fingers = tips.map((tip, i) => {
            if (i === 0) return landmarks[tip].x < landmarks[bases[i]].x
            return landmarks[tip].y < landmarks[bases[i]].y
        })

        const [thumb, index, middle, ring, pinky] = fingers
        const openCount = fingers.filter(Boolean).length

        if (openCount === 5) return "Merhaba"
        if (openCount === 0) return "Evet"
        if (!thumb && index && !middle && !ring && !pinky) return "Hayır"
        if (!thumb && index && middle && !ring && !pinky) return "Görüşürüz"
        if (thumb && !index && !middle && !ring && pinky) return "Seviyorum"
        if (thumb && index && !middle && !ring && !pinky) return "Tamam"
        if (!thumb && !index && !middle && !ring && pinky) return "Su"
        if (!thumb && index && middle && ring && pinky) return "Bekle"
        if (openCount === 4 && !thumb) return "Yardım"
        if (thumb && !index && !middle && !ring && !pinky) return "Güzel"
        if (!thumb && index && !middle && !ring && pinky) return "Sağ"
        if (openCount === 3 && index && middle && ring) return "Lütfen"
        if (thumb && index && middle && !ring && !pinky) return "Tamam"

        return null
    }

    useEffect(() => {
        let animationId

        const initCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }
                })
                streamRef.current = stream
                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current.play()
                        setStatus("active")
                        startDetection()
                    }
                }
            } catch (err) {
                setStatus("error")
            }
        }

        const startDetection = async () => {
            const { Hands } = await import("@mediapipe/hands")

            const hands = new Hands({
                locateFile: (file) =>
                    `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
            })

            hands.setOptions({
                maxNumHands: 2,
                modelComplexity: 1,
                minDetectionConfidence: 0.7,
                minTrackingConfidence: 0.5,
            })

            hands.onResults((results) => {
                const canvas = canvasRef.current
                const video = videoRef.current
                if (!canvas || !video) return

                canvas.width = video.videoWidth
                canvas.height = video.videoHeight
                const ctx = canvas.getContext("2d")
                ctx.clearRect(0, 0, canvas.width, canvas.height)

                if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
                    setHandDetected(true)
                    currentLandmarksRef.current = results.multiHandLandmarks[0]
                    results.multiHandLandmarks.forEach((landmarks) => {
                        drawHandSkeleton(ctx, landmarks, canvas.width, canvas.height)
                    })
                } else {
                    setHandDetected(false)
                    currentLandmarksRef.current = null
                }
            })

            handsRef.current = hands

            const detect = async () => {
                if (videoRef.current && videoRef.current.readyState === 4) {
                    await hands.send({ image: videoRef.current })
                }
                animationId = requestAnimationFrame(detect)
            }
            detect()
        }

        const drawHandSkeleton = (ctx, landmarks, width, height) => {
            const connections = [
                [0, 1], [1, 2], [2, 3], [3, 4],
                [0, 5], [5, 6], [6, 7], [7, 8],
                [0, 9], [9, 10], [10, 11], [11, 12],
                [0, 13], [13, 14], [14, 15], [15, 16],
                [0, 17], [17, 18], [18, 19], [19, 20],
                [5, 9], [9, 13], [13, 17],
            ]

            ctx.strokeStyle = "rgba(59,130,246,0.8)"
            ctx.lineWidth = 2
            connections.forEach(([a, b]) => {
                const lmA = landmarks[a]
                const lmB = landmarks[b]
                ctx.beginPath()
                ctx.moveTo((1 - lmA.x) * width, lmA.y * height)
                ctx.lineTo((1 - lmB.x) * width, lmB.y * height)
                ctx.stroke()
            })

            landmarks.forEach((lm, i) => {
                const x = (1 - lm.x) * width
                const y = lm.y * height
                ctx.beginPath()
                ctx.arc(x, y, i === 0 ? 6 : 4, 0, Math.PI * 2)
                ctx.fillStyle = i === 0 ? "rgba(6,182,212,1)" : "rgba(255,255,255,0.9)"
                ctx.fill()
                ctx.strokeStyle = "rgba(59,130,246,0.8)"
                ctx.lineWidth = 1.5
                ctx.stroke()
            })
        }

        initCamera()

        return () => {
            cancelAnimationFrame(animationId)
            streamRef.current?.getTracks().forEach(t => t.stop())
            handsRef.current?.close()
            clearInterval(intervalRef.current)
        }
    }, [])

    const startListening = () => {
        setIsListening(true)
        setSentence([])
        setLastDetected(null)
        lastWordRef.current = null

        intervalRef.current = setInterval(() => {
            if (currentLandmarksRef.current) {
                const gesture = detectGesture(currentLandmarksRef.current)
                if (gesture && gesture !== lastWordRef.current) {
                    const sign = signs.find(s => s.word === gesture)
                    if (sign) {
                        lastWordRef.current = gesture
                        setLastDetected(sign)
                        setSentence(prev => [...prev, sign.word])
                        // Otomatik sesli söyle
                        const utterance = new SpeechSynthesisUtterance(sign.word)
                        utterance.lang = "tr-TR"
                        window.speechSynthesis.speak(utterance)
                        // 2 saniye sonra aynı kelimeyi tekrar algılayabilmek için sıfırla
                        setTimeout(() => { lastWordRef.current = null }, 2000)
                    }
                }
            }
        }, 800)
    }

    const stopListening = () => {
        setIsListening(false)
        clearInterval(intervalRef.current)
    }

    const speakSentence = (words) => {
        const text = words.join(" ")
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = "tr-TR"
        utterance.rate = 0.9
        window.speechSynthesis.speak(utterance)
    }

    const clearSentence = () => {
        setSentence([])
        setLastDetected(null)
        lastWordRef.current = null
        window.speechSynthesis.cancel()
    }

    return (
        <div style={{
            position: "fixed", inset: 0, zIndex: 2000,
            background: "#000", display: "flex", flexDirection: "column",
        }}>
            {/* Video */}
            <video ref={videoRef} autoPlay playsInline muted style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", transform: "scaleX(-1)",
            }} />

            {/* Canvas */}
            <canvas ref={canvasRef} style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                pointerEvents: "none",
            }} />

            {/* Karartma */}
            <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 60%, rgba(0,0,0,0.8) 100%)",
            }} />

            {/* Üst Bar */}
            <div style={{
                position: "relative", zIndex: 10,
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "20px 28px",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        borderRadius: 10, padding: "6px 8px", fontSize: 18,
                    }}>✋</div>
                    <div>
                        <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>Kamera Modu</div>
                        <div style={{
                            color: handDetected ? "#4ade80" : "rgba(255,255,255,0.4)",
                            fontSize: 11, fontWeight: 600, letterSpacing: 1,
                            transition: "color 0.3s",
                        }}>
                            {handDetected ? "● EL ALGILANDI" : "○ EL BEKLENİYOR"}
                        </div>
                    </div>
                </div>
                <button onClick={onClose} style={{
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "#fff", padding: "10px 20px",
                    borderRadius: 24, cursor: "pointer",
                    fontSize: 13, fontWeight: 600,
                }}>✕ Kapat</button>
            </div>

            {/* Orta */}
            <div style={{
                position: "relative", zIndex: 10,
                flex: 1, display: "flex",
                alignItems: "center", justifyContent: "center",
                flexDirection: "column", gap: 16,
                pointerEvents: "none",
            }}>
                {status === "error" ? (
                    <div style={{ textAlign: "center", color: "#f87171" }}>
                        <div style={{ fontSize: 52, marginBottom: 16 }}>📵</div>
                        <div style={{ fontSize: 16 }}>Kamera erişimi sağlanamadı.</div>
                    </div>
                ) : (
                    <>
                        {/* İşaret rehberi */}
                        {!isListening && (
                            <div style={{
                                background: "rgba(0,0,0,0.6)",
                                backdropFilter: "blur(16px)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 20, padding: "16px 24px",
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "8px 24px",
                            }}>
                                {[
                                    ["✋", "5 parmak = Merhaba"],
                                    ["✊", "Yumruk = Evet"],
                                    ["☝️", "1 parmak = Hayır"],
                                    ["✌️", "2 parmak = Görüşürüz"],
                                    ["🤟", "Baş+serçe = Seviyorum"],
                                    ["👍", "Baş parmak = Güzel"],
                                ].map(([emoji, label]) => (
                                    <div key={label} style={{
                                        display: "flex", alignItems: "center", gap: 8,
                                        color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 500,
                                    }}>
                                        <span style={{ fontSize: 18 }}>{emoji}</span>
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Durum */}
                        <div style={{
                            background: "rgba(0,0,0,0.5)",
                            backdropFilter: "blur(16px)",
                            border: `1px solid ${handDetected ? "rgba(74,222,128,0.4)" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 24, padding: "10px 24px",
                            color: handDetected ? "#4ade80" : "rgba(255,255,255,0.7)",
                            fontSize: 14, fontWeight: 600,
                            transition: "all 0.3s",
                        }}>
                            {status === "starting" && "⏳ Kamera başlatılıyor..."}
                            {status === "active" && !isListening && "✋ Başlat butonuna bas ve işaret yap"}
                            {status === "active" && isListening && handDetected && "🟢 El algılandı — işaret yapın!"}
                            {status === "active" && isListening && !handDetected && "🔍 El aranıyor..."}
                        </div>

                        {/* Son algılanan */}
                        {lastDetected && isListening && (
                            <div style={{
                                background: "rgba(0,0,0,0.6)",
                                backdropFilter: "blur(16px)",
                                border: "1px solid rgba(59,130,246,0.4)",
                                borderRadius: 20, padding: "12px 24px",
                                display: "flex", alignItems: "center", gap: 12,
                            }}>
                                <span style={{ fontSize: 32 }}>{lastDetected.emoji}</span>
                                <div>
                                    <div style={{ color: "#fff", fontSize: 20, fontWeight: 800 }}>
                                        {lastDetected.word}
                                    </div>
                                    <div style={{ color: "#60a5fa", fontSize: 12 }}>
                                        {lastDetected.category}
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Alt Panel */}
            <div style={{
                position: "relative", zIndex: 10,
                padding: "0 24px 28px",
                display: "flex", flexDirection: "column", gap: 12,
            }}>
                {/* Cümle kutusu */}
                <div style={{
                    background: "rgba(10,10,30,0.85)",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(59,130,246,0.3)",
                    borderRadius: 20, padding: "14px 20px",
                    minHeight: 52,
                    display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8,
                }}>
                    {sentence.length === 0 ? (
                        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
                            Cümle burada oluşacak...
                        </span>
                    ) : (
                        sentence.map((word, i) => (
                            <span key={i} style={{
                                background: "rgba(59,130,246,0.2)",
                                border: "1px solid rgba(59,130,246,0.4)",
                                borderRadius: 10, padding: "4px 12px",
                                color: "#fff", fontSize: 15, fontWeight: 600,
                            }}>{word}</span>
                        ))
                    )}
                </div>

                {/* Butonlar */}
                <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={isListening ? stopListening : startListening} style={{
                        flex: 2,
                        background: isListening
                            ? "linear-gradient(135deg, #dc2626, #b91c1c)"
                            : "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        color: "#fff", border: "none",
                        padding: "14px", borderRadius: 16,
                        fontSize: 15, fontWeight: 700, cursor: "pointer",
                        boxShadow: isListening
                            ? "0 4px 20px rgba(220,38,38,0.4)"
                            : "0 4px 20px rgba(59,130,246,0.4)",
                        transition: "all 0.3s",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                        {isListening ? "⏹ Durdur" : "▶ Başlat"}
                    </button>

                    <button onClick={() => speakSentence(sentence)}
                        disabled={sentence.length === 0} style={{
                            flex: 1,
                            background: sentence.length > 0
                                ? "linear-gradient(135deg, #059669, #047857)"
                                : "rgba(255,255,255,0.08)",
                            color: "#fff", border: "none",
                            padding: "14px", borderRadius: 16,
                            fontSize: 15, fontWeight: 700,
                            cursor: sentence.length > 0 ? "pointer" : "not-allowed",
                            opacity: sentence.length > 0 ? 1 : 0.4,
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}>🔊 Oku</button>

                    <button onClick={clearSentence}
                        disabled={sentence.length === 0} style={{
                            flex: 1,
                            background: "rgba(255,255,255,0.08)",
                            color: "#fff",
                            border: "1px solid rgba(255,255,255,0.15)",
                            padding: "14px", borderRadius: 16,
                            fontSize: 15, fontWeight: 700,
                            cursor: sentence.length > 0 ? "pointer" : "not-allowed",
                            opacity: sentence.length > 0 ? 1 : 0.4,
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}>🗑 Temizle</button>
                </div>
            </div>
        </div>
    )
}

export default CameraView