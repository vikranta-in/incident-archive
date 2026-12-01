import { STATUSES, label } from '@/lib/constants';

const styles: Record<string, string> = {
  apologized: 'bg-fg text-bg border-fg',
  scene_removed_edited: 'border-fg/70 text-fg',
  unaddressed: 'border-line text-muted',
  disputed: 'border-dashed border-fg/70 text-fg',
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status] ?? styles.unaddressed}`}>
      {label(STATUSES, status)}
    </span>
  );
}
