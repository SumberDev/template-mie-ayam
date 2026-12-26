/** Auth: satu kartu di tengah, di atas latar pola mangkuk dan mie. Tampilan saja, tanpa backend. */
import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { LogoMark } from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

function Pattern() {
	return (
		<svg className="absolute inset-0 -z-10 size-full text-fg opacity-[0.1]" aria-hidden="true" focusable="false">
			<defs>
				<pattern id="auth-bowls" width="140" height="120" patternUnits="userSpaceOnUse">
					<g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
						<path d="M20 58h50a25 25 0 0 1-50 0z" />
						<path d="M30 48c0-5 5-5 5-10M42 48c0-5 5-5 5-10M54 48c0-5 5-5 5-10" />
						<path d="M84 100c8-8 16 8 24 0s16 8 24 0" />
						<path d="M84 110c8-8 16 8 24 0s16 8 24 0" />
						<path d="M92 20l30 16M96 12l30 16" />
					</g>
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill="url(#auth-bowls)" />
		</svg>
	);
}

export default function AuthLayout() {
	return (
		<div className="relative isolate flex min-h-dvh flex-col">
			<Pattern />
			<div className="hazard h-3 w-full" aria-hidden="true"></div>
			<div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-4">
				<AppLink href={link('/')} className="inline-flex min-h-11 items-center gap-2 font-display text-xs font-extrabold tracking-wider text-fg uppercase underline-offset-4 hover:underline">
					<ArrowLeft className="size-4" aria-hidden="true" />
					{t('auth.back')}
				</AppLink>
				<div className="flex items-center gap-2">
					<LangToggle />
					<ThemeToggle />
				</div>
			</div>
			<main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 pt-2 pb-10">
				<div className="mb-5 flex items-center gap-3">
					<LogoMark className="size-12" />
					<p className="min-w-0 font-display text-lg leading-tight font-extrabold text-fg uppercase">{t('auth.greeting')}</p>
				</div>
				<div className="cut border-2 border-rule bg-surface p-6 sm:p-7">
					<Suspense fallback={null}>
						<Outlet />
					</Suspense>
				</div>
				<p className="mt-4 text-center text-xs text-muted">{t('auth.demoNote')}</p>
			</main>
		</div>
	);
}
