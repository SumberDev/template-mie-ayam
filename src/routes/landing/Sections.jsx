import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Phone, Clock, MapPin } from 'lucide-react';
import Photo from './Photo.jsx';
import RingCarousel from './RingCarousel.jsx';
import MapSvg from './MapSvg.jsx';
import Button from '../../lib/components/Button.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { LogoMark } from '../../lib/layout/Logo.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { link } from '../../lib/utils/paths.js';

const WRAP = 'mx-auto max-w-[1400px] px-4 lg:px-10';

/** Label rubrik bergaya kode kompartemen. */
function Kode({ code, children, className = '' }) {
	return (
		<p className={`flex items-center gap-2 font-display text-xs font-extrabold tracking-[0.18em] uppercase ${className}`}>
			<span className="bg-signal px-1.5 py-0.5 text-signal-fg">{code}</span>
			<span>{children}</span>
		</p>
	);
}

const H2 = 'mt-3 font-display text-3xl leading-[0.98] font-black tracking-tight uppercase sm:text-4xl lg:text-[2.75rem]';

/** Penghitung mekanis: angka naik bertahap (steps) saat terlihat. */
function useStepCount(target, ref) {
	const [v, setV] = useState(target);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let timer;
		const io = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting) return;
			io.disconnect();
			let cur = 0;
			setV(0);
			timer = setInterval(() => {
				cur += Math.max(1, Math.round(target / 21));
				if (cur >= target) {
					cur = target;
					clearInterval(timer);
				}
				setV(cur);
			}, 55);
		});
		io.observe(el);
		return () => {
			io.disconnect();
			clearInterval(timer);
		};
	}, [target, ref]);
	return v;
}

const MENU_PRICES = [18000, 24000, 22000, 22000];

export function MenuAndalan() {
	const items = tm('landing.menu.items');
	return (
		<section id="menu" className="border-b-2 border-rule" aria-labelledby="menu-title">
			<div className={`${WRAP} py-14 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-24`}>
				<div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
					<Kode code="K1">{t('landing.menu.code')}</Kode>
					<h2 id="menu-title" className={H2}>
						{t('landing.menu.title')}
					</h2>
					<figure className="m-0 mt-6">
						<div className="cut border-2 border-rule bg-surface-2" style={{ aspectRatio: '16 / 9' }}>
							<Photo id="01" alt={t('landing.menu.alt')} sizes="(min-width:1024px) 40vw, 92vw" />
						</div>
						<figcaption className="mt-2 border-l-4 border-signal pl-3 text-sm leading-snug text-muted">{t('landing.menu.caption')}</figcaption>
					</figure>
				</div>
				<ol className="mt-10 border-t-2 border-rule lg:col-span-7 lg:mt-0">
					{items.map((it, i) => (
						<li key={it.name} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-b-2 border-rule py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-5">
							<span className="row-span-2 font-display text-sm font-extrabold text-primary tabular-nums sm:text-base">{`M${i + 1}`}</span>
							<h3 className="min-w-0 font-display text-xl leading-tight font-black tracking-tight uppercase sm:text-2xl">{it.name}</h3>
							<p className="col-start-2 text-[15px] leading-snug text-muted sm:col-start-2 sm:row-start-2">{it.desc}</p>
							<p className="col-start-2 font-display text-xl font-black text-fg tabular-nums sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:self-center sm:text-2xl">{formatRupiah(MENU_PRICES[i])}</p>
						</li>
					))}
					<li className="py-4 text-sm text-muted">{t('landing.menu.note')}</li>
				</ol>
			</div>
		</section>
	);
}

export function Cincin() {
	return (
		<section id="cincin" className="overflow-hidden border-b-2 border-rule bg-surface-2/70" aria-labelledby="ring-title">
			<div className={`${WRAP} py-14 lg:py-20`}>
				<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<Kode code="K2">{t('landing.ring.code')}</Kode>
						<h2 id="ring-title" className={H2}>
							{t('landing.ring.title')}
						</h2>
					</div>
					<p className="max-w-xs text-sm text-muted sm:text-right">{t('landing.ring.hint')}</p>
				</div>
				<div className="mt-6">
					<RingCarousel />
				</div>
			</div>
		</section>
	);
}

export function Dapur() {
	const rows = tm('landing.dapur.rows');
	const ref = useRef(null);
	const mins = useStepCount(210, ref);
	const hh = String(Math.floor(mins / 60)).padStart(2, '0');
	const mm = String(mins % 60).padStart(2, '0');
	return (
		<section id="dapur" className="border-b-2 border-rule" aria-labelledby="dapur-title">
			<div className={`${WRAP} py-14 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-24`}>
				<div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
					<Kode code="K3">{t('landing.dapur.code')}</Kode>
					<h2 id="dapur-title" className={H2}>
						{t('landing.dapur.title')}
					</h2>
					<p className="mt-4 text-base leading-relaxed text-fg">{t('landing.dapur.story')}</p>
					<figure className="m-0 mt-6">
						<div className="cut-bl border-2 border-rule bg-surface-2" style={{ aspectRatio: '16 / 9' }}>
							<Photo id="05" alt={t('landing.dapur.alt')} sizes="(min-width:1024px) 40vw, 92vw" />
						</div>
					</figure>
					<div ref={ref} className="mt-4 inline-flex items-center gap-3 bg-plate px-3 py-2 text-plate-fg" role="img" aria-label={t('landing.dapur.clockLabel')}>
						<span className="font-display text-3xl font-black tracking-widest tabular-nums" aria-hidden="true">{`${hh}.${mm}`}</span>
						<span className="max-w-[9rem] text-xs leading-tight uppercase" aria-hidden="true">
							{t('landing.dapur.clock')}
						</span>
					</div>
				</div>
				<table className="mt-10 w-full border-collapse border-t-2 border-rule text-left lg:col-span-7 lg:mt-0">
					<caption className="sr-only">{t('landing.dapur.caption')}</caption>
					<thead className="sr-only">
						<tr>
							<th scope="col">{t('landing.dapur.colTime')}</th>
							<th scope="col">{t('landing.dapur.colWork')}</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((r) => (
							<tr key={r.time} className="border-b-2 border-rule align-top">
								<th scope="row" className="w-24 py-4 pr-3 font-display text-2xl font-black text-primary tabular-nums sm:w-32 sm:text-3xl">
									{r.time}
								</th>
								<td className="py-4">
									<p className="font-display text-base font-extrabold uppercase">{r.what}</p>
									<p className="mt-1 text-[15px] leading-snug text-muted">{r.note}</p>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}

export function Ulasan() {
	const quotes = tm('landing.quote.items');
	const [i, setI] = useState(0);
	const [paused, setPaused] = useState(false);
	const n = quotes.length;
	useEffect(() => {
		if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = setInterval(() => setI((v) => (v + 1) % n), 9000);
		return () => clearInterval(id);
	}, [paused, n]);
	const q = quotes[i % n];
	return (
		<section id="ulasan" className="border-b-2 border-rule bg-signal text-signal-fg" aria-labelledby="quote-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
			<div className={`${WRAP} grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-14`}>
				<div className="lg:col-span-4">
					<div className="cut-bl border-2 border-plate bg-plate" style={{ aspectRatio: '3 / 2', '--cut-line': 'var(--signal)' }}>
						<Photo id="07" alt={t('landing.quote.alt')} sizes="(min-width:1024px) 30vw, 92vw" />
					</div>
				</div>
				<div className="lg:col-span-8">
					<h2 id="quote-title" className="font-display text-xs font-extrabold tracking-[0.18em] uppercase">
						{t('landing.quote.title')}
					</h2>
					<blockquote className="m-0 mt-4" aria-live="polite">
						<p className="font-display text-[1.6rem] leading-[1.12] font-black tracking-tight sm:text-4xl lg:text-[2.6rem]">{`“${q.text}”`}</p>
						<footer className="mt-5 text-base font-semibold">{q.who}</footer>
					</blockquote>
					<div className="mt-6 flex items-center gap-3">
						<button type="button" onClick={() => setI((v) => (v + n - 1) % n)} aria-label={t('landing.quote.prev')} className="grid size-11 place-items-center border-2 border-plate hover:bg-plate hover:text-plate-fg">
							<ChevronLeft className="size-5" aria-hidden="true" />
						</button>
						<button type="button" onClick={() => setI((v) => (v + 1) % n)} aria-label={t('landing.quote.next')} className="grid size-11 place-items-center border-2 border-plate bg-plate text-plate-fg hover:opacity-90">
							<ChevronRight className="size-5" aria-hidden="true" />
						</button>
						<span className="font-display text-sm font-extrabold tabular-nums">{`${(i % n) + 1} / ${n}`}</span>
					</div>
				</div>
			</div>
		</section>
	);
}

const TARIF = [
	[18000, 24000, 22000, 22000, 32000, 22000, 6000],
	[6000, 9000, 8000, 4000, 3000, 5000],
	[5000, 4000, 7000, 4000],
	[14000, 17000, 10000]
];

export function Tarif() {
	const groups = tm('landing.tarif.groups');
	const col = (gi) => {
		const g = groups[gi];
		return (
			<div key={g.name}>
				<h3 className="flex items-center gap-3 font-display text-sm font-extrabold tracking-[0.18em] uppercase">
					<span className="bg-page px-2 py-1 text-ink">{`T${gi + 1}`}</span>
					{g.name}
				</h3>
				<div className="hazard-thin mt-2 h-2" aria-hidden="true"></div>
				<ul className="mt-1">
					{g.rows.map((r, ri) => (
						<li key={r.n} className="flex items-baseline gap-2 py-2.5">
							<span className="min-w-0 text-[15px] font-semibold">
								{r.n}
								{r.d && <span className="block text-xs font-normal opacity-75 sm:inline sm:before:content-['_·_']">{r.d}</span>}
							</span>
							<span className="dots h-3 min-w-6 flex-1" aria-hidden="true"></span>
							<span className="shrink-0 font-display text-base font-extrabold tabular-nums">{formatRupiah(TARIF[gi][ri])}</span>
						</li>
					))}
				</ul>
			</div>
		);
	};
	return (
		<section id="tarif" className="border-b-2 border-rule bg-ink text-page" aria-labelledby="tarif-title">
			<div className={`${WRAP} py-14 lg:py-20`}>
				<Kode code="K4">{t('landing.tarif.code')}</Kode>
				<h2 id="tarif-title" className={`${H2} max-w-3xl`}>
					{t('landing.tarif.title')}
				</h2>
				<div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2">
					<div className="grid grid-cols-1 gap-10">
						{col(0)}
						{col(2)}
					</div>
					<div className="grid grid-cols-1 gap-10 lg:content-start">
						{col(1)}
						{col(3)}
						<p className="text-sm leading-snug opacity-80">{t('landing.tarif.note')}</p>
					</div>
				</div>
			</div>
		</section>
	);
}

export function Tanya() {
	const items = tm('landing.faq.items');
	return (
		<section id="tanya" className="border-b-2 border-rule" aria-labelledby="faq-title">
			<div className={`${WRAP} py-14 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-24`}>
				<div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
					<Kode code="K5">{t('landing.faq.code')}</Kode>
					<h2 id="faq-title" className={H2}>
						{t('landing.faq.title')}
					</h2>
					<p className="mt-4 text-base text-muted">{t('landing.faq.lead')}</p>
				</div>
				<div className="mt-8 border-t-2 border-rule lg:col-span-8 lg:mt-0">
					{items.map((f, i) => (
						<details key={f.q} open={i === 0 ? true : undefined} className="group border-b-2 border-rule">
							<summary className="flex min-h-14 cursor-pointer list-none items-start gap-3 py-4 pr-2 marker:content-none [&::-webkit-details-marker]:hidden">
								<span className="mt-0.5 grid size-7 shrink-0 place-items-center bg-ink font-display text-xs font-extrabold text-page">{t('landing.faq.q')}</span>
								<span className="min-w-0 flex-1 font-display text-base leading-snug font-extrabold uppercase sm:text-lg">{f.q}</span>
								<span className="mt-0.5 grid size-7 shrink-0 place-items-center border-2 border-rule font-display text-lg leading-none font-black group-open:bg-signal group-open:text-signal-fg" aria-hidden="true">
									<span className="group-open:hidden">+</span>
									<span className="hidden group-open:inline">{'−'}</span>
								</span>
							</summary>
							<div className="flex gap-3 pb-5">
								<span className="mt-0.5 grid size-7 shrink-0 place-items-center bg-signal font-display text-xs font-extrabold text-signal-fg">{t('landing.faq.a')}</span>
								<p className="min-w-0 text-[15px] leading-relaxed text-fg">{f.a}</p>
							</div>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

export function Kolofon({ onOrder }) {
	const hours = tm('landing.loc.hours');
	const carts = tm('landing.loc.carts');
	return (
		<section id="lokasi" className="border-b-2 border-rule" aria-labelledby="loc-title">
			<div className={`${WRAP} py-14 lg:py-24`}>
				<Kode code="K6">{t('landing.loc.code')}</Kode>
				<h2 id="loc-title" className={H2}>
					{t('landing.loc.title')}
				</h2>
				<div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
					<div className="cut border-2 border-rule bg-surface-2 lg:col-span-7">
						<MapSvg />
					</div>
					<div className="lg:col-span-5">
						<address className="m-0 not-italic">
							<p className="flex gap-3 text-lg leading-snug font-semibold">
								<MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
								<span>{t('landing.loc.address')}</span>
							</p>
							<p className="mt-3 flex gap-3 text-lg font-semibold tabular-nums">
								<Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
								<span>{t('landing.loc.phone')}</span>
							</p>
						</address>
						<h3 className="mt-6 flex items-center gap-2 font-display text-sm font-extrabold tracking-[0.18em] uppercase">
							<Clock className="size-4" aria-hidden="true" />
							{t('landing.loc.hoursTitle')}
						</h3>
						<table className="mt-2 w-full border-collapse border-t-2 border-rule text-left text-[15px]">
							<caption className="sr-only">{t('landing.loc.hoursTitle')}</caption>
							<tbody>
								{hours.map((h) => (
									<tr key={h.d} className="border-b border-line">
										<th scope="row" className="py-2 pr-3 font-semibold">
											{h.d}
										</th>
										<td className="py-2 text-right font-display font-extrabold tabular-nums">{h.t}</td>
									</tr>
								))}
							</tbody>
						</table>
						<h3 className="mt-6 font-display text-sm font-extrabold tracking-[0.18em] uppercase">{t('landing.loc.cartsTitle')}</h3>
						<table className="mt-2 w-full border-collapse border-t-2 border-rule text-left text-[15px]">
							<caption className="sr-only">{t('landing.loc.cartsTitle')}</caption>
							<tbody>
								{carts.map((c) => (
									<tr key={c.n} className="border-b border-line">
										<th scope="row" className="py-2 pr-3 font-semibold">
											{c.n}
										</th>
										<td className="py-2 pr-3 text-muted">{c.p}</td>
										<td className="py-2 text-right font-display font-extrabold whitespace-nowrap tabular-nums">{c.t}</td>
									</tr>
								))}
							</tbody>
						</table>
						<Button size="lg" className="mt-7" onClick={onOrder}>
							{t('landing.loc.order')}
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}

export function Footer() {
	return (
		<footer className="bg-plate text-plate-fg">
			<div className={`${WRAP} grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4`}>
				<div className="flex items-start gap-3 sm:col-span-2 lg:col-span-1">
					<LogoMark className="size-11" />
					<div>
						<p className="font-display text-xl leading-none font-black tracking-tight uppercase">{t('brand.name')}</p>
						<p className="mt-2 max-w-[16rem] text-sm opacity-80">{t('landing.footer.tag')}</p>
					</div>
				</div>
				<div>
					<h2 className="font-display text-xs font-extrabold tracking-[0.18em] uppercase">{t('landing.footer.find')}</h2>
					<p className="mt-2 text-sm leading-relaxed opacity-90">{t('landing.loc.address')}</p>
					<p className="mt-1 text-sm tabular-nums opacity-90">{t('landing.loc.phone')}</p>
				</div>
				<div>
					<h2 className="font-display text-xs font-extrabold tracking-[0.18em] uppercase">{t('landing.footer.open')}</h2>
					<p className="mt-2 text-sm leading-relaxed opacity-90">{t('landing.footer.hours')}</p>
					<p className="mt-1 text-sm opacity-90">{t('landing.footer.social')}</p>
				</div>
				<div>
					<h2 className="font-display text-xs font-extrabold tracking-[0.18em] uppercase">{t('landing.footer.more')}</h2>
					<ul className="mt-2 grid grid-cols-1 text-sm">
						<li>
							<a href="#menu" className="inline-flex min-h-9 items-center underline underline-offset-4">
								{t('landing.nav.menu')}
							</a>
						</li>
						<li>
							<AppLink href={link('/login')} className="inline-flex min-h-9 items-center underline underline-offset-4">
								{t('landing.footer.staff')}
							</AppLink>
						</li>
					</ul>
				</div>
			</div>
			<div className="border-t-2 border-white/20 py-3 text-center text-xs opacity-80">
				<a href="https://sumberdev.com" className="inline-flex min-h-8 items-center underline underline-offset-4">
					{t('landing.footer.credit')}
				</a>
			</div>
		</footer>
	);
}
