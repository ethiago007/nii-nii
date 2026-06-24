import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ---------- Pixel art primitives ----------
const PX = ({ grid, cell = 4, className = "" }) => {
  const cols = grid[0].length;
  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
        imageRendering: "pixelated",
      }}
    >
      {grid.flatMap((row, r) =>
        row.map((c, cI) => (
          <div key={`${r}-${cI}`} style={{ background: c === "." ? "transparent" : c, width: cell, height: cell }} />
        ))
      )}
    </div>
  );
};

const PHOTO_ICON = [
  ["#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441","#d9a441",".","."],
  [".","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3",".",".","."],
  [".","#7ec8e3","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#7ec8e3",".","#f4b942","#f4b942"],
  [".","#7ec8e3","#fff6e0","#7fc76f","#7fc76f","#7fc76f","#7fc76f","#7fc76f","#7fc76f","#fff6e0","#7ec8e3",".","#f4b942","#fffbe6"],
  [".","#7ec8e3","#fff6e0","#4f9a4d","#4f9a4d","#ffd966","#4f9a4d","#4f9a4d","#7fc76f","#fff6e0","#7ec8e3",".","#f4b942","#fffbe6"],
  [".","#7ec8e3","#fff6e0","#4f9a4d","#ffd966","#ffd966","#ffd966","#4f9a4d","#7fc76f","#fff6e0","#7ec8e3",".","#f4b942","#f4b942"],
  [".","#7ec8e3","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0","#7ec8e3",".",".","."],
  [".","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3","#7ec8e3",".",".","."],
];

const LETTER_ICON = [
  [".","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#c9a86a","#fdf6e3","#fdf6e3","#c9a86a","#c9a86a","#fdf6e3","#fdf6e3","#c9a86a","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#c9a86a","#fdf6e3","#c9a86a","#c9a86a","#fdf6e3","#c9a86a","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#fdf6e3","#c9a86a","#fdf6e3","#fdf6e3","#c9a86a","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#ff8fa3","#ff8fa3","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#ff5c77","#ff8fa3","#ff5c77","#ff8fa3","#ff5c77","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#ff5c77","#ff5c77","#ff5c77","#ff5c77","#ff5c77","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#fdf6e3","#ff5c77","#ff5c77","#ff5c77","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  ["#e8d9b5","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#ff5c77","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#fdf6e3","#e8d9b5","."],
  [".","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","#e8d9b5","."],
];

const CAKE_ICON = [
  [".",".","#ff5c77",".","."],
  [".","#ff5c77","#ffd966","#ff5c77","."],
  ["#8b6239","#8b6239","#8b6239","#8b6239","#8b6239"],
  ["#fff6e0","#ff8fa3","#fff6e0","#ff8fa3","#fff6e0"],
  ["#fff6e0","#fff6e0","#fff6e0","#fff6e0","#fff6e0"],
];

const photo = [
  "/photo/photo1.jpg",
  "/photo/photo2.jpg",
  "/photo/photo3.jpg",
  "/photo/photo4.jpg",
  "/photo/photo5.jpg",
  "/photo/photo6.jpg",
];

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Quicksand:wght@400;500;600;700&display=swap');
    .font-pixel { font-family: 'Press Start 2P', monospace; }
    .font-soft  { font-family: 'Quicksand', sans-serif; }
    * { image-rendering: pixelated; }
    @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
    .anim-blink { animation: blink 1s step-start infinite; }
    .scrollbar-pixel::-webkit-scrollbar { width: 10px; }
    .scrollbar-pixel::-webkit-scrollbar-track { background: #e8d9b5; }
    .scrollbar-pixel::-webkit-scrollbar-thumb { background: #c9a86a; border: 2px solid #8b6239; }
  `}</style>
);

const PLACEHOLDER_NAME = "nii";

// ---------- Typewriter hook ----------
function useTypewriter(text, speed = 35, startDelay = 300) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0, interval;
    const t = setTimeout(() => {
      interval = setInterval(() => {
        i++;
        setOut(text.slice(0, i));
        if (i >= text.length) { clearInterval(interval); setDone(true); }
      }, speed);
    }, startDelay);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, [text, speed, startDelay]);
  return { out, done };
}

// ---------- Scene 1: Landing ----------
function LandingScene({ onEnter }) {
  const cloud = [
    [".", "#fff", "#fff", "#fff", "."],
    ["#fff", "#fff", "#fff", "#fff", "#fff"],
    ["#fff", "#fff", "#fff", "#fff", "#fff"],
  ];

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-hidden select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* sky */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #7ec8e3 0%, #a8ddf0 55%, #bdeaf2 100%)" }} />

      {/* sun */}
      <motion.div
        className="absolute top-10 right-10 md:top-14 md:right-16 w-14 h-14 md:w-20 md:h-20"
        style={{ background: "#ffd966", border: "4px solid #2c2c2a" }}
        animate={{ boxShadow: ["0 0 0px 0px rgba(255,217,102,0.0)","0 0 28px 10px rgba(255,217,102,0.65)","0 0 0px 0px rgba(255,217,102,0.0)"] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* clouds */}
      <motion.div className="absolute top-14 left-6 md:left-14 opacity-90"
        animate={{ x: [-10, 10, -10] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
        <PX grid={cloud} cell={8} />
      </motion.div>
      <motion.div className="absolute top-24 right-1/3 opacity-80"
        animate={{ x: [8, -8, 8] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}>
        <PX grid={cloud} cell={6} />
      </motion.div>
      <motion.div className="absolute top-8 left-1/2 opacity-70"
        animate={{ x: [-6, 6, -6] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
        <PX grid={cloud} cell={5} />
      </motion.div>

      {/* hills — vh-anchored so they fill the bottom on any screen */}
      <div className="absolute left-0 right-0" style={{ bottom: "22vh", height: "22vh", background: "#9fd98c",
        clipPath: "polygon(0% 100%, 0% 40%, 15% 25%, 30% 45%, 50% 15%, 68% 40%, 85% 20%, 100% 45%, 100% 100%)" }} />
      <div className="absolute left-0 right-0" style={{ bottom: 0, height: "26vh", background: "#4f9a4d",
        clipPath: "polygon(0% 100%, 0% 55%, 20% 30%, 40% 55%, 60% 25%, 80% 50%, 100% 30%, 100% 100%)" }} />
      <div className="absolute left-0 right-0" style={{ bottom: 0, height: "12vh", background: "#3d7a3c" }} />

      {/* trees */}
      {[
        { left: "5%",  h: 80,  w: 60 },
        { left: "82%", h: 100, w: 72 },
        { left: "18%", h: 60,  w: 48 },
        { left: "72%", h: 68,  w: 52 },
      ].map((t, i) => (
        <motion.div key={i} className="absolute" style={{ bottom: "14vh", left: t.left, transformOrigin: "bottom center" }}
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}>
          <div className="mx-auto" style={{ width: 10, height: t.h * 0.35, background: "#6b4423" }} />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2"
            style={{ width: t.w, height: t.h * 0.7, background: "#3f8a3f",
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)", boxShadow: "inset -6px 0 0 0 rgba(0,0,0,0.15)" }} />
        </motion.div>
      ))}

      {/* button — truly centred in the whole viewport */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
        <motion.button
          onClick={onEnter}
          className="font-pixel text-xs sm:text-sm px-8 py-5 sm:px-10 sm:py-6"
          style={{ background: "#fff6e0", border: "4px solid #2c2c2a", color: "#2c2c2a", cursor: "pointer" }}
          animate={{
            y: [0, -12, 0],
            boxShadow: ["6px 6px 0px 0px #2c2c2a","6px 16px 0px 0px #2c2c2a","6px 6px 0px 0px #2c2c2a"],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 0.88 }}
          whileHover={{ scale: 1.06 }}
          aria-label="Click me to open your birthday surprise"
        >
          ✦ click me ✦
        </motion.button>
        <p className="font-pixel text-[8px] sm:text-[10px] text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
          a little something for you
        </p>
      </div>
    </motion.div>
  );
}

// ---------- File icon ----------
function FileIcon({ grid, label, onClick, delay = 0 }) {
  return (
    <motion.button
      onClick={onClick}
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: delay / 1000, type: "spring", bounce: 0.5 }}
      whileHover={{ y: -6, rotate: [0, -3, 3, -3, 0] }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="p-4" style={{ background: "#fff6e0", border: "3px solid #2c2c2a", boxShadow: "4px 4px 0px 0px #2c2c2a" }}>
        <PX grid={grid} cell={5} />
      </div>
      <span className="font-pixel text-[8px] sm:text-[9px] text-[#2c2c2a] bg-[#fff6e0] px-2 py-1 border-2 border-[#2c2c2a]">
        {label}
      </span>
    </motion.button>
  );
}

// ---------- Scene 2: Desktop ----------
function DesktopScene({ onOpenPhotos, onOpenLetter }) {
  const wholesome = `Happy birthday, ${PLACEHOLDER_NAME}! Today the whole world gets to celebrate the exact same thing I celebrate every single day just by knowing you.`;
  const { out, done } = useTypewriter(wholesome, 28, 500);

  return (
    <motion.div
      className="relative w-full min-h-screen flex flex-col"
      style={{ background: "#bdeaf2" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* grass strip */}
      <div className="absolute bottom-0 left-0 right-0 h-12" style={{ background: "#4f9a4d", borderTop: "4px solid #2c2c2a" }} />

      {/* centred content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-16 gap-12">

        {/* mini website window */}
        <motion.div
          className="w-full max-w-md"
          style={{ background: "#fff6e0", border: "4px solid #2c2c2a", boxShadow: "8px 8px 0px 0px #2c2c2a" }}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, type: "spring", bounce: 0.4 }}
        >
          <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#ffd966", borderBottom: "4px solid #2c2c2a" }}>
            <div className="w-3 h-3" style={{ background: "#ff5c77", border: "2px solid #2c2c2a" }} />
            <div className="w-3 h-3" style={{ background: "#fff6e0", border: "2px solid #2c2c2a" }} />
            <div className="w-3 h-3" style={{ background: "#7fc76f", border: "2px solid #2c2c2a" }} />
            <span className="font-pixel text-[7px] ml-2 text-[#2c2c2a]">for-you.exe</span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center text-center gap-4 min-h-[200px] justify-center">
            <PX grid={CAKE_ICON} cell={7} />
            <p className="font-soft text-base sm:text-lg leading-relaxed text-[#3a3a36]">
              {out}
              {!done && <span className="anim-blink">▌</span>}
            </p>
          </div>
        </motion.div>

        {/* file icons — always a row, nicely spaced */}
        <div className="flex flex-row items-start justify-center gap-12 sm:gap-20">
          <FileIcon grid={PHOTO_ICON} label="photos.zip"  onClick={onOpenPhotos} delay={900}  />
          <FileIcon grid={LETTER_ICON} label="for-you.txt" onClick={onOpenLetter} delay={1100} />
        </div>

        <p className="font-pixel text-[7px] sm:text-[8px] text-[#2c2c2a] opacity-60">
          click a file to open it
        </p>
      </div>
    </motion.div>
  );
}

// ---------- Scene 3: Photo gallery ----------
function PhotoGallery({ onBack }) {
  return (
    <motion.div
      className="w-full min-h-screen px-6 py-10 sm:px-10 sm:py-14"
      style={{ background: "#fdf6e3" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.button
        onClick={onBack}
        className="font-pixel text-[8px] sm:text-[9px] px-4 py-3 mb-10"
        style={{ background: "#fff6e0", border: "3px solid #2c2c2a", boxShadow: "3px 3px 0 0 #2c2c2a" }}
        whileHover={{ x: -3 }} whileTap={{ scale: 0.9 }}
      >
        ← back
      </motion.button>

      <h2 className="font-pixel text-[11px] sm:text-sm text-[#2c2c2a] mb-10 text-center leading-relaxed">
        your moments
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8 max-w-3xl mx-auto">
        {photo.map((src, i) => (
          <motion.div
            key={i}
            className="aspect-square overflow-hidden"
            style={{ border: "4px solid #2c2c2a", boxShadow: "5px 5px 0 0 #2c2c2a" }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.12, type: "spring", bounce: 0.4 }}
            whileHover={{ scale: 1.04, rotate: 1 }}
          >
            <img src={src} alt={`memory ${i + 1}`} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ---------- Scene 4: Letter ----------
function LetterScene({ onBack }) {
  const letterText = `hi ${PLACEHOLDER_NAME},

I wanted to put together something a little different this year, because you deserve more than just a message.

Every year you somehow manage to make the people around you feel a little lighter, a little braver, and a lot more loved, often without even realizing you're doing it.

So today, I just want you to sit back and let it be your turn. Let yourself be celebrated. Let yourself be spoiled a little. You've earned every bit of it.

Happy birthday. Here's to another year of you being exactly, wonderfully you.

With love,
Adio`;

  const { out, done } = useTypewriter(letterText, 14, 400);

  return (
    <motion.div
      className="w-full min-h-screen px-6 py-10 sm:px-10 sm:py-14 flex flex-col items-center"
      style={{ background: "#dff0d8" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-full max-w-2xl">
        <motion.button
          onClick={onBack}
          className="font-pixel text-[8px] sm:text-[9px] px-4 py-3 mb-10"
          style={{ background: "#fff6e0", border: "3px solid #2c2c2a", boxShadow: "3px 3px 0 0 #2c2c2a" }}
          whileHover={{ x: -3 }} whileTap={{ scale: 0.9 }}
        >
          ← back
        </motion.button>

        <motion.div
          className="p-7 sm:p-10 scrollbar-pixel"
          style={{
            background: "#fdf6e3",
            border: "4px solid #2c2c2a",
            boxShadow: "8px 8px 0 0 #2c2c2a",
            maxHeight: "70vh",
            overflowY: "auto",
          }}
          initial={{ opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, type: "spring", bounce: 0.4 }}
        >
          <p className="font-soft text-base sm:text-lg leading-loose whitespace-pre-line text-[#3a3a36]">
            {out}
            {!done && <span className="anim-blink">▌</span>}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ---------- Root app ----------
export default function BirthdaySite() {
  const [scene, setScene] = useState("landing");

  return (
    <div className="w-full min-h-screen" style={{ background: "#bdeaf2" }}>
      <GlobalStyles />
      <AnimatePresence mode="wait">
        {scene === "landing" && <LandingScene key="landing" onEnter={() => setScene("desktop")} />}
        {scene === "desktop" && (
          <DesktopScene
            key="desktop"
            onOpenPhotos={() => setScene("photos")}
            onOpenLetter={() => setScene("letter")}
          />
        )}
        {scene === "photos" && <PhotoGallery key="photos" onBack={() => setScene("desktop")} />}
        {scene === "letter"  && <LetterScene  key="letter"  onBack={() => setScene("desktop")} />}
      </AnimatePresence>
    </div>
  );
}
