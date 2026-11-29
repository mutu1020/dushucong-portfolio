import { assetUrl } from "@/lib/base-path";

export function ContactDesk({ hasQr }: { hasQr: boolean }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.28em] text-[#7A6244]">CONTACT</p>
      <h2 className="mt-4 text-3xl leading-tight text-[#1C1B19] sm:text-4xl">扫码，加个微信。</h2>
      <p className="mt-4 text-sm leading-7 text-[#3F3D39]">关于 AI、内容和新的可能。</p>
      <div className="mt-8">
        {hasQr ? (
          <a href={assetUrl("/wechat-qr.png")} download className="inline-block bg-white p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/wechat-qr.png")} alt="杜书从的微信二维码" width={220} height={220} className="size-44" />
          </a>
        ) : (
          <div className="grid size-36 place-items-center border border-black/10 bg-white p-3 text-center text-[11px] leading-5 text-[#3F3D39]">
            微信二维码还没放进站点。这里留空，避免加错人。
          </div>
        )}
        {hasQr ? (
          <a href={assetUrl("/wechat-qr.png")} download className="mt-3 block font-mono text-[11px] tracking-[0.14em] text-[#7A6244]">
            保存二维码
          </a>
        ) : null}
      </div>
    </div>
  );
}
