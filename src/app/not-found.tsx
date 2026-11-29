import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#F2EFE9] px-6 text-[#1C1B19]">
      <p className="font-mono text-[11px] tracking-[0.28em] text-[#7A6244]">404</p>
      <h1 className="mt-4 text-4xl text-[#1C1B19]">这一页不在作品集里</h1>
      <Link href="/" className="mt-8 font-mono text-xs tracking-[0.16em] text-[#7A6244]">
        ← 杜书从
      </Link>
    </div>
  );
}
