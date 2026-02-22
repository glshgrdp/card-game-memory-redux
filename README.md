# Card Game – Memory Game (React + Redux)

Bu proje React ve Redux Toolkit kullanılarak geliştirilmiş basit bir hafıza (memory card) oyunudur.

Amaç, kart çiftlerini bularak en yüksek puanı elde etmektir.

Proje, verilen demo ve gereksinimlere uygun şekilde hazırlanmıştır.

---

## 🚀 Kullanılan Teknolojiler

- React (Vite)
- Redux Toolkit
- React Redux
- JavaScript (ES6)
- CSS Grid

---

🎮 Oyun Kuralları

Oyun 5x5 (25 kart) şeklinde hazırlanmıştır.

Kartlar her oyun başlangıcında rastgele karıştırılır.

Aynı sembole sahip iki kart bir çifttir.

Puanlama

İki kart açılır ve eşleşmezse:

Kartlar geri kapanır

10 puan düşer

İki kart açılır ve eşleşirse:

Kartlar açık kalır

50 puan eklenir

Kullanıcının toplam puanı ekranın üst kısmında gösterilir.

🔁 Yeniden Oyna

Tüm kartlar açıldığında ekranda:

Yeniden Oyna

butonu görünür.

Bu butona basıldığında:

Kartlar kapanır

Kartlar yeniden karıştırılır

Puan sıfırlanır

Oyun baştan başlar

📁 Proje Klasör Yapısı
src
 ├── app
 │   └── store.js
 ├── components
 │   ├── Board.jsx
 │   ├── Card.jsx
 │   ├── Score.jsx
 │   └── RestartButton.jsx
 ├── features
 │   └── game
 │       └── gameSlice.js
 ├── data
 │   └── symbols.js
 ├── App.jsx
 ├── main.jsx
 └── index.css
🧠 Redux Kullanımı

Oyun state’i Redux Toolkit ile yönetilmektedir.

gameSlice.js içinde:

Kart listesi

Skor

Açık kartlar

Kilit durumu

Oyun bitiş durumu

tutulmaktadır.

Ana action’lar:

flipCard

resolveMismatch

restart

✅ Gereksinimler

✔ Kartlar 5x5 matris üzerine rastgele dağıtılmıştır
✔ Yanlış eşleşmede -10 puan
✔ Doğru eşleşmede +50 puan
✔ Skor ekranda gösterilmektedir
✔ Tüm kartlar açılınca yeniden oynama butonu çıkmaktadır
✔ Redux kullanılmıştır

🧑‍💻 Geliştirici Notu

Bu proje, React ve Redux öğrenme sürecinde geliştirilmiştir.

Amaç:

Component yapısını öğrenmek

Redux state yönetimini uygulamak

Basit oyun mantığı kurmak

Teşekkürler 🙂