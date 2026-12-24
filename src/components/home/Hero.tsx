import { ButtonLink } from "@/components/dws/ButtonLink";
import { HeroShowcase } from "@/components/home/HeroShowcase";

const pillars = [
  { title: "Design", description: "Identidade que marca." },
  { title: "Performance", description: "Velocidade que importa." },
  { title: "Conversão", description: "Estratégia que conecta." },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pt-32 pb-16 md:px-6 md:pb-24 lg:px-8 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,rgba(0,112,243,0.18),transparent_58%)]" />
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.15em] text-[#9CC8FF] uppercase">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#0070F3] shadow-[0_0_14px_#0070F3]" />
              Estúdio digital independente
            </p>
            <h1 className="text-[2.25rem] leading-[1.06] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-[clamp(3rem,4.6vw,4rem)]">
              Seu negócio merece ser{" "}
              <span className="bg-gradient-to-br from-white to-[#79B4FF] bg-clip-text text-transparent">
                impossível de ignorar.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
              Criamos sites sob medida para empresas que valorizam design, rapidez e uma experiência que facilita o contato com seus clientes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="#contato" className="w-full !h-14 !rounded-full !px-8 shadow-[0_8px_32px_rgba(0,112,243,0.22)] sm:w-auto">
                Iniciar meu projeto <span aria-hidden="true" className="ml-2">↗</span>
              </ButtonLink>
              <ButtonLink href="#trabalhos" variant="secondary" className="w-full !h-14 !rounded-full !px-8 sm:w-auto">
                Explorar projetos <span aria-hidden="true" className="ml-2">↓</span>
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-[#A1A1AA]">7 a 14 dias para publicar · Resposta em até 24h</p>
          </div>
          <div className="relative min-w-0 rounded-[24px] border border-white/15 bg-white/[0.04] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
              </div>
              <span className="text-xs font-medium tracking-wide text-[#A1A1AA]">DWS / Projetos demonstrativos</span>
            </div>
            <HeroShowcase />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#B4B4BE]">
              <span>Design sob medida</span>
              <span>Desktop · Mobile</span>
            </div>
          </div>
        </div>
        <ul className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-16">
          {pillars.map((pillar, index) => (
            <li key={pillar.title} className="min-w-0">
              <p className="text-xs font-medium tracking-[0.12em] text-[#9CC8FF] uppercase">
                {String(index + 1).padStart(2, "0")} / {pillar.title}
              </p>
              <p className="mt-2 text-base font-medium text-white">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
