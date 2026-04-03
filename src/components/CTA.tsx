export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-indigo-600 py-20 sm:py-28"
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join thousands of teams already building better products. Start your
            free trial today — no credit card required.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="w-full rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-indigo-600 shadow-lg transition-colors hover:bg-indigo-50 sm:w-auto"
            >
              Start Free Trial
            </a>
            <a
              href="#"
              className="w-full rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Talk to Sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
