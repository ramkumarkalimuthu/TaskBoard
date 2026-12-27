import { cn } from '@/lib/utils';
export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const variants = { primary: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm', secondary: 'bg-muted text-foreground hover:opacity-80', outline: 'border border-border bg-transparent text-foreground hover:bg-muted', ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground', danger: 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20' };
  const sizes = { sm: 'h-8 px-3 text-xs', md: 'h-10 px-4 text-sm', icon: 'h-9 w-9' };
  return <button className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-medium transition disabled:pointer-events-none disabled:opacity-50', variants[variant], sizes[size], className)} {...props}>{children}</button>;
}
