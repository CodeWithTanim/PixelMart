export function PixelMartLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/Logo.png"
        alt="PixelMart Logo"
        className="h-10 w-10 shrink-0 rounded-xl object-contain"
      />
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-[#25251F]"}`}>
        Pixel<span className="text-[#515A38]">Mart</span>
      </span>
    </div>
  );
}
