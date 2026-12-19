import Overview from "../content/overview.mdx";
import Method from "../content/method.mdx";
import Explorer from "../components/Explorer";
export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-5 md:px-12">
      <header className="flex justify-between items-center py-6 border-b border-stone-300">
        <div className="flex items-center gap-3 font-semibold text-xl">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
            <rect width="32" height="32" rx="8" fill="#104f48" />
            {[0, 5, 10].map((i) => (
              <path
                key={i}
                d={`M5 ${9 + i} Q14 ${21 + i} 27 ${5 + i}`}
                stroke="#adedd2"
                fill="none"
                strokeWidth="1.6"
              />
            ))}
          </svg>
          Kelvin
        </div>
        <nav className="flex gap-6 text-sm">
          <a href="#figure">Figure</a>
          <a href="#method">Method</a>
          <a href="https://github.com/KelvinCMU">GitHub ↗</a>
        </nav>
      </header>
      <section className="py-10 md:pt-14">
        <small>Quantitative finance &nbsp; / &nbsp; Study 01</small>
        <Overview />
      </section>
      <Explorer />
      <article id="method" className="max-w-3xl pb-20 pt-6">
        <Method />
      </article>
    </main>
  );
}
