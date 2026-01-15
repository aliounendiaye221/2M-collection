import { cn } from '@/lib/utils';

export function Badge({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'promo' }) {
  const classes = cn(
    'rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-tight',
    tone === 'promo' ? 'bg-brand-500 text-white' : 'bg-night text-white'
  );
  return <span className={classes}>{children}</span>;
}
