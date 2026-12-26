import { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import Button from '../../lib/components/Button.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const LINKS = [
	['#menu', 'landing.nav.menu'],
	['#dapur', 'landing.nav.dapur'],
	['#tarif', 'landing.nav.tarif'],
	['#tanya', 'landing.nav.tanya'],
	['#lokasi', 'landing.nav.lokasi']
];

/** Navbar menempel di atas. Tombol pesan membuka form pesanan demo. */
export default function Nav({ onOrder }) {
	const [open, setOpen] = useState(false);
	return (
		<header className="sticky top-0 z-40 border-b-2 border-rule bg-page/95 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-[1400px] items-center gap-1.5 px-3 sm:gap-3 sm:px-4 lg:px-10">
				<Logo />
				<nav aria-label={t('landing.nav.label')} className="ml-6 hidden items-center gap-1 lg:flex">
					{LINKS.map(([href, key]) => (
						<a key={href} href={href} className="inline-flex h-11 items-center px-3 font-display text-xs font-bold tracking-wider text-fg uppercase hover:bg-surface-2">
							{t(key)}
						</a>
					))}
				</nav>
				<div className="ml-auto flex items-center gap-1 sm:gap-2">
					<LangToggle />
					<ThemeToggle />
					<Button onClick={onOrder} className="px-2.5 sm:px-4">
						{t('landing.nav.order')}
					</Button>
					<AppLink
						href={link('/login')}
						className="hidden h-11 items-center gap-1.5 px-2 text-xs font-semibold text-muted underline decoration-1 underline-offset-4 hover:text-fg sm:inline-flex"
					>
						<LogIn className="size-3.5" aria-hidden="true" />
						{t('landing.nav.login')}
					</AppLink>
					<button
						type="button"
						className="grid size-10 shrink-0 place-items-center rounded-md sm:size-11 border-2 border-rule/60 text-fg hover:bg-surface-2 lg:hidden"
						aria-expanded={open}
						aria-controls="landing-menu"
						aria-label={open ? t('landing.nav.close') : t('landing.nav.open')}
						onClick={() => setOpen((v) => !v)}
					>
						{open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
					</button>
				</div>
			</div>
			{open && (
				<nav id="landing-menu" aria-label={t('landing.nav.label')} className="border-t-2 border-rule bg-surface lg:hidden">
					<ul className="mx-auto grid max-w-xl grid-cols-1 px-4 py-2">
						{LINKS.map(([href, key], i) => (
							<li key={href} className="border-b border-line last:border-b-0">
								<a href={href} onClick={() => setOpen(false)} className="flex h-12 items-center gap-3 font-display text-sm font-bold tracking-wider uppercase">
									<span className="w-7 text-xs text-primary tabular-nums">{`K${i + 1}`}</span>
									{t(key)}
								</a>
							</li>
						))}
						<li>
							<AppLink href={link('/login')} className="flex h-12 items-center gap-3 text-sm text-muted underline underline-offset-4">
								<LogIn className="size-4" aria-hidden="true" />
								{t('landing.nav.loginFull')}
							</AppLink>
						</li>
					</ul>
				</nav>
			)}
		</header>
	);
}
