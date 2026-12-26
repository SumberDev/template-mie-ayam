/** Breadcrumb otomatis dari URL + NAV_LABELS. Bisa juga diisi manual lewat prop `items`. */
import { useLocation } from 'react-router';
import { ChevronRight } from 'lucide-react';
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';
import { NAV_LABELS } from '../config/nav.js';

/** @param {{ items?: { href?: string, label: string }[], className?: string }} props */
export default function Breadcrumb({ items, className = '' }) {
	const { pathname } = useLocation();
	let crumbs = items;
	if (!crumbs) {
		const cur = stripBase(pathname);
		const key = NAV_LABELS[cur];
		crumbs = [
			{ href: link('/dashboard'), label: t('brand.short') },
			{ href: link(cur), label: key ? t(key) : cur }
		];
	}
	return (
		<nav aria-label={t('a11y.breadcrumb')} className={`min-w-0 ${className}`}>
			<ol className="flex min-w-0 flex-wrap items-center gap-1 font-display text-[11px] font-bold tracking-wider uppercase">
				{crumbs.map((c, i) => (
					<li key={c.href ?? i} className="flex min-w-0 items-center gap-1">
						{i > 0 && <ChevronRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />}
						{i === crumbs.length - 1 ? (
							<span className="truncate font-extrabold text-primary" aria-current="page">
								{c.label}
							</span>
						) : (
							<AppLink href={c.href} className="inline-flex min-h-8 items-center truncate text-muted underline-offset-4 hover:text-fg hover:underline">
								{c.label}
							</AppLink>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
