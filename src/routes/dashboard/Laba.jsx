import CrudPage from '../../lib/components/CrudPage.jsx';
import { Strip, Mini } from '../../lib/components/Strip.jsx';
import { Trend, Ring, SegBar } from '../../lib/charts/viz.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { PROFIT, CARTS } from '../../lib/data/mie.js';
import { t } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { i18n } from '../../lib/i18n/index.js';
import { fmtDate, fmtN, cartOptions, cartLabel, sumByDate, dayNum, today } from './helpers.jsx';

const withMargin = (r) => ({ ...r, margin: r.revenue ? Math.round((r.profit / r.revenue) * 1000) / 10 : 0 });
const ROWS = [...PROFIT].reverse().map(withMargin);

export default function Laba() {
	const columns = [
		{ key: 'date', label: t('col.date'), sortable: true },
		{ key: 'cart', label: t('col.cart'), sortable: true, hideBelow: 'sm' },
		{ key: 'portions', label: t('profit.col.portions'), align: 'right', hideBelow: 'lg' },
		{ key: 'revenue', label: t('profit.col.revenue'), sortable: true, align: 'right' },
		{ key: 'cogs', label: t('profit.col.cogs'), align: 'right', hideBelow: 'md' },
		{ key: 'gas', label: t('profit.col.gas'), align: 'right', hideBelow: 'lg' },
		{ key: 'rent', label: t('profit.col.rent'), align: 'right', hideBelow: 'lg' },
		{ key: 'profit', label: t('profit.col.profit'), sortable: true, align: 'right' },
		{ key: 'margin', label: t('profit.col.margin'), sortable: true, align: 'right', hideBelow: 'md' }
	];
	const fields = [
		{ key: 'date', label: t('col.date'), type: 'date' },
		{ key: 'cart', label: t('col.cart'), type: 'select', options: cartOptions() },
		{ key: 'portions', label: t('profit.col.portions'), type: 'number' },
		{ key: 'revenue', label: t('profit.col.revenue'), type: 'number', step: '1000' },
		{ key: 'cogs', label: t('profit.col.cogs'), type: 'number', step: '100' },
		{ key: 'gas', label: t('profit.col.gas'), type: 'number', step: '1000' },
		{ key: 'rent', label: t('profit.col.rent'), type: 'number', step: '1000' }
	];
	return (
		<CrudPage
			title={t('nav.laba')}
			addLabel={t('profit.add')}
			rows={ROWS}
			columns={columns}
			fields={fields}
			searchKeys={['id', 'date', 'cart']}
			searchPlaceholder={t('profit.search')}
			filter={{ key: 'cart', label: t('cart.filter'), options: cartOptions() }}
			blank={() => ({ date: today, cart: 'G1', portions: '120', revenue: '2500000', cogs: '1020000', gas: '35000', rent: '145000' })}
			itemName={(r) => `${r.id} (${cartLabel(r.cart)})`}
			prepare={(v, old, rows) => {
				const revenue = Number(v.revenue);
				const cogs = Number(v.cogs);
				const gas = Number(v.gas);
				const rent = Number(v.rent);
				return withMargin({ id: old?.id ?? `LB-${String(rows.length + 1).padStart(3, '0')}`, date: v.date, cart: v.cart, portions: Number(v.portions), revenue, cogs, gas, rent, profit: revenue - cogs - gas - rent });
			}}
			cell={(r, c) => {
				if (c.key === 'date') return fmtDate(r.date);
				if (c.key === 'cart') return cartLabel(r.cart);
				if (c.key === 'portions') return fmtN(r.portions);
				if (['revenue', 'cogs', 'gas', 'rent'].includes(c.key)) return formatRupiah(r[c.key]);
				if (c.key === 'profit') return <span className={r.profit < 0 ? 'font-bold text-bad' : 'font-bold'}>{formatRupiah(r.profit)}</span>;
				if (c.key === 'margin') return <Badge tone={r.margin >= 25 ? 'success' : r.margin >= 15 ? 'warning' : 'danger'}>{`${new Intl.NumberFormat(i18n.intl, { maximumFractionDigits: 1 }).format(r.margin)}%`}</Badge>;
				return r[c.key];
			}}
			summary={(rows) => {
				const profit = sumByDate(rows, 'profit');
				const revenue = rows.reduce((a, r) => a + r.revenue, 0);
				const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
				const p = sum('profit');
				const margin = revenue ? (p / revenue) * 100 : 0;
				return (
					<Strip cols={3}>
						<Mini title={t('profit.s.trend')} value={formatRupiah(p)} className="sm:col-span-2 lg:col-span-1">
							<Trend series={profit.map((d) => d.value)} labels={profit.map((d) => String(dayNum(d.date)))} ariaLabel={t('profit.s.trend')} format={(v) => formatRupiah(v)} yLabel={(v) => formatRupiahShort(v, i18n.intl).replace('Rp ', '')} />
						</Mini>
						<Mini title={t('profit.s.margin')}>
							<div className="flex justify-center">
								<Ring value={margin} max={40} label={`${new Intl.NumberFormat(i18n.intl, { maximumFractionDigits: 1 }).format(margin)}%`} sub={t('profit.s.target')} size={132} ariaLabel={t('profit.s.margin')} />
							</div>
						</Mini>
						<Mini title={t('profit.s.cost')}>
							<SegBar
								parts={[{ label: t('profit.col.cogs'), value: sum('cogs') }, { label: t('profit.col.gas'), value: sum('gas') }, { label: t('profit.col.rent'), value: sum('rent') }, { label: t('profit.col.profit'), value: Math.max(0, p) }]}
								colors={['var(--c3)', 'var(--c2)', 'var(--c4)', 'var(--c1)']}
								ariaLabel={t('profit.s.cost')}
							/>
						</Mini>
					</Strip>
				);
			}}
		/>
	);
}
