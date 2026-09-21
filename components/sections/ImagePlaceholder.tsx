// Drop-in image slot. Replace <ImagePlaceholder /> with:
//   <Image src="/images/yourfile.jpg" alt="..." width={...} height={...} className="..." />
// while keeping the same parent classes.

export default function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={"relative flex items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-brand/30 bg-brand-light " + className}>
      <div className="px-4 py-8 text-center">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto h-10 w-10 text-brand/60">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <p className="mt-2 text-xs font-medium text-brand/80">IMAGE: {label}</p>
      </div>
    </div>
  );
}