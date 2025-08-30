export default function Page() {
  const sections = [
    { id: "AboutUs", title: "AboutUs" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-card text-card-foreground border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-28">
          <h1 className="text-pretty text-3xl font-semibold leading-tight md:text-5xl">
            Welcome to Our Website
          </h1>
          <p className="mt-4 max-w-prose text-muted-foreground">
            Scroll down to see the navbar hide. Scroll up to reveal it. It also compacts and adds a subtle shadow after
            you start scrolling.
          </p>
        </div>
      </section>

      {/* Filler content for scrolling */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="prose prose-slate dark:prose-invert">
          <p>
            Keep scrolling to test the behavior. The header uses token-based colors, works in dark mode, and supports a
            mobile menu.
          </p>
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <h2 className="text-pretty text-2xl font-semibold md:text-3xl">{s.title}</h2>
            <p className="mt-4 max-w-prose text-muted-foreground">
              We started with a simple idea: to create something meaningful that adds value to people’s lives. With dedication, innovation, and customer-first thinking, we’ve grown into a trusted brand. Our mission is to inspire and empower through everything we do.
            </p>
            
          </div>
        </section>
      ))}
    </div>
  )
}
