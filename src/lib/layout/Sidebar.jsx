/**
 * Rail ikon: kolom ikon sempit yang melebar jadi panel berlabel. Desktop (>= 1024px): bisa diciutkan jadi rail saja.
 * Mobile/tablet: drawer. data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { useLocation } from 'react-router';
import { X, Globe, LogOut } from 'lucide-react';
import { LogoMark } from './Logo.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';

const ITEM = 'group relative flex h-12 items-center gap-0 text-sm font-semibold transition lg:sidebar-collapsed:justify-center';
const LABEL = 'min-w-0 flex-1 truncate font-display text-[13px] font-bold tracking-wide uppercase lg:sidebar-collapsed:hidden';

export default function Sidebar() {
	const { pathname } = useLocation();
	const { desktop, mobileOpen, sidebarState } = useUi();
	const current = stripBase(pathname);
	const isActive = (href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));

	return (
		<>
			{mobileOpen && !desktop && <button type="button" className="fixed inset-0 z-40 bg-black/60 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}></button>}

			<aside
				id="app-sidebar"
				data-testid="sidebar"
				data-state={sidebarState}
				inert={!desktop && !mobileOpen}
				aria-label={t('a11y.sidebar')}
				className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r-2 border-rule bg-plate text-plate-fg transition-[translate,width] duration-200 ease-[steps(6,end)] ${
					mobileOpen ? 'translate-x-0' : '-translate-x-full'
				} lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:w-60 lg:translate-x-0 lg:sidebar-collapsed:w-[4.5rem]`}
			>
				<div className="hazard h-2 shrink-0" aria-hidden="true"></div>
				<div className="flex h-16 shrink-0 items-center justify-between gap-2 px-3.5 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
					<AppLink href={link('/dashboard')} className="flex min-w-0 items-center gap-2.5" aria-label={t('brand.name')}>
						<LogoMark className="size-10" />
						<span className="truncate font-display text-lg leading-none font-black tracking-tight uppercase lg:sidebar-collapsed:hidden">{t('brand.short')}</span>
					</AppLink>
					<button type="button" className="grid size-11 place-items-center text-plate-fg hover:bg-white/10 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<nav className="flex-1 overflow-y-auto py-2" aria-label={t('a11y.mainNav')}>
					<ul className="grid grid-cols-1">
						{NAV.map((item) => {
							const active = isActive(item.href);
							const Icon = item.icon;
							return (
								<li key={item.href}>
									<AppLink
										href={link(item.href)}
										title={t(item.label)}
										aria-label={t(item.label)}
										aria-current={active ? 'page' : undefined}
										className={`${ITEM} ${active ? 'bg-signal text-signal-fg' : 'text-plate-fg/85 hover:bg-white/10 hover:text-plate-fg'}`}
									>
										<span className="grid size-12 shrink-0 place-items-center lg:w-[4.5rem]">
											<Icon className="size-5" aria-hidden="true" />
										</span>
										<span className={LABEL}>{t(item.label)}</span>
										{active && <span className="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden="true"></span>}
									</AppLink>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="shrink-0 border-t border-white/15 py-2">
					<AppLink href={link('/')} title={t('dash.website')} aria-label={t('dash.website')} className={`${ITEM} text-plate-fg/85 hover:bg-white/10`}>
						<span className="grid size-12 shrink-0 place-items-center lg:w-[4.5rem]">
							<Globe className="size-5" aria-hidden="true" />
						</span>
						<span className={LABEL}>{t('dash.website')}</span>
					</AppLink>
					<AppLink href={link('/login')} title={t('navbar.logout')} aria-label={t('navbar.logout')} className={`${ITEM} text-plate-fg/85 hover:bg-white/10`}>
						<span className="grid size-12 shrink-0 place-items-center lg:w-[4.5rem]">
							<LogOut className="size-5" aria-hidden="true" />
						</span>
						<span className={LABEL}>{t('navbar.logout')}</span>
					</AppLink>
				</div>
			</aside>
		</>
	);
}
