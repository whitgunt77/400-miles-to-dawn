# 400 Miles to Dawn — 2026 Year in Review

An interactive, retro analog road-trip journal and medium-format photography log chronicling **Elise O'Connell's** 2026 cross-country journey-trading hospital night shifts in Minneapolis for a converted 2014 Sprinter van, 120 medium-format sunrise photography, and a midnight indie radio broadcast on FM 88.9.

🔗 **Live Demo:** [400-miles-to-dawn.vercel.app](https://400-miles-to-dawn.vercel.app)

---

## ✨ Features

- **Chronological 6-Chapter Route:** Full-screen, mobile-friendly sections tracing Elise's 34,800-mile journey from January to December 2026, complete with custom retro vector sunrise & highway illustrations.
- **Live Horizon Odometer & Frequency Navigation:** Fixed vintage radio header (`FM 88.9`) that tracks active chapters and updates the mechanical mileage readout as you scroll.
- **Interactive Field Tapes & Camera Logs:** Clicking any medium-format photo card or **"Listen In"** button opens a behine-the-scenes cassette deck modal featuring:
  - Full midnight call-in and field tape transcripts.
  - Original `.wav` voice recordings paired with real-time synthesized ambient soundscapes built with **Tone.js** (diesel cabin hum, Pacific surf swells, Montana thunderstorm rain, prairie wind chimes, Portland gallery chords, and Lake Superior winter wind).
  - Medium-format camera, lens, and film stock notes (`Mamiya 7II`, `Hasselblad 500C/M`, `Rolleiflex 2.8F`, `Pentax 67`).
- **2027 Route Postcard Guestbook:** An interactive airmail postcard board where listeners can stamp and pin road-trip stop suggestions for 2027 (persisted locally via `localStorage` without collecting personal contact information).

---

## 🎨 Visual & Color System

Styled after mid-century analog field logs, 120 film contact sheets, and vintage dashboard radio dials:

| Token               | Hex       | Role                                                     |
| :------------------ | :-------- | :------------------------------------------------------- |
| **Ocean Turquoise** | `#087F8C` | Secondary accents, coastal horizons & guestbook backdrop |
| **Poppy Red**       | `#F25C54` | On-air indicators, action buttons & sunrise highlights   |
| **Deep Navy**       | `#183B57` | Ink borders, hard offset shadows & closing sign-off      |
| **Lemon Yellow**    | `#F6CF57` | Odometer readout, active chapter pills & sun discs       |
| **Shell Cream**     | `#F8ECDD` | Textured archival paper background                       |

---

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Audio Synthesis:** Tone.js + HTML5 Web Audio
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## 🚀 Running Locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/whitgunt77/400-miles-to-dawn.git
   cd 400-miles-to-dawn
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```text
400-miles-to-dawn/
├── public/
│   └── audio/         # Field tape voice recordings (Chapters 01-06)
├── src/
│   ├── App.jsx        # Main interactive timeline, SVG art, Tone.js audio & guestbook
│   ├── index.css      # Tailwind CSS import
│   └── main.jsx       # React entry point
├── index.html         # Document metadata & root mount
└── package.json       # Project dependencies & scripts
```
