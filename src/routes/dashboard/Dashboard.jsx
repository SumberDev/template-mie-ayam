import { useState } from 'react';
import { ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import Button from '../../lib/components/Button.jsx';
import { Sparkline, StackedBars, Legend, HBars, Donut, Heat, Ring, Trend, COLORS } from '../../lib/charts/viz.jsx';
import { DAILY, PREV_OMZET, HEAT, VARIANTS, PRODUCTION, STOCK, CARTS } from '../../lib/data/mie.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { link } from '../../lib/utils/paths.js';
import { fmtN, fmtNum } from './helpers.jsx';
import Denah from './Denah.jsx';

const PERIODS = [7, 14, 30];
const TARGET = 120000000;

function Kpi({ label, value, delta, data, invert }) {
	const good = invert ? delta <= 0 : delta >= 0;
	const Icon = delta >= 0 ? TrendingUp : TrendingDown;
	return (
		<li className="min-w-0 bg-surface p-3.5">
			<p className="truncate font-display text-[11px] font-extrabold tracking-[0.14em] text-muted uppercase">{label}</p>
			<p className="mt-1 truncate font-display text-[1.45rem] leading-tight font-black tabular-nums">{value}</p>
			<div className="mt-1 flex items-center justify-between gap-2">
				<span className={`inline-flex items-center gap-1 text-xs font-bold tabular-nums ${good ? 'text-ok' : 'text-bad'}`}>
					<Icon className="size-3.5" aria-hidden="true" />
					{`${delta >= 0 ? '+' : ''}${new Intl.NumberFormat(i18n.intl, { maximumFractionDigits: 1 }).format(delta * 100)}%`}
				</span>
				<Sparkline data={data} width={72} height={24} color={good ? 'var(--c1)' : 'var(--c5)'} />
			</div>
		</li>
	);
}

const pct = (cur, arr) => {
	const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
	return avg ? cur / avg - 1 : 0;
};

export default function Dashboard() {
	const [period, setPeriod] = useState(14);
	const days = DAILY.slice(-period);
	const last = DAILY[DAILY.length - 1];
	const prev7 = DAILY.slice(-8, -1);
	const spark = DAILY.slice(-14);
	const leftToday = PRODUCTION.filter((r) => r.date === last.date).reduce((a, r) => a + r.left, 0);
	const names = VARIANTS.map((v) => t(`variant.${v.key}`));
	const rank = VARIANTS.map((v, i) => ({ label: names[i], value: days.reduce((a, d) => a + d.parts[i], 0) })).sort((a, b) => b.value - a.value);
	const total30 = DAILY.reduce((a, d) => a + d.omzet, 0);
	const dayLabels = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd0'].map((k) => t(`weekday.${k}`));
	const hours = ['06', '07', '08', '09', '10', '11', '12', '13', '14'];
	const showTrend = DAILY.map((d) => d.omzet);

	return (
		<>
			<title>{`${t('nav.dashboard')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.dashboard')}
				actions={
					<Button href={link('/')} variant="outline">
						<ExternalLink className="size-4" aria-hidden="true" />
						{t('dash.website')}
					</Button>
				}
			/>

			<ul className="cut grid grid-cols-2 gap-[2px] border-2 border-rule bg-rule lg:grid-cols-5 [&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1" aria-label={t('dash.kpiLabel')}>
				<Kpi label={t('dash.kpi.revenue')} value={formatRupiahShort(last.omzet, i18n.intl)} delta={pct(last.omzet, prev7.map((d) => d.omzet))} data={spark.map((d) => d.omzet)} />
				<Kpi label={t('dash.kpi.portions')} value={fmtN(last.porsi)} delta={pct(last.porsi, prev7.map((d) => d.porsi))} data={spark.map((d) => d.porsi)} />
				<Kpi label={t('dash.kpi.noodle')} value={`${fmtNum(last.kg, 1)} kg`} delta={pct(last.kg, prev7.map((d) => d.kg))} data={spark.map((d) => d.kg)} />
				<Kpi label={t('dash.kpi.profit')} value={formatRupiahShort(last.laba, i18n.intl)} delta={pct(last.laba, prev7.map((d) => d.laba))} data={spark.map((d) => d.laba)} />
				<Kpi label={t('dash.kpi.left')} value={`${fmtNum(leftToday, 1)} kg`} delta={leftToday / 2.4 - 1} data={spark.map((d, i) => 1.2 + ((i * 7) % 5) * 0.5)} invert />
			</ul>

			<Card
				className="mt-5"
				code="G1"
				title={t('dash.portions.title')}
				actions={
					<div className="flex" role="group" aria-label={t('dash.period')}>
						{PERIODS.map((p) => (
							<button
								key={p}
								type="button"
								aria-pressed={period === p}
								onClick={() => setPeriod(p)}
								className={`-ml-[2px] h-9 min-w-12 border-2 border-rule px-2 font-display text-xs font-extrabold tabular-nums first:ml-0 ${period === p ? 'bg-signal text-signal-fg' : 'bg-surface text-fg hover:bg-surface-2'}`}
							>
								{t('dash.days', { n: p })}
							</button>
						))}
					</div>
				}
			>
				<StackedBars days={days.map((d) => ({ label: String(d.day), parts: d.parts }))} keys={names} unit={t('dash.unit')} ariaLabel={t('dash.portions.title')} />
				<Legend items={names} className="mt-3" />
			</Card>

			<div className="mt-5">
				<Denah
					zones={[
						{ href: '/dashboard/produksi-mie', name: t('nav.produksi'), note: t('dash.map.kg', { n: fmtNum(last.kg, 1) }) },
						{ href: '/dashboard/penjualan', name: t('nav.penjualan'), note: t('dash.map.portions', { n: fmtN(last.porsi) }) },
						{ href: '/dashboard/bahan', name: t('nav.bahan'), note: t('dash.map.short', { n: STOCK.filter((r) => r.stock < r.min).length }) },
						{ href: '/dashboard/gerobak', name: t('nav.gerobak'), note: t('dash.map.points', { n: CARTS.length }) },
						{ href: '/dashboard/laba', name: t('nav.laba'), note: formatRupiahShort(last.laba, i18n.intl) }
					]}
				/>
			</div>

			<div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
				<Card code="G2" title={t('dash.rank.title')}>
					<HBars rows={rank} format={(v) => `${fmtN(v)} ${t('dash.unit')}`} />
				</Card>
				<Card code="G3" title={t('dash.guests.title')}>
					<Donut
						data={[
							{ label: t('dash.guests.returning'), value: 968 },
							{ label: t('dash.guests.new'), value: 412 }
						]}
						colors={['var(--c1)', 'var(--c2)']}
						center="1.380"
						centerLabel={t('dash.guests.center')}
						size={150}
						ariaLabel={t('dash.guests.title')}
					/>
				</Card>
				<Card code="G4" title={t('dash.heat.title')}>
					<Heat matrix={HEAT} rowLabels={dayLabels} colLabels={hours} ariaLabel={t('dash.heat.title')} unit={t('dash.unit')} />
				</Card>
			</div>

			<div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
				<Card code="G5" title={t('dash.target.title')}>
					<div className="flex flex-wrap items-center gap-5">
						<Ring value={total30} max={TARGET} label={`${Math.round((total30 / TARGET) * 100)}%`} sub={t('dash.target.sub')} size={170} ariaLabel={t('dash.target.title')} />
						<dl className="grid gap-2 text-sm">
							<div>
								<dt className="text-xs text-muted">{t('dash.target.done')}</dt>
								<dd className="font-display text-lg font-black tabular-nums">{formatRupiah(total30)}</dd>
							</div>
							<div>
								<dt className="text-xs text-muted">{t('dash.target.goal')}</dt>
								<dd className="font-display text-lg font-black text-muted tabular-nums">{formatRupiah(TARGET)}</dd>
							</div>
						</dl>
					</div>
				</Card>
				<Card code="G6" title={t('dash.trend.title')} className="lg:col-span-2" actions={<Legend items={[t('dash.trend.now'), t('dash.trend.prev')]} colors={['var(--c1)', 'var(--c4)']} />}>
					<Trend
						series={showTrend}
						compare={PREV_OMZET}
						labels={DAILY.map((d) => String(d.day))}
						ariaLabel={t('dash.trend.title')}
						format={(v) => formatRupiah(v)}
						yLabel={(v) => formatRupiahShort(v, i18n.intl).replace('Rp ', '')}
					/>
				</Card>
			</div>
		</>
	);
}
