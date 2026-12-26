/** Topbar tipis: tombol sidebar, pencarian halaman, bahasa, tema, profil. data-testid="sidebar-toggle" WAJIB dipertahankan. */
import { useId, useState } from 'react';
import { Menu, PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
import { initials } from '../utils/format.js';
import { useGoto } from '../utils/navigation.js';

const userName = 'Wawan Hartono';

function PageSearch() {
	const goto = useGoto();
	const id = useId();
	const [q, setQ] = useState('');
	const [open, setOpen] = useState(false);
	const hits = NAV.filter((n) => t(n.label).toLowerCase().includes(q.trim().toLowerCase()));
	const pick = (href) => {
		setQ('');
		setOpen(false);
		goto(link(href));
	};
	return (
		<div className="relative min-w-0 flex-1 sm:max-w-sm">
			<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
			<input
				type="search"
				value={q}
				role="combobox"
				aria-expanded={open && q !== ''}
				aria-controls={id}
				aria-autocomplete="list"
				aria-label={t('navbar.search')}
				placeholder={t('navbar.search')}
				onChange={(e) => {
					setQ(e.target.value);
					setOpen(true);
				}}
				onKeyDown={(e) => {
					if (e.key === 'Enter' && hits[0]) pick(hits[0].href);
					if (e.key === 'Escape') setOpen(false);
				}}
				onBlur={() => setTimeout(() => setOpen(false), 150)}
				className="h-11 w-full min-w-0 rounded-md border-2 border-rule/60 bg-surface pr-3 pl-9 text-sm text-fg placeholder:text-muted outline-none focus:border-primary"
			/>
			{open && q !== '' && (
				<ul id={id} role="listbox" aria-label={t('navbar.search')} className="absolute top-12 left-0 z-50 w-full min-w-56 border-2 border-rule bg-surface">
					{hits.length === 0 ? (
						<li role="option" aria-selected="false" className="px-3 py-3 text-sm text-muted">
							{t('table.empty')}
						</li>
					) : (
						hits.map((n) => (
							<li key={n.href} role="option" aria-selected="false">
								<button type="button" className="flex h-11 w-full items-center gap-2 px-3 text-left font-display text-xs font-bold tracking-wide uppercase hover:bg-primary-soft" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(n.href)}>
									<n.icon className="size-4" aria-hidden="true" />
									{t(n.label)}
								</button>
							</li>
						))
					)}
				</ul>
			)}
		</div>
	);
}

export default function Navbar() {
	const { desktop, collapsed, mobileOpen } = useUi();
	return (
		<header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b-2 border-rule bg-page/95 px-3 backdrop-blur-md sm:px-5 lg:px-6">
			<button
				type="button"
				data-testid="sidebar-toggle"
				className="grid size-11 shrink-0 place-items-center rounded-md border-2 border-rule/60 text-fg transition hover:bg-surface-2"
				aria-controls="app-sidebar"
				aria-expanded={desktop ? !collapsed : mobileOpen}
				aria-label={t('a11y.toggleSidebar')}
				onClick={() => ui.toggleSidebar()}
			>
				<Menu className="size-5 lg:hidden" aria-hidden="true" />
				<PanelLeftClose className="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
				<PanelLeftOpen className="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
			</button>
			<PageSearch />
			<div className="ml-auto flex shrink-0 items-center gap-1.5">
				<LangToggle />
				<ThemeToggle />
				<AppLink
					href={link('/dashboard/settings')}
					className="grid size-11 place-items-center bg-signal font-display text-xs font-extrabold text-signal-fg"
					aria-label={t('navbar.profile')}
					title={userName}
				>
					{initials(userName)}
				</AppLink>
			</div>
		</header>
	);
}
