interface MotionInspectorBadgeProps {
  visible: boolean;
  label: string;
  timing: string;
}

export function MotionInspectorBadge({ visible, label, timing }: MotionInspectorBadgeProps) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none inline-flex items-center gap-2 border border-[#d99a45] bg-[#fffdf9] px-2.5 py-0.5 text-[11px] font-mono text-[#39251d] mb-2 rounded"
    >
      <span className="font-semibold">{label}</span>
      <span className="text-[#713b27]">/</span>
      <span className="tabular-nums">{timing}</span>
    </div>
  );
}
