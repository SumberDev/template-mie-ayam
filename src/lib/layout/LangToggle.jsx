/** Tombol ID/EN. data-testid="lang-toggle" WAJIB dipertahankan (dipakai QA). */
import { i18n, t } from '../i18n/index.js';

/** @param {{ className?: string }} props */
export default function LangToggle({ className = '' }) {
	const other = i18n.locale === 'id' ? 'EN' : 'ID';
	return (
		<button
			type="button"
			data-testid="lang-toggle"
			className={`inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-md border-2 border-rule/60 px-2 font-display text-xs font-extrabold tracking-wider text-fg transition hover:bg-surface-2 ${className}`}
			aria-label={t('lang.switch')}
			title={t('lang.switch')}
			onClick={() => i18n.toggle()}
		>
			<span className="text-fg">{t('lang.short')}</span>
			<span className="hidden text-muted sm:inline" aria-hidden="true">
				{'/'}
			</span>
			<span className="hidden text-muted sm:inline" aria-hidden="true">
				{other}
			</span>
		</button>
	);
}
