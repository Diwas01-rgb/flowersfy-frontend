export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-[#FAF7F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-serif text-lg text-[#3F5138]">Flowersfy</p>
        <p className="text-sm text-stone-500">
          Fresh arrangements, cut and delivered the same day.
        </p>
        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} Flowersfy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
