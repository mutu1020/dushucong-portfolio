import { assetUrl } from "@/lib/base-path";

const mindMap = "/works/02-libtv-outline.png";
const boards = ["/works/03-storyboard-01-04.png", "/works/03-storyboard-05-08.png"];

const frame = "max-h-[320px] w-full rounded-[1.15rem] bg-[#F7F5F1] object-contain object-left ring-1 ring-black/10";
const pair = "grid items-start gap-6 lg:grid-cols-[minmax(200px,380px)_minmax(0,1fr)] lg:gap-10";

export function VoiceoverCase({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Title = heading;

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.22em] text-[#5C5954]">案例</p>
      <Title className="font-display mt-3 text-4xl leading-tight text-[#1C1B19] sm:text-5xl">
        「AI 科技口播短视频项目」案例
      </Title>
      <div className="mt-5 max-w-3xl space-y-3 text-sm leading-7 text-[#3F3D39] sm:text-base">
        <p>思维导图展示策划层，分镜表展示执行层，前后呼应，比单独放两张零散图更能体现完整能力链。</p>
        <p>选题角度、景别 / 机位 / 画面 / 台词 / 音效花字、口播文案节奏、后期包装点设计。</p>
      </div>
      <div className="mt-8 space-y-8">
        <div className={pair}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl(mindMap)} alt="策划层思维导图" className={frame} />
          <p className="text-sm leading-7 text-[#1C1B19]">策划层。思维导图。</p>
        </div>
        <div className={pair}>
          <div className="space-y-4">
            {boards.map((file) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={file} src={assetUrl(file)} alt="执行层分镜表" className={frame} />
            ))}
          </div>
          <p className="text-sm leading-7 text-[#1C1B19]">执行层。读心术分镜表。</p>
        </div>
      </div>
    </div>
  );
}
