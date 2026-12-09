import fs from 'fs';
import path from 'path';
import Image from "next/image";
import Link from "next/link";

import { PortMap } from "@/components/PortMap";
import PortRouteAnalytics from "@/components/PortRouteAnalytics";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  dashboardAnswers,
  oilFlowStages,
  ports,
  postArrivalQuestions,
  refineryLinks,
  routeComparisons,
  utilizationIllustration,
} from "@/data/logistics";

const navItems = ["ABOUT US"];

const totalCapacity = ports.reduce((sum, port) => sum + port.capacityMtpa, 0);
const totalUtilization = ports.reduce((sum, port) => sum + port.utilizationMtpa, 0);

export default function Home() {
  const imageDirectory = path.join(process.cwd(), 'public/images');
  const imageFiles = fs.readdirSync(imageDirectory);
  const dayImages = imageFiles.filter(file => file.startsWith('day')).map(file => `/images/${file}`);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white text-sm">
        <div className="container mx-auto px-6 py-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-1 text-blue-100">
              <span>Last Updated: {new Date().toLocaleDateString('en-IN')}</span>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="font-medium hover:text-blue-200 cursor-pointer">A+</span>
                <span>|</span>
                <span className="font-medium hover:text-blue-200 cursor-pointer">A-</span>
                <span>|</span>
                <span className="font-medium hover:text-blue-200 cursor-pointer">A</span>
                <span>|</span>
                <span className="font-medium hover:text-blue-200 cursor-pointer">A</span>
              </div>
              <span className="text-blue-300">|</span>
              <div className="flex items-center space-x-4">
                <span className="hover:text-blue-200 cursor-pointer transition-colors">English</span>
                <span className="text-blue-300">|</span>
                <span className="hover:text-blue-200 cursor-pointer transition-colors">हिंदी</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="group">
              <div className="w-72 h-24 relative transform transition-transform duration-300 group-hover:scale-[1.02]">
                <Image 
                  src="/images/logo.png" 
                  alt="HPCL Logo" 
                  fill 
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>
            
            <div className="flex items-center gap-6">
            <nav className="hidden lg:block">
              <ul className="flex space-x-8">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={`
                        relative px-3 py-2 text-sm font-medium
                        transition-colors duration-200
                        ${item === 'ABOUT US' 
                          ? 'text-blue-700 font-semibold' 
                          : 'text-gray-700 hover:text-blue-600'
                        }
                        after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-blue-600
                        after:transition-all after:duration-300 after:w-0
                        hover:after:w-full
                        ${item === 'ABOUT US' ? 'after:w-full' : ''}
                      `}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
            </div>
          </div>
        </div>
      </header>


      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 mb-16 shadow-sm">
          <div className="max-w-3xl">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-wider mb-4">HPCL Marine Logistics</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Optimizing Your Cargo&apos;s Journey with Precision
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Streamline your supply chain with our advanced port, route, and refinery optimization solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg">
                Get Started
              </button>
              <button className="border-2 border-blue-700 text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Oil Flow & Dashboard Value Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Oil Flow */}
            <div className="card-3d bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The Oil Flow Journey</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">From Producers to Consumers</h3>
                    <p className="text-gray-600">Oil flows from foreign producers → ships → Indian ports → refineries → consumers</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Strategic Port Selection</h3>
                    <p className="text-gray-600">Only selected ports like Mumbai and Vizag can handle crude oil due to connected pipelines and cost-effectiveness</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Challenges */}
            <div className="card-3d bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">The Optimization Challenge</h2>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-semibold text-red-800">Underutilized Ports = Wasted Resources</h3>
                  <p className="text-sm text-gray-600 mt-1">Example: If a port has capacity for 20 units but only handles 8, that&apos;s 60% of potential going unused</p>
                </div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="text-blue-600 mr-2">•</div>
                    <span>Which port should we unload at?</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-blue-600 mr-2">•</div>
                    <span>Which route is the most cost-effective?</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-blue-600 mr-2">•</div>
                    <span>Which refinery should receive the shipment?</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-blue-600 mr-2">•</div>
                    <span>Are we overusing some ports while underutilizing others?</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Dashboard Benefits */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">How Our Dashboard Solves These Challenges</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="card-3d bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">1️⃣</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Optimal Port Selection</h3>
                <p className="text-sm text-gray-600">Compare port handling capacities, current utilization, and landed costs to choose the most efficient port</p>
              </div>

              {/* Card 2 */}
              <div className="card-3d bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">2️⃣</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Cost Comparison</h3>
                <p className="text-sm text-gray-600">Instantly see freight costs, duties, and average prices across different routes and ports</p>
              </div>

              {/* Card 3 */}
              <div className="card-3d bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">3️⃣</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Refinery Allocation</h3>
                <p className="text-sm text-gray-600">Match shipments with the nearest or most efficient refinery based on location and current demand</p>
              </div>

              {/* Card 4 */}
              <div className="card-3d bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">4️⃣</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Utilization Insights</h3>
                <p className="text-sm text-gray-600">Visual heatmaps show port capacity vs. usage, highlighting underutilized resources in green and overloaded ones in red</p>
              </div>
            </div>

            <div className="mt-10 bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
              <h3 className="font-semibold text-gray-900 mb-3">The Bottom Line</h3>
              <p className="text-gray-700">By making data-driven decisions, HPCL can optimize its supply chain, reduce costs, and ensure efficient use of port infrastructure. Our dashboard transforms complex logistics data into clear, actionable insights.</p>
            </div>
          </div>
        </section>
        <section className="mb-16">
          <PortRouteAnalytics ports={ports} totalCapacity={totalCapacity} images={dayImages} />
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-md">
          <h3 className="text-xl font-bold text-[#042449]">Vision</h3>
          <p className="mt-3 text-sm text-slate-600">
            “To be a World Class Energy Company known for caring and delighting customers with high quality products and
            innovative services across domestic and international markets with aggressive growth and delivering superior financial
            performance.”
          </p>
        </section>

        <section className="grid gap-6 rounded-3xl bg-white p-8 shadow-md lg:grid-cols-4">
          {oilFlowStages.map((stage, index) => (
            <div key={stage.label} className="card-3d rounded-2xl border border-slate-100 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1458a5]">Stage {index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-[#042449]">{stage.label}</h3>
              <p className="mt-2 text-sm text-slate-600">{stage.description}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#1458a5]">Capacity vs use</p>
                <h2 className="mt-2 text-2xl font-bold text-[#042449]">What underutilized really means</h2>
              </div>
              <span className="rounded-full bg-slate-100 px-4 py-1 text-sm font-semibold text-[#1458a5]">
                Capacity {utilizationIllustration.capacity} → Usage {utilizationIllustration.actual}
              </span>
            </div>
            <p className="mt-4 text-slate-600">
              Every idle MT of capacity is sunk infrastructure, higher per-barrel cost, and a planning miss. The dashboard flags the
              slack instantly.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {utilizationIllustration.implications.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#1458a5]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <div className="mb-2 flex justify-between text-xs text-slate-500">
                <span>Utilization</span>
                <span>{Math.round((utilizationIllustration.actual / utilizationIllustration.capacity) * 100)}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1458a5] to-[#e11d48]"
                  style={{ width: `${(utilizationIllustration.actual / utilizationIllustration.capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-md">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#1458a5]">After the vessel arrives</p>
            <h2 className="mt-2 text-2xl font-bold text-[#042449]">The real fight starts at Indian waters</h2>
            <p className="mt-4 text-slate-600">The dashboard frames the exact operational questions operations teams need to close.</p>
            <ol className="mt-6 space-y-4 text-sm text-slate-700">
              {postArrivalQuestions.map((item, idx) => (
                <li key={item} className="flex gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#1458a5]">
                    {idx + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-md">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#1458a5]">Dashboard storyline</p>
              <h2 className="mt-2 text-3xl font-bold text-[#042449]">Problem → Answer tiles</h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                Each tile combines operational metrics with guidance, so planners see the exact action—switch port, redirect
                freight, reassign refinery draw, or rebalance traffic.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm">
              <p>
                Total capacity covered: <span className="font-semibold text-[#1458a5]">{totalCapacity.toFixed(1)} MTPA</span>
              </p>
              <p>
                Current usage tracked: <span className="font-semibold text-[#1458a5]">{totalUtilization.toFixed(1)} MTPA</span>
              </p>
              <p>
                Spare bandwidth: <span className="font-semibold text-[#e11d48]">{(totalCapacity - totalUtilization).toFixed(1)} MTPA</span>
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-4">
            {dashboardAnswers.map((answer) => (
              <div key={answer.question} className="card-3d rounded-2xl border border-slate-100 bg-white/80 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#1458a5]">
                  {answer.question}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {answer.metrics.map((metric) => (
                    <li key={metric} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#e11d48]" />
                      {metric}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-slate-500">{answer.insight}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="min-w-0 rounded-3xl bg-white p-6 shadow-md">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#042449]">Port Network Map</h3>
              <span className="text-xs text-slate-500">Google Maps layer (API key required)</span>
            </div>
            <div className="h-[420px] overflow-hidden rounded-2xl border border-slate-100">
              <PortMap ports={ports} />
            </div>
          </div>
          <div className="min-w-0 space-y-4">
            {ports.map((port) => {
              const utilization = port.utilizationMtpa / port.capacityMtpa;
              const status =
                utilization >= 0.85
                  ? { label: "Overloaded", color: "text-[#dc2626]", badge: "bg-red-100" }
                  : utilization >= 0.6
                  ? { label: "Warm", color: "text-[#d97706]", badge: "bg-orange-100" }
                  : { label: "Underused", color: "text-[#047857]", badge: "bg-emerald-100" };

              return (
                <article key={port.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[#042449]">{port.name}</h3>
                      <p className="text-xs text-slate-500">{port.city}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.badge} ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-slate-400">Capacity</dt>
                      <dd className="font-semibold text-[#1458a5]">{port.capacityMtpa} MTPA</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-slate-400">Usage</dt>
                      <dd className="font-semibold text-[#1458a5]">{port.utilizationMtpa} MTPA</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-slate-400">Landed cost</dt>
                      <dd className="font-semibold text-[#e11d48]">${port.landedCostUsdPerBbl.toFixed(1)}/bbl</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-slate-400">Pipelines</dt>
                      <dd className="font-semibold">{port.pipelines.join(", ")}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs text-slate-500">{port.notes}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl bg-white p-6 shadow-md lg:grid-cols-2">
          {routeComparisons.map((route) => (
            <div key={route.id} className="min-w-0 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#1458a5]">Route economics</p>
                  <h3 className="text-xl font-semibold text-[#042449]">{route.product}</h3>
                  <p className="text-xs text-slate-500">Load port: {route.sourceRegion}</p>
                </div>
                <span className="rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-600">
                  Comparing {route.ports.length} Indian ports
                </span>
              </div>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-3 py-2 text-left">Port</th>
                      <th className="px-3 py-2 text-right">Freight</th>
                      <th className="px-3 py-2 text-right">Duties</th>
                      <th className="px-3 py-2 text-right">Avg price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {route.ports.map((entry) => (
                      <tr key={entry.name} className="odd:bg-slate-50">
                        <td className="px-3 py-3 font-medium text-[#042449]">{entry.name}</td>
                        <td className="px-3 py-3 text-right text-slate-600">${entry.freightUsdPerBbl.toFixed(1)}</td>
                        <td className="px-3 py-3 text-right text-slate-600">${entry.dutiesUsdPerBbl.toFixed(1)}</td>
                        <td className="px-3 py-3 text-right font-semibold text-[#1458a5]">${entry.avgUnitPriceUsdPerBbl.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-md">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#1458a5]">Port → refinery logic</p>
              <h2 className="text-3xl font-bold text-[#042449]">Send crude to the right CDU every time</h2>
              <p className="mt-3 text-slate-600">
                The dashboard overlays HPCL refineries, demand pull, and pipeline reach so crude is always routed to the closest or
                most cost-efficient CDU.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
              Highlighted ports flash red above 85% utilization. Underused ports glow green for quick diversion cues.
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {refineryLinks.map((link) => (
              <div key={link.refinery} className="card-3d rounded-2xl border border-slate-100 bg-white/80 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#042449]">{link.refinery}</h3>
                <p className="text-xs text-slate-500">{link.location}</p>
                <dl className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-600">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-400">Demand</dt>
                    <dd className="font-semibold text-[#1458a5]">{link.demandMtpa} MTPA</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-400">Preferred ports</dt>
                    <dd className="font-semibold">{link.preferredPorts.map((p) => p.toUpperCase()).join(", ")}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-slate-500">{link.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-3xl bg-white p-6 text-center text-sm text-slate-600 shadow-md">
          Google Maps layer requires <span className="font-semibold text-[#1458a5]">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</span>. Add it to
          <code className="mx-1 rounded bg-slate-100 px-2 py-0.5">.env.local</code> and restart the dev server.
        </footer>
      </main>
    </div>
  );
}
