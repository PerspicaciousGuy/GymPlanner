import { CheckCircle, FastForward } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function WorkoutSessionTabs({
  hasPlannedPm,
  activeSession,
  setActiveSession,
  amDone,
  amSkipped,
  pmDone,
  pmSkipped,
}) {
  if (!hasPlannedPm) return null;

  const tabClass = (session, done, skipped) => {
    const isActive = activeSession === session;
    const isLocked = done || skipped;

    return cn(
      "relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[var(--app-radius-sm)] px-3 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
      isActive ? 'bg-[var(--app-surface)] text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
      isLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
    );
  };

  return (
    <div className="flex gap-1 rounded-[var(--app-radius-md)] bg-[var(--app-surface-muted)] p-1">
      <button className={tabClass('am', amDone, amSkipped)} onClick={() => setActiveSession('am')}>
        <span>Session 1</span>
        {amDone && <CheckCircle size={10} className="ml-1 text-foreground" />}
        {amSkipped && <FastForward size={10} className="ml-1 text-muted-foreground" />}
      </button>
      <button className={tabClass('pm', pmDone, pmSkipped)} onClick={() => setActiveSession('pm')}>
        <span>Session 2</span>
        {pmDone && <CheckCircle size={10} className="ml-1 text-foreground" />}
        {pmSkipped && <FastForward size={10} className="ml-1 text-muted-foreground" />}
      </button>
    </div>
  );
}
