export default function Loading() {
  return (
    <div className="bg-[#050913] px-6 py-28 text-[#f6eddf]" aria-busy="true" aria-live="polite">
      <p className="font-mono text-[11px] tracking-[0.28em] text-[#7A6244]">载入中</p>
      <div className="mt-8 h-40 animate-pulse rounded-[1.35rem] bg-white" />
    </div>
  );
}
