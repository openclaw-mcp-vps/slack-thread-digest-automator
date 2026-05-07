export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase border border-[#30363d]">
          Slack Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-summarize long Slack threads for busy teams
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop drowning in 80-message threads. Our bot watches your Slack channels and posts a crisp AI summary the moment a thread gets too long — so your team stays in sync without the scroll.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get started for $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to connect Slack. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-6 text-center">
        {[
          ["⚡", "Instant summaries", "Posted automatically when threads hit your threshold"],
          ["🔒", "Secure OAuth", "Read-only Slack access — we never store your messages"],
          ["🎛️", "Configurable", "Set the message count that triggers a digest per channel"]
        ].map(([icon, title, desc]) => (
          <div key={title as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-semibold text-white mb-1">{title}</div>
            <div className="text-sm text-[#8b949e]">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited Slack workspaces",
              "AI summaries via GPT-4o",
              "Configurable thread threshold",
              "Priority email support",
              "Cancel anytime"
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Subscribe now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-6">
          {[
            [
              "How does it connect to Slack?",
              "You install the app via Slack OAuth. We request only the scopes needed to read thread messages and post replies — no admin access required."
            ],
            [
              "Does it store my Slack messages?",
              "No. Messages are fetched on-demand, summarized in real time by OpenAI, and never persisted on our servers."
            ],
            [
              "Can I choose which channels are monitored?",
              "Yes. After connecting, you pick exactly which channels and threads the bot watches, and you set the message threshold per channel."
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Slack Thread Digest Automator. Not affiliated with Slack Technologies.
      </footer>
    </main>
  );
}
