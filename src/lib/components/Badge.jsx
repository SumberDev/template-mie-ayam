/** <Badge tone="success">{t('status.ok')}</Badge>: chip tebal bergaris. */
const tones = {
	neutral: 'border-line bg-surface-2 text-fg',
	primary: 'border-primary/50 bg-primary-soft text-primary-soft-fg',
	accent: 'border-accent-700/50 bg-accent/30 text-fg',
	success: 'border-ok/60 bg-ok/15 text-fg',
	warning: 'border-warn/60 bg-accent/30 text-fg',
	danger: 'border-bad/60 bg-bad/15 text-fg',
	info: 'border-info/60 bg-info/15 text-fg'
};
const dots = { neutral: 'bg-muted', primary: 'bg-primary', accent: 'bg-accent-600', success: 'bg-ok', warning: 'bg-warn', danger: 'bg-bad', info: 'bg-info' };

/** @param {{ tone?: 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info', dot?: boolean, className?: string, children?: import('react').ReactNode }} props */
export default function Badge({ tone = 'neutral', dot = true, className = '', children }) {
	return (
		<span className={`inline-flex items-center gap-1.5 rounded-sm border-2 px-2 py-0.5 font-display text-[11px] font-bold tracking-wide whitespace-nowrap uppercase ${tones[tone]} ${className}`}>
			{dot && <span className={`size-2 ${dots[tone]}`} aria-hidden="true"></span>}
			{children}
		</span>
	);
}
