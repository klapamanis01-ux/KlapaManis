// Fallback instan saat halaman server sedang memuat data (Suspense boundary Next.js).
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[40] bg-[#FAF6EE] overflow-hidden pointer-events-none">
      <div className="hidden md:flex h-full w-full">
        <div className="w-[64%] h-full px-[5%] py-7 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E7D9B8] animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-[#E7D9B8] animate-pulse" />
                <div className="h-2 w-16 rounded bg-[#EFE7D3] animate-pulse" />
              </div>
            </div>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-3 w-12 rounded-full bg-[#EFE7D3] animate-pulse" />
              ))}
            </div>
          </div>
          <div className="mt-16 space-y-4 flex-1">
            <div className="h-3 w-32 rounded bg-[#E7D9B8] animate-pulse" />
            <div className="h-9 w-72 rounded-lg bg-[#E7D9B8]/80 animate-pulse" />
            <div className="h-9 w-56 rounded-lg bg-[#EFE7D3] animate-pulse" />
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="rounded-2xl border border-[#EFE7D3] bg-white/60 p-3 space-y-3">
                  <div className="h-28 rounded-xl bg-[#EFE7D3] animate-pulse" />
                  <div className="h-3 w-3/4 rounded bg-[#E7D9B8] animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-[36%] h-full bg-[#E7D9B8]/45 animate-pulse" />
      </div>

      {/* Mobile skeleton */}
      <div className="md:hidden h-full flex flex-col">
        <div className="h-[42svh] w-full bg-[#E7D9B8]/60 animate-pulse" />
        <div className="flex-1 -mt-6 rounded-t-[30px] bg-[#FAF6EE] p-5 space-y-4 relative z-10">
          <div className="h-6 w-44 rounded bg-[#E7D9B8] animate-pulse" />
          <div className="h-52 w-full rounded-2xl bg-[#EFE7D3] animate-pulse" />
          <div className="h-16 w-full rounded-2xl bg-[#EFE7D3] animate-pulse" />
        </div>
      </div>

      {/* Indikator kecil di tengah */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-full bg-white/85 backdrop-blur px-4 py-2 shadow-lg border border-[#E7D9B8]">
        <span className="w-3.5 h-3.5 rounded-full border-2 border-[#C08A3E]/30 border-t-[#C08A3E] animate-spin" />
        <span className="text-[11px] font-semibold tracking-wider text-[#1E3124]/70">Memuat...</span>
      </div>
    </div>
  )
}
