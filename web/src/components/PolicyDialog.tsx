import { useEffect, useRef } from "react";
import { POLICIES, type PolicyKey } from "../data/policies";
import { CloseIcon } from "./Icons";

type Props = {
  policy: PolicyKey | null;
  onClose: () => void;
};

export function PolicyDialog({ policy, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (policy && !dialog.open) dialog.showModal();
    if (!policy && dialog.open) dialog.close();
  }, [policy]);

  const content = policy ? POLICIES[policy] : null;

  return (
    <dialog
      ref={ref}
      className="policy-dialog"
      aria-labelledby="policy-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      {content && (
        <div className="policy-dialog__body">
          <div className="policy-dialog__head">
            <div>
              <h2 id="policy-title">{content.title}</h2>
            </div>
            <button type="button" className="icon-button" onClick={() => ref.current?.close()} aria-label="Đóng">
              <CloseIcon />
            </button>
          </div>
          <p className="policy-dialog__intro">{content.intro}</p>
          <ul>
            {content.body.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="policy-dialog__note mono">
            Cập nhật 12.2026 · Nội dung minh họa cho bản demo.
          </p>
        </div>
      )}
    </dialog>
  );
}
