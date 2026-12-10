import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Scale, Gavel, Lock, ShieldCheck, FileText, Siren } from "lucide-react";

import photo from "../assets/IMG_0293.png";

const Scales3D = lazy(() => import("../components/Scales3D"));

const WHATSAPP = "https://wa.me/5534991944292?text=" + encodeURIComponent("Olá, Dr. Fabiano! Gostaria de agendar uma consulta.");
const INSTAGRAM = "https://www.instagram.com/dr.fabianomelo";

function WhatsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5 2.54 0 4.93.99 6.72 2.79a9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5m8.09-17.6A11.36 11.36 0 0 0 12.05.5C5.75.5.62 5.62.62 11.92c0 2.01.53 3.98 1.53 5.71L.53 23.5l6.03-1.58a11.4 11.4 0 0 0 5.48 1.4h.01c6.3 0 11.43-5.13 11.43-11.43 0-3.05-1.19-5.92-3.35-8.08" />
    </svg>
  );
}

function InstaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fabiano Melo — Advogado Criminalista" },
      { name: "description", content: "Fabiano Melo, advogado criminalista. Defesa criminal estratégica, de flagrantes ao Tribunal do Júri." },
      { property: "og:title", content: "Fabiano Melo — Advogado Criminalista" },
      { property: "og:description", content: "Defesa criminal firme, ética e estratégica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const areas = [
  { icon: Siren, t: "Flagrante e Prisões", d: "Atendimento imediato em delegacias, audiências de custódia e pedidos de liberdade." },
  { icon: Lock, t: "Habeas Corpus", d: "Medidas urgentes contra prisões ilegais e constrangimentos à sua liberdade." },
  { icon: Gavel, t: "Tribunal do Júri", d: "Defesa técnica e estratégica em crimes dolosos contra a vida, do inquérito ao plenário." },
  { icon: FileText, t: "Inquérito e Investigação", d: "Acompanhamento de depoimentos, investigações policiais e procedimentos do Ministério Público." },
  { icon: ShieldCheck, t: "Crimes Econômicos", d: "Defesa em crimes tributários, lavagem de dinheiro, estelionato e crimes empresariais." },
  { icon: Scale, t: "Recursos Criminais", d: "Apelações, revisões criminais e atuação nos tribunais superiores." },
];

const steps = [
  ["01", "Escuta", "Uma conversa sigilosa para entender os fatos em profundidade."],
  ["02", "Diagnóstico", "Análise técnica das provas, riscos e teses de defesa."],
  ["03", "Estratégia", "Um plano claro, com prazos, custos e próximos passos."],
  ["04", "Atuação", "Execução firme e comunicação constante até o resultado."],
];

function Index() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { void import("../components/Scales3D"); const t = setTimeout(() => setLoaded(true), 1400); return () => clearTimeout(t); }, []);

  return (
    <div className="grain relative bg-background text-foreground">
      {/* Intro */}
      <div aria-hidden className={`intro fixed inset-0 z-50 flex items-center justify-center bg-background ${loaded ? "intro-out" : ""}`}>
        <div className="overflow-hidden">
          <p className="intro-word font-display text-5xl italic text-primary md:text-7xl">Fabiano Melo</p>
        </div>
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
          <a href="#topo" className="font-display text-xl tracking-wide text-foreground">F<span className="text-primary">.</span>M</a>
          <div className="flex items-center gap-10 text-xs uppercase tracking-[0.3em] text-foreground [&>a]:hidden md:[&>a]:inline">
            <a href="#sobre" className="link-u">Sobre</a>
            <a href="#atuacao" className="link-u">Atuação</a>
            <a href="#metodo" className="link-u">Método</a>
            <a href="#contato" className="link-u">Contato</a>
            <span className="flex items-center gap-4">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition-opacity hover:opacity-60"><WhatsIcon className="h-4 w-4" /></a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition-opacity hover:opacity-60"><InstaIcon className="h-4 w-4" /></a>
            </span>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="topo" className="relative flex min-h-screen items-end overflow-hidden">
        <div className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-[1500ms] ${loaded ? "opacity-90" : "opacity-0"}`}>
          <ClientOnly fallback={null}>
            {loaded && <Suspense fallback={null}><Scales3D /></Suspense>}
          </ClientOnly>
        </div>
        <div className="glow pointer-events-none absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
          <p className={`hero-in mb-6 text-xs uppercase tracking-[0.4em] text-muted-foreground ${loaded ? "go" : ""}`} style={{ transitionDelay: "100ms" }}>
            Advogado Criminal
          </p>
          <h1 className="font-display leading-[0.85] tracking-tight">
            <span className="block overflow-hidden pb-[0.12em]"><span className={`hero-line block text-[18vw] md:text-[11vw] ${loaded ? "go" : ""}`}>Fabiano</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span className={`hero-line block pl-[3vw] text-[18vw] italic text-primary md:text-[11vw] ${loaded ? "go" : ""}`} style={{ transitionDelay: "150ms" }}>Melo</span></span>
          </h1>
          <div className={`hero-in mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end ${loaded ? "go" : ""}`} style={{ transitionDelay: "450ms" }}>
            <p className="max-w-md text-lg text-muted-foreground">
              Quando a sua liberdade está em jogo, cada minuto conta. Defesa criminal firme e estratégica, da delegacia ao tribunal.
            </p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-gold group inline-flex items-center gap-3 self-start px-8 py-4 text-sm uppercase tracking-[0.25em]">
              Agendar consulta <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="relative z-10 bg-background/85">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 md:grid-cols-12 md:px-10">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">— O advogado</p>
            <div className="group relative mt-8 overflow-hidden">
              <img
                src={photo}
                alt="Fabiano Melo, advogado criminalista"
                loading="lazy"
                width={1206}
                height={1493}
                className="aspect-[4/5] w-full object-cover grayscale-[35%] transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/30" />
            </div>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-display text-4xl leading-tight md:text-6xl">
                Todo acusado merece <em className="text-primary">uma defesa</em> à altura.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Fabiano Melo é advogado criminalista e conduz cada defesa de forma próxima e pessoal. Sua atuação une rigor técnico, leitura estratégica
                do processo e sigilo absoluto — para proteger sua liberdade e seus direitos em cada etapa.
              </p>
            </Reveal>
            <Reveal delay={250} className="mt-16 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {[["+10", "anos de atuação"], ["+500", "clientes atendidos"], ["100%", "dedicação pessoal"]].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-4xl text-primary md:text-6xl">{n}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{l}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Áreas */}
      <section id="atuacao" className="relative z-10 bg-card">
        <div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
          <Reveal className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl md:text-8xl">Áreas de<br /><em className="text-primary">atuação</em></h2>
            <p className="max-w-sm text-muted-foreground">Defesa criminal em todas as fases, com atendimento 24 horas para casos urgentes.</p>
          </Reveal>
          <div className="border-t border-border">
            {areas.map((a, i) => (
              <Reveal key={a.t} delay={i * 60}>
                <div className="area group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-6 border-b border-border py-8 md:grid-cols-[80px_1fr_1.2fr_auto] md:gap-10">
                  <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                  <h3 className="font-display text-3xl transition-all duration-500 group-hover:translate-x-3 group-hover:text-primary md:text-5xl">{a.t}</h3>
                  <p className="col-span-2 text-muted-foreground md:col-span-1">{a.d}</p>
                  <a.icon className="hidden h-6 w-6 text-primary transition-transform duration-500 group-hover:rotate-12 md:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Método */}
      <section id="metodo" className="relative z-10 bg-background/85">
        <div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
          <Reveal><p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary">— Método</p></Reveal>
          <Reveal><h2 className="mb-20 max-w-3xl font-display text-4xl md:text-6xl">Clareza do início ao fim.</h2></Reveal>
          <div className="grid gap-px bg-border md:grid-cols-4">
            {steps.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120} className="bg-background p-8 md:p-10">
                <p className="font-display text-6xl text-primary/40">{n}</p>
                <h3 className="mt-8 font-display text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="relative z-10 bg-card">
        <Reveal className="mx-auto max-w-5xl px-6 py-40 text-center md:px-10">
          <p className="font-display text-3xl italic leading-snug md:text-5xl">
            “A defesa é a última trincheira da liberdade — e ninguém deve <span className="text-primary">enfrentá-la sozinho</span>.”
          </p>
          <p className="mt-10 text-xs uppercase tracking-[0.4em] text-muted-foreground">Fabiano Melo</p>
        </Reveal>
      </section>

      {/* Contato */}
      <section id="contato" className="relative z-10 overflow-hidden bg-background">
        <div className="glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-6 py-32 md:px-10">
          <Reveal>
            <p className="mb-8 text-xs uppercase tracking-[0.4em] text-primary">— Vamos conversar</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group block font-display text-[14vw] leading-[0.9] md:text-[9vw]">
              Fale com<br /><em className="text-primary transition-colors group-hover:text-foreground">o advogado</em>
              <ArrowUpRight className="ml-4 inline h-[0.6em] w-[0.6em] transition-transform duration-500 group-hover:translate-x-4 group-hover:-translate-y-4" />
            </a>
          </Reveal>
          <div className="mt-24 grid gap-10 border-t border-border pt-10 text-sm text-muted-foreground md:grid-cols-3">
            <div><p className="mb-2 text-xs uppercase tracking-[0.3em] text-foreground">E-mail</p>contato@fabianomelo.adv.br</div>
            <div><p className="mb-2 text-xs uppercase tracking-[0.3em] text-foreground">Telefone</p>(34) 99194-4292</div>
            <div><p className="mb-2 text-xs uppercase tracking-[0.3em] text-foreground">Escritório</p>Plantão 24h para flagrantes</div>
          </div>
          <p className="mt-20 text-xs text-muted-foreground">© {new Date().getFullYear()} Fabiano Melo Advocacia Criminal. Todos os direitos reservados.</p>
        </div>
      </section>
    </div>
  );
}
