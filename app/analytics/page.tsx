import { buildAnalyticsDashboardData } from "@/lib/analytics-dashboard";

const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export default async function AnalyticsPage() {
  const data = await buildAnalyticsDashboardData();

  return (
    <section className="container" style={{ padding: "40px 0 70px" }}>

      {/* ── Header ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">Analytics dashboard</div>
        <h1 style={{ marginTop: 8 }}>Funnel performance</h1>
        <p className="muted" style={{ marginTop: 12 }}>
          Live data from the local event store. Refresh the page to update.
        </p>
      </div>

      {/* ── Totals ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">Totals — all variants</div>
        <div className="divider" />
        <div className="profiles" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", marginBottom: 16 }}>
          <div className="product">
            <strong>{data.totals.pageViews}</strong>
            <p className="muted">Page views</p>
          </div>
          <div className="product">
            <strong>{data.totals.quizStarts}</strong>
            <p className="muted">Quiz starts</p>
          </div>
          <div className="product">
            <strong>{data.totals.quizCompletes}</strong>
            <p className="muted">Quiz completes</p>
          </div>
          <div className="product">
            <strong>{data.totals.emailSubmits}</strong>
            <p className="muted">Emails submitted</p>
          </div>
        </div>
        <div className="profiles" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
          <div className="product">
            <strong>{data.totals.affiliateClicks}</strong>
            <p className="muted">Affiliate clicks</p>
          </div>
          <div className="product">
            <strong>{data.totals.quizAbandons}</strong>
            <p className="muted">Quiz abandons</p>
          </div>
          <div className="product">
            <strong>{data.totals.resultScrolls}</strong>
            <p className="muted">Result page scrolls</p>
          </div>
        </div>
      </div>

      {/* ── Variant A/B/C rows ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">By hero variant</div>
        <h2 style={{ marginTop: 8 }}>A/B/C funnel comparison</h2>
        <div className="divider" />
        <div className="stack">
          {data.rows.map((row) => (
            <div key={row.variant} className="product">
              <div className="product-head">
                <div>
                  <span className="badge">{row.label}</span>
                  <h3 style={{ marginTop: 10 }}>Variant {row.variant}</h3>
                </div>
              </div>
              <div
                className="profiles"
                style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}
              >
                <div>
                  <strong>{row.pageViews}</strong>
                  <p className="muted">Views</p>
                </div>
                <div>
                  <strong>{row.quizStarts}</strong>
                  <p className="muted">Starts</p>
                </div>
                <div>
                  <strong>{row.quizCompletes}</strong>
                  <p className="muted">Completes</p>
                </div>
                <div>
                  <strong>{row.emailSubmits}</strong>
                  <p className="muted">Emails</p>
                </div>
                <div>
                  <strong>{row.affiliateClicks}</strong>
                  <p className="muted">Clicks</p>
                </div>
              </div>
              <p className="small-note" style={{ marginTop: 10 }}>
                Start {formatPercent(row.quizStartRate)} · Complete{" "}
                {formatPercent(row.quizCompleteRate)} · Email{" "}
                {formatPercent(row.emailSubmitRate)} · Affiliate{" "}
                {formatPercent(row.affiliateClickRate)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quiz abandon by step ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">Quiz drop-off</div>
        <h2 style={{ marginTop: 8 }}>Abandon by question</h2>
        <p className="muted" style={{ marginTop: 8 }}>
          Which step causes users to leave. High counts on a specific step suggest friction worth fixing.
        </p>
        <div className="divider" />
        {data.quizAbandonsByStep.length === 0 ? (
          <p className="muted">No abandon events yet.</p>
        ) : (
          <div className="stack">
            {data.quizAbandonsByStep.map((step) => (
              <div key={step.step_id} className="product">
                <div className="product-head">
                  <div>
                    <span className="badge">Step {step.step_index + 1}</span>
                    <h3 style={{ marginTop: 8 }}>{step.step_id}</h3>
                  </div>
                  <strong style={{ fontSize: "1.5rem" }}>{step.count}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Profile distribution ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">Profile distribution</div>
        <h2 style={{ marginTop: 8 }}>How users split across profiles</h2>
        <p className="muted" style={{ marginTop: 8 }}>
          Email rate per profile reveals which profile resonates most with the lead capture.
        </p>
        <div className="divider" />
        {data.profileDistribution.length === 0 ? (
          <p className="muted">No quiz_complete events yet.</p>
        ) : (
          <div
            className="profiles"
            style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
          >
            {data.profileDistribution.map((row) => (
              <div key={row.profile} className="product">
                <span className="badge">{row.profile}</span>
                <div style={{ marginTop: 12, display: "flex", gap: 24 }}>
                  <div>
                    <strong>{row.count}</strong>
                    <p className="muted">completions</p>
                  </div>
                  <div>
                    <strong>{row.emailSubmits}</strong>
                    <p className="muted">emails</p>
                  </div>
                  <div>
                    <strong>{formatPercent(row.emailSubmitRate)}</strong>
                    <p className="muted">email rate</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Recent events ── */}
      <div className="panel" style={{ marginBottom: 24 }}>
        <div className="eyebrow">Event log</div>
        <h2 style={{ marginTop: 8 }}>Recent events (last 25)</h2>
        <div className="divider" />
        <div className="stack">
          {data.recentEvents.map((event) => (
            <div key={`${event.createdAt}-${event.event}`} className="product">
              <strong>
                {event.event} · {event.hero_variant ?? "unknown"}
              </strong>
              <p className="muted">{event.createdAt}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Recent leads ── */}
      <div className="panel">
        <div className="eyebrow">Leads</div>
        <h2 style={{ marginTop: 8 }}>Recent email submissions (last 25)</h2>
        <div className="divider" />
        {data.leads.length === 0 ? (
          <p className="muted">No leads yet.</p>
        ) : (
          <div className="stack">
            {data.leads.map((lead) => (
              <div key={`${lead.createdAt}-${lead.email}`} className="product">
                <strong>
                  {lead.email} · {lead.hero_variant}
                </strong>
                <p className="muted">{lead.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
