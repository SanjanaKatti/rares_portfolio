export default function Home() {
  const navItems = [
    { href: "#about", label: "About" },
    { href: "#name", label: "The Name" },
    { href: "#why", label: "Why RARES" },
    { href: "#who", label: "Who We Are" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#contact", label: "Contact" },
  ];

  const services = [
    "Project Management",
    "Planning",
    "Quality Management Systems",
    "Standard Operating Procedures",
    "Training",
    "Mentorship",
    "Recruitment",
  ];

  const portfolio = [
    {
      title: "Mentorship",
      clients: ["Kattu Construction Technologies", "Geo Marine Associates"],
    },
    {
      title: "Training and Consultancy",
      clients: [
        "Jalavahini Management Services",
        "Kattu Construction Technologies",
        "AB Constructions",
        "Vishal Infrastructure Ltd",
      ],
    },
    {
      title: "SOP and QMS",
      clients: ["Geo Marine Associates", "Kattu Construction Technologies"],
    },
    {
      title: "Project Management Consultancy",
      clients: ["Dalai Lama Trust"],
    },
    {
      title: "HR Recruitment",
      clients: ["Specialist recruitment support for project-focused teams"],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <a
            href="#home"
            className="text-xl font-bold tracking-[0.28em] text-amber-300"
          >
            RARES
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full border border-amber-300/60 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-black"
          >
            Connect
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_32%),radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_25%)]" />
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-amber-300">
                Beyond the Obvious
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-7xl">
                <span className="font-bold text-amber-300">RARES</span> brings
                uncommon depth to project delivery.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300">
                A focused blend of project management, planning, quality
                systems, SOPs, training, mentorship, recruitment, and beyond,
                with value added at every step.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#portfolio"
                  className="rounded-full bg-amber-300 px-6 py-3 text-center text-sm font-bold text-black transition hover:bg-amber-200"
                >
                  View Portfolio
                </a>
                <a
                  href="#why"
                  className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
                >
                  Why RARES
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl shadow-amber-950/30 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Expertise Spectrum
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-zinc-200"
                  >
                    {service}
                  </span>
                ))}
              </div>
              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-5xl font-semibold text-white">30+</p>
                <p className="mt-3 text-zinc-300">
                  years of assorted professional experience brought together to
                  help clients deliver with quality, discipline, and clarity.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-24 border-y border-white/10 bg-zinc-950 px-6 py-20 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
              What RARES Is About
            </p>
            <h2 className="mt-5 text-3xl font-semibold text-white sm:text-5xl">
              One umbrella for services that strengthen delivery from the
              inside out.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              <span className="font-semibold text-amber-300">RARES</span>{" "}
              combines project management, planning, quality management systems,
              standard operating procedures, training, mentorship, and
              recruitment into a connected service portfolio. Each engagement is
              designed to add value through sharper processes, better planning,
              and higher quality outcomes.
            </p>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <article
              id="name"
              className="scroll-mt-24 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                The Name
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-white">
                Rare by design.
              </h2>
              <p className="mt-5 leading-8 text-zinc-300">
                Many organizations offer services across different disciplines.
                <span className="font-semibold text-amber-300">RARES</span>{" "}
                offers them under one umbrella, making the experience
                integrated, practical, and genuinely rare.
              </p>
            </article>

            <article
              id="why"
              className="scroll-mt-24 rounded-[2rem] border border-amber-300/20 bg-amber-300/[0.08] p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                Why RARES
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-white">
                Passion, depth, and a wider lens.
              </h2>
              <p className="mt-5 leading-8 text-zinc-300">
                The differentiator for{" "}
                <span className="font-semibold text-amber-300">RARES</span> is
                the passion it brings to the board, backed by a wide spectrum of
                expertise and a commitment to ensure the client receives only
                the best. We look deeper, examine unseen layers, and pay
                attention to aspects with veiled significance. That is what we
                mean by Beyond the Obvious.
              </p>
            </article>
          </div>
        </section>

        <section
          id="who"
          className="scroll-mt-24 bg-gradient-to-b from-black to-zinc-950 px-6 py-20 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                Who We Are
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-white sm:text-5xl">
                Built from three decades of practical learning.
              </h2>
            </div>
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <p className="text-6xl font-semibold text-amber-300">30+</p>
                <p className="mt-4 text-zinc-300">
                  years of assorted experience across quality, planning,
                  delivery, mentorship, and operational discipline.
                </p>
              </div>
              <p className="text-lg leading-8 text-zinc-300">
                <span className="font-semibold text-amber-300">RARES</span> is
                the brainchild of a professional with more than three decades of
                assorted experience, created to bring career-long learnings to
                teams that value quality delivery, meaningful standard operating
                processes, careful planning, and the impact that cost of quality
                and time have on every project.{" "}
                <span className="font-semibold text-amber-300">RARES</span>{" "}
                works with clients seeking specialists who bring real value to
                the table.
              </p>
            </div>
          </div>
        </section>

        <section id="portfolio" className="scroll-mt-24 px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                  Current Portfolio
                </p>
                <h2 className="mt-5 text-3xl font-semibold text-white sm:text-5xl">
                  Engagements across advisory, systems, and delivery.
                </h2>
              </div>
              <p className="max-w-md text-zinc-400">
                Supporting organizations with mentorship, consulting, SOP and
                QMS development, recruitment, and project management
                consultancy.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {portfolio.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-amber-300/50 hover:bg-zinc-900"
                >
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-300">
                    {item.clients.map((client) => (
                      <li key={client} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
                        <span>{client}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/10 bg-zinc-950 px-6 py-20 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-white/10 bg-black p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                Contact
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-white sm:text-5xl">
                Bring <span className="font-bold text-amber-300">RARES</span>{" "}
                to the board.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-zinc-300">
                For organizations looking for thoughtful planning, disciplined
                systems, and value-driven project support.
              </p>
            </div>
            <address className="not-italic text-zinc-300">
              <p className="font-bold text-amber-300">RARES</p>
              <p className="mt-4 leading-7">
                H003, Shriram Aditya Apartments
                <br />
                Arehalli, BSK 3rd Stage
                <br />
                Bangalore - 560061
              </p>
              <a
                href="tel:+919538337755"
                className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-amber-300"
              >
                Ph: 9538337755
              </a>
            </address>
          </div>
        </section>
      </main>
    </div>
  );
}
