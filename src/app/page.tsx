import Image from "next/image";
import {
  Anchor,
  ArrowDown,
  ArrowRight,
  Factory,
  Gauge,
  Globe2,
  Route,
  Ship,
  TrendingDown,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { PortMap } from "@/components/PortMap";
import { Reveal } from "@/components/Reveal";
import { VideoBackground } from "@/components/VideoBackground";
import {
  dashboardAnswers,
  oilFlowStages,
  ports,
  postArrivalQuestions,
  refineryLinks,
  routeComparisons,
  utilizationIllustration,
} from "@/data/logistics";
import { utilizationStatus } from "@/lib/utilization";

const totalCapacity = ports.reduce((sum, port) => sum + port.capacityMtpa, 0);
const totalUtilization = ports.reduce((sum, port) => sum + port.utilizationMtpa, 0);
const spareCapacity = totalCapacity - totalUtilization;
const cheapestPort = [...ports].sort((a, b) => a.landedCostUsdPerBbl - b.landedCostUsdPerBbl)[0];

const stageIcons = [Globe2, Ship, Anchor, Factory];
const answerIcons = [Anchor, TrendingDown, Factory, Gauge];

const kpis = [
  { label: "Crude terminals", value: `${ports.length}` },
  { label: "Total capacity", value: `${totalCapacity.toFixed(0)} MTPA` },
  { label: "Spare capacity", value: `${spareCapacity.toFixed(1)} MTPA` },
  { label: "Lowest landed cost", value: `$${cheapestPort.landedCostUsdPerBbl.toFixed(1)}/bbl` },
];

const dayNightShots = [
  { day: "/images/day1.png", night: "/images/dark1.png", caption: "Refinery tank farm" },
  { day: "/images/day2.png", night: "/images/dark2.png", caption: "Crude jetty and cranes" },
  { day: "/images/day3.png", night: "/images/dark3.png", caption: "Storage and pipeline grid" },
];

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </div>
  );
}

export default function Home() {
  const routeRows = routeComparisons.map((route) => {
    const rows = route.ports.map((p) => ({
      ...p,
      landed: p.freightUsdPerBbl + p.dutiesUsdPerBbl + p.avgUnitPriceUsdPerBbl,
    }));
    const best = Math.min(...rows.map((r) => r.landed));
    return { ...route, rows, best };
  });

  return (
    <>
      <Navbar />

      {/* ---------------- Hero with tanker video ---------------- */}
      <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <VideoBackground
          src="/videos/tankers.mp4"
          poster="/videos/tankers-poster.jpg"
          overlayClassName="bg-gradient-to-b from-black/75 via-black/45 to-black/85"
        />
        <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              HPCL marine logistics intelligence
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every barrel on the right ship, <span className="text-gradient">to the right port.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              One dashboard for HPCL crude imports: compare ports, freight routes and refinery links, spot idle capacity and
              pick the cheapest landed barrel before the vessel reaches Indian waters.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#ports"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
              >
                Explore the port network <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#routes"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Compare routes
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:max-w-4xl lg:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                <p className="text-xl font-bold text-white sm:text-2xl">{kpi.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/70">{kpi.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <a
          href="#journey"
          aria-label="Scroll to content"
          className="nudge absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/30 p-2 text-white/80"
        >
          <ArrowDown className="h-5 w-5" />
        </a>
      </section>

      <main className="relative">
        <div className="bg-glow" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        {/* ---------------- Oil flow journey ---------------- */}
        <section id="journey" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="The oil flow" title="From foreign wellhead to Indian consumer">
            Crude moves through four hand-offs. Each one is a decision about cost, capacity and time.
          </SectionHeading>

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flow-line absolute left-[12%] right-[12%] top-[52px] -z-10 hidden h-0.5 lg:block" aria-hidden="true" />
            {oilFlowStages.map((stage, index) => {
              const Icon = stageIcons[index] ?? Ship;
              return (
                <Reveal key={stage.label} delay={index * 0.08}>
                  <article className="panel card-3d relative h-full p-6">
                    <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-on-brand shadow-lg">
                      <Icon className="h-7 w-7" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Stage {index + 1}</p>
                    <h3 className="mt-2 text-lg font-semibold text-fg">{stage.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{stage.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------------- The challenge ---------------- */}
        <section id="challenge" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="The challenge" title="Idle capacity is money left at the jetty">
            Only a handful of Indian ports have crude jetties, single point moorings and HPCL-connected pipelines, so every
            routing choice matters.
          </SectionHeading>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="panel h-full p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow">Capacity vs use</p>
                    <h3 className="mt-2 text-2xl font-bold text-fg">What underutilized really means</h3>
                  </div>
                  <span className="rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold text-brand">
                    {utilizationIllustration.actual} of {utilizationIllustration.capacity} units used
                  </span>
                </div>
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-xs font-medium text-muted">
                    <span>Utilization</span>
                    <span>
                      {Math.round((utilizationIllustration.actual / utilizationIllustration.capacity) * 100)}%
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-bg-soft ring-1 ring-line">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-accent"
                      style={{ width: `${(utilizationIllustration.actual / utilizationIllustration.capacity) * 100}%` }}
                    />
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-fg">
                  {utilizationIllustration.implications.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-danger" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="panel h-full p-6 sm:p-8">
                <p className="eyebrow">After the vessel arrives</p>
                <h3 className="mt-2 text-2xl font-bold text-fg">Four questions every planner must close</h3>
                <ol className="mt-6 space-y-4">
                  {postArrivalQuestions.map((item, idx) => (
                    <li key={item} className="flex items-center gap-4 rounded-2xl border border-line bg-bg-soft p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-on-brand">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-medium text-fg">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dashboardAnswers.map((answer, index) => {
              const Icon = answerIcons[index] ?? Gauge;
              return (
                <Reveal key={answer.question} delay={index * 0.06}>
                  <article className="panel card-3d h-full p-6">
                    <Icon className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-base font-semibold text-fg">{answer.question}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {answer.metrics.map((metric) => (
                        <span key={metric} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
                          {metric}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{answer.insight}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------------- Ports ---------------- */}
        <section id="ports" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <Reveal>
            <div className="relative isolate mb-10 overflow-hidden rounded-3xl px-6 py-16 sm:px-12 sm:py-20">
              <VideoBackground
                src="/videos/port.mp4"
                poster="/videos/port-poster.jpg"
                overlayClassName="bg-gradient-to-r from-black/80 via-black/55 to-black/20"
              />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-300">The port network</p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {totalUtilization.toFixed(1)} of {totalCapacity.toFixed(0)} MTPA in use
              </h2>
              <p className="mt-4 max-w-xl text-white/80">
                Ports above 85% are flagged red, ports below 60% glow green so cargoes can be diverted before queues form.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-5">
            <Reveal className="min-w-0 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
              <div className="panel p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
                  <h3 className="text-lg font-semibold text-fg">Terminals and refinery links</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />Overloaded</span>
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />Busy</span>
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />Underused</span>
                    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent-2" />Refinery</span>
                  </div>
                </div>
                <div className="h-[380px] overflow-hidden rounded-2xl sm:h-[480px] lg:h-[560px]">
                  <PortMap ports={ports} refineries={refineryLinks} />
                </div>
              </div>
            </Reveal>

            <div className="min-w-0 space-y-4 lg:col-span-2">
              {ports.map((port, index) => {
                const status = utilizationStatus(port);
                return (
                  <Reveal key={port.id} delay={index * 0.05}>
                    <article className="panel card-3d p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-fg">{port.name}</h3>
                          <p className="text-xs text-muted">{port.city}</p>
                        </div>
                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${status.badge} ${status.text}`}>
                          {status.label}
                        </span>
                      </div>
                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-bg-soft ring-1 ring-line">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${Math.min(status.ratio * 100, 100)}%`, background: status.hex }}
                        />
                      </div>
                      <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <dt className="text-muted">Usage</dt>
                          <dd className="font-semibold text-fg">
                            {port.utilizationMtpa}/{port.capacityMtpa} MTPA
                          </dd>
                        </div>
                        <div>
                          <dt className="text-muted">Utilization</dt>
                          <dd className="font-semibold text-fg">{Math.round(status.ratio * 100)}%</dd>
                        </div>
                        <div>
                          <dt className="text-muted">Landed</dt>
                          <dd className="font-semibold text-fg">${port.landedCostUsdPerBbl.toFixed(1)}</dd>
                        </div>
                      </dl>
                      <p className="mt-3 text-xs leading-relaxed text-muted">{port.notes}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- Day / night operations ---------------- */}
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="Round the clock" title="Day shift, night watch">
            The gallery follows the theme: switch to dark mode to see the same terminals after sundown.
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-3">
            {dayNightShots.map((shot, index) => (
              <Reveal key={shot.caption} delay={index * 0.08}>
                <figure className="panel card-3d overflow-hidden p-0">
                  <div className="relative aspect-[4/3]">
                    <Image src={shot.day} alt={`${shot.caption} by day`} fill sizes="(min-width: 768px) 33vw, 100vw" className="show-light object-cover" />
                    <Image src={shot.night} alt={`${shot.caption} at night`} fill sizes="(min-width: 768px) 33vw, 100vw" className="show-dark object-cover" />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-medium text-fg">{shot.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- Routes ---------------- */}
        <section id="routes" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="Route economics" title="The cheapest landed barrel, side by side">
            Freight, duties and the average crude price added up per discharge port. The lowest total is marked.
          </SectionHeading>
          <div className="grid gap-6 lg:grid-cols-2">
            {routeRows.map((route, index) => (
              <Reveal key={route.id} delay={index * 0.08} className="min-w-0">
                <article className="panel h-full p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-fg">{route.product}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                        <Route className="h-3.5 w-3.5" /> Loads at {route.sourceRegion}
                      </p>
                    </div>
                    <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {route.rows.length} Indian ports
                    </span>
                  </div>
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
                    <table className="w-full min-w-[420px] text-sm">
                      <thead className="bg-bg-soft text-xs uppercase tracking-wide text-muted">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold">Port</th>
                          <th className="px-4 py-3 text-right font-semibold">Freight</th>
                          <th className="px-4 py-3 text-right font-semibold">Duties</th>
                          <th className="px-4 py-3 text-right font-semibold">Crude</th>
                          <th className="px-4 py-3 text-right font-semibold">Landed</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {route.rows.map((row) => {
                          const isBest = row.landed === route.best;
                          return (
                            <tr key={row.name} className={isBest ? "bg-brand-soft" : undefined}>
                              <td className="px-4 py-3 font-medium text-fg">
                                {row.name}
                                {isBest && (
                                  <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold uppercase text-on-brand">
                                    Best
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3 text-right text-muted">${row.freightUsdPerBbl.toFixed(1)}</td>
                              <td className="px-4 py-3 text-right text-muted">${row.dutiesUsdPerBbl.toFixed(1)}</td>
                              <td className="px-4 py-3 text-right text-muted">${row.avgUnitPriceUsdPerBbl.toFixed(1)}</td>
                              <td className="px-4 py-3 text-right font-semibold text-fg">${row.landed.toFixed(1)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-muted">All figures in USD per barrel.</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- Refineries ---------------- */}
        <section id="refineries" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="Port to refinery" title="Send crude to the right CDU every time">
            Each refinery draws from the ports with the shortest pipeline or rail link and spare crude distillation capacity.
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-3">
            {refineryLinks.map((link, index) => (
              <Reveal key={link.refinery} delay={index * 0.08}>
                <article className="panel card-3d h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-2/15 text-accent-2">
                    <Factory className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-fg">{link.refinery}</h3>
                  <p className="text-xs text-muted">{link.location}</p>
                  <p className="mt-4 text-3xl font-bold text-fg">
                    {link.demandMtpa}
                    <span className="ml-1 text-sm font-medium text-muted">MTPA demand</span>
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {link.preferredPorts.map((id) => (
                      <span key={id} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                        {id.charAt(0).toUpperCase() + id.slice(1)}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{link.rationale}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- Vision ---------------- */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
          <Reveal>
            <blockquote className="panel relative overflow-hidden p-8 text-center sm:p-12">
              <p className="eyebrow">HPCL vision</p>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-fg sm:text-xl">
                &ldquo;To be a World Class Energy Company known for caring and delighting customers with high quality products
                and innovative services across domestic and international markets with aggressive growth and delivering
                superior financial performance.&rdquo;
              </p>
            </blockquote>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>HPCL Marine Logistics Dashboard · hackathon prototype with illustrative figures.</p>
          <p>
            Background footage: U.S. Coast Guard and USDA (public domain, via{" "}
            <a className="text-brand hover:underline" href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">
              Wikimedia Commons
            </a>
            ). Map tiles: Esri, OpenStreetMap contributors.
          </p>
        </div>
      </footer>
    </>
  );
}
