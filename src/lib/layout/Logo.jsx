/** Logo Mie Ayam Bangjo: mangkuk beruap di kotak oranye bersudut terpotong + nama. */
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

export function LogoMark({ className = 'size-9' }) {
	return (
		<span className={`cut cut-sm grid shrink-0 place-items-center bg-signal text-signal-fg ${className}`} style={{ '--cut': '8px', '--cut-line': 'var(--plate)' }}>
			<svg viewBox="0 0 24 24" className="size-[60%]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M3.5 12.5h17a8.5 8.5 0 0 1-17 0z" fill="currentColor" />
				<path d="M8 8.5c0-1.6 1.6-1.6 1.6-3.2M12 8.5c0-1.6 1.6-1.6 1.6-3.2M16 8.5c0-1.6 1.6-1.6 1.6-3.2" />
			</svg>
		</span>
	);
}

/** @param {{ href?: string, compact?: boolean, className?: string }} props */
export default function Logo({ href = link('/'), compact = false, className = '' }) {
	return (
		<AppLink href={href} className={`flex min-w-0 items-center gap-2.5 text-fg ${className}`} aria-label={t('brand.name')}>
			<LogoMark />
			<span className={`flex min-w-0 flex-col leading-none ${compact ? 'sr-only' : ''}`}>
				<span className="hidden truncate font-display text-[10px] font-bold tracking-[0.2em] uppercase sm:block">{t('brand.kind')}</span>
				<span className="font-display text-lg font-black tracking-tight uppercase sm:text-xl">{t('brand.short')}</span>
			</span>
		</AppLink>
	);
}
