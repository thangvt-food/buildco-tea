import { APP_MATE } from "../data/catalog";

export function AppMate() {
  const plan = APP_MATE.plan;

  return (
    <section className="section appmate" id="ung-dung" aria-labelledby="appmate-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{APP_MATE.eyebrow}</p>
            <h2 id="appmate-title">{APP_MATE.title}</h2>
          </div>
          <p className="lead">{APP_MATE.lead}</p>
        </div>

        <div className="appmate__grid">
          <div className="appmate__phone" role="img" aria-label={planTimelineLabel(plan)}>
            <div className="appmate__screen">
              <p className="appmate__plan-label">{plan.label}</p>
              <p className="appmate__plan-big">
                {plan.sticks}
                <span> · {plan.tea}</span>
              </p>
              <p className="appmate__plan-sub">
                {plan.water} · {plan.sweat}
              </p>
              <ul className="appmate__timeline">
                {plan.timeline.map((row) => (
                  <li key={row.when}>
                    <span className="appmate__dot" aria-hidden="true" />
                    <div>
                      <strong>{row.when}</strong>
                      <span>{row.what}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="appmate__facts">
            {APP_MATE.facts.map((fact, index) => (
              <li key={fact.title}>
                <span className="appmate__n">0{index + 1}</span>
                <div>
                  <h3>{fact.title}</h3>
                  <p>{fact.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="appmate__note">{APP_MATE.note}</p>
      </div>
    </section>
  );
}

function planTimelineLabel(plan: (typeof APP_MATE)["plan"]) {
  return [
    plan.label,
    `${plan.sticks}, ${plan.tea}, ${plan.water}`,
    ...plan.timeline.map((row) => `${row.when}: ${row.what}`),
  ].join(". ");
}
