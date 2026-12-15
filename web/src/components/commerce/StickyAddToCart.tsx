type Props = {
  label: string;
  total: string;
  onAdd: () => void;
  visible: boolean;
};

export function StickyAddToCart({ label, total, onAdd, visible }: Props) {
  if (!visible) return null;
  return (
    <div className="sticky-buy" role="region" aria-label="Mua nhanh">
      <div className="sticky-buy__info">
        <span className="sticky-buy__name">BuildCo Tea</span>
        <strong>{total}</strong>
      </div>
      <button type="button" className="btn" onClick={onAdd}>
        {label}
      </button>
    </div>
  );
}
