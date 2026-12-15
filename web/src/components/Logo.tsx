import { ARM_PATH, GOLD_PATH, MARK_VIEWBOX } from "./logoMark";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  tone?: "ink" | "paper";
};

export function Logo({ size = "md", tone = "ink" }: LogoProps) {
  return (
    <span className={`logo logo--${size} logo--${tone}`} aria-label="BuildCo Tea">
      <svg className="logo__mark" viewBox={MARK_VIEWBOX} aria-hidden="true" focusable="false">
        <path className="logo__arm" d={ARM_PATH} fillRule="evenodd" />
        <path className="logo__gold" d={GOLD_PATH} fillRule="evenodd" />
      </svg>
      <span className="logo__type">
        <span className="logo__name">
          Build<span className="logo__co">Co</span>
        </span>
        <span className="logo__sub">
          <span className="logo__rule" aria-hidden="true" />
          Tea
          <span className="logo__rule" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
