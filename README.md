# SignVoice

İşitme engelli bireylerle günlük iletişimi kolaylaştırmak için geliştirilmiş bir **Türk İşaret Dili (TİD)** sözlüğü ve kamera ile işaret tanıma denemesi.

## Özellikler

- **TİD sözlüğü:** 10 kategoride (Selamlama, Temel, Acil, Sağlık, Duygular, Soru, Ulaşım, Yiyecek, Eğitim, İlişkiler) 74 işaret; her biri için açıklama, zorluk ve kullanım örneği
- **Arama ve kategori filtresi:** kelimeyle ya da kategoriye göre hızlı arama
- **Kamera modu:** MediaPipe Hands ile tarayıcıda gerçek zamanlı el takibi. Parmak konumlarına bakan kural tabanlı bir sınıflandırıcı şu an bir düzine kadar temel işareti (Merhaba, Evet, Hayır, Tamam, Bekle, Yardım gibi) tanıyor
- **Sesli çıktı:** algılanan işaret tarayıcının konuşma sentezi ile Türkçe okunur
- **Cümle oluşturma:** art arda algılanan işaretler birleştirilip okunabilir

## Teknolojiler

- React 19 + Vite
- MediaPipe Hands (`@mediapipe/hands`, `camera_utils`, `drawing_utils`)
- Web Speech API (`speechSynthesis`, `tr-TR`)

## Çalıştırma

```bash
npm install
npm run dev
```

Kamera modu için tarayıcının kamera izni gerekir; `localhost` üzerinde çalışır.

## Proje yapısı

```
src/
├── components/   # Header, SearchBar, CategoryFilter, SignCard, SignModal, CameraView
├── pages/        # Home, Categories, About
└── data/signs.js # işaret verisi
```

## Sonraki adımlar

- Kural tabanlı tanımanın yerine el noktalarıyla eğitilmiş bir model
- Hareketli (iki aşamalı) işaretler için zaman serisi desteği
