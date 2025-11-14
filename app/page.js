"use client";

const tiles = [
  // row 1
  { label: "Spotify", bg: "#18D860", type: "logo" },
  { label: "Airbnb", bg: "#FF5A5F", type: "logo" },
  { label: "Available", bg: "#FBBF24", type: "text" },
  { label: "Get Started", bg: "#1664F0", type: "button", span: 2 },
  { label: "BIG\nDOG", bg: "#FBBF24", type: "text", textColor: "#B91C1C" },
  { label: "QR", bg: "#111827", type: "qr" },
  // row 2
  { label: "Apple", bg: "#2563EB", type: "logo" },
  { label: "Logo", bg: "#FACC15", type: "icon" },
  { label: "Antonio", bg: "#E5E7EB", type: "avatarText" },
  { label: "A", bg: "#10B981", type: "logo" },
  { label: "Spiral", bg: "#059669", type: "icon" },
  { label: "Code", bg: "#F97316", type: "icon" },
  { label: "Orange", bg: "#22C55E", type: "icon" },
  // row 3
  { label: "Mia", bg: "#E5E7EB", type: "avatarText" },
  { label: "Mia", bg: "#F9FAFB", type: "text", textColor: "#111827" },
  { label: "Antonio", bg: "#F9FAFB", type: "text", textColor: "#111827" },
  { label: "NVIDIA", bg: "#FACC15", type: "logo", textColor: "#1F2933" },
  { label: "YouTube", bg: "#EF4444", type: "logo" },
  { label: "⚡", bg: "#0EA5E9", type: "icon" },
  { label: "YT", bg: "#FFFFFF", type: "logo", border: "#EF4444", textColor: "#EF4444" },
  // row 4
  { label: "Elizabe", bg: "#F97373", type: "text" },
  { label: "Avatar", bg: "#F97316", type: "avatarText" },
  { label: "Leaf", bg: "#22C55E", type: "icon" },
  { label: "Ethan", bg: "#FACC15", type: "text" },
  { label: "♥", bg: "#0EA5E9", type: "icon" },
  { label: "Available", bg: "#F3F4F6", type: "text", textColor: "#111827" },
  { label: "Available", bg: "#F3F4F6", type: "text", textColor: "#111827" },
];

function Tile({ tile }) {
  const isButton = tile.type === "button";
  const baseClasses =
    "h-16 sm:h-20 rounded-md flex items-center justify-center text-xs sm:text-sm font-medium shadow-sm";
  const buttonClasses =
    "shadow-md hover:shadow-lg transition-shadow cursor-pointer";
  return (
    <div
      className={`${baseClasses} ${tile.span ? "col-span-2" : ""} ${
        isButton ? buttonClasses : ""
      }`}
      style={{
        backgroundColor: tile.bg,
        border: tile.border ? `2px solid ${tile.border}` : "none",
        color: tile.textColor || "#ffffff",
        whiteSpace: "pre-line",
        textAlign: "center",
      }}
    >
      {isButton ? (
        <span className="font-semibold text-base sm:text-lg">
          {tile.label}
        </span>
      ) : (
        tile.label
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-start py-10 px-4 bg-gradient-to-b from-slate-100 to-slate-200">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-kora p-6 md:p-10">
        {/* HEADER */}
        <header className="flex items-center justify-between gap-4 mb-10">
          <div className="text-2xl font-bold text-blue-700 tracking-tight">
            Kora
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-slate-700">
            <a href="#" className="hover:text-black">
              Homepage
            </a>
            <a href="#" className="hover:text-black">
              Buy Space
            </a>
            <a href="#" className="hover:text-black">
              FAQ
            </a>
            <a href="#" className="hover:text-black">
              Blog
            </a>
            <a href="#" className="hover:text-black">
              Contact
            </a>
          </nav>

          <button className="hidden md:flex items-center gap-2 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-500 hover:border-slate-300">
            <span>Search</span>
            <span className="text-slate-400">🔍</span>
          </button>
        </header>

        {/* HERO */}
        <section className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 leading-tight">
            A global social network on a million-pixel grid
          </h1>
          <p className="text-base md:text-lg text-slate-600 mb-6">
            $1 per pixel &mdash; Create your brand feed
          </p>
        </section>

        {/* GRID */}
        <section className="grid grid-cols-4 sm:grid-cols-7 gap-2 md:gap-3 items-stretch">
          {tiles.map((tile, index) => (
            <Tile key={index} tile={tile} />
          ))}

          {/* Mosaico derecho */}
          <div className="hidden sm:block row-span-4 rounded-md overflow-hidden shadow-sm">
            <div className="w-full h-full grid grid-cols-4 grid-rows-8">
              {Array.from({ length: 32 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: [
                      "#F97316",
                      "#0EA5E9",
                      "#FACC15",
                      "#22C55E",
                      "#EF4444",
                      "#6366F1",
                    ][i % 6],
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
