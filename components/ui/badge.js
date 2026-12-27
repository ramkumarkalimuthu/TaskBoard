import { cn } from '@/lib/utils';
export function Badge({ children, tone = 'gray' }) {
 const tones = { gray: 'bg-muted text-muted-foreground', green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', red: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' };
 return <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold', tones[tone])}>{children}</span>;
}
