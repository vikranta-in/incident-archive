import { STATUSES, label } from '@/lib/constants';

const styles: Record<string, string> = {
  apologized: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  scene_removed_edited: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  unaddressed: 'bg-zinc-500/15 text-zinc-300 ring-zinc-500/30',
  disputed: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${styles[status] ?? styles.unaddressed}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label(STATUSES, status)}
    </span>
  );
}
