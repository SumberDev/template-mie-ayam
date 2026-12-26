import CrudPage from '../../lib/components/CrudPage.jsx';
import { Strip, Mini } from '../../lib/components/Strip.jsx';
import { HBars, Donut } from '../../lib/charts/viz.jsx';
import { STOCK } from '../../lib/data/mie.js';
import { t } from '../../lib/i18n/index.js';
import { fmtDate, fmtN, Status, today } from './helpers.jsx';

const statusOf = (s, min) => (s <= 0 ? 'empty' : s < min ? 'low' : 'safe');
const TONE = { empty: 'danger', low: 'warning', safe: 'success' };
const CATS = ['protein', 'veg', 'spice', 'staple', 'drink', 'energy', 'pack'];
const ROWS = STOCK.map((r) => ({ ...r, status: statusOf(r.stock, r.min) }));

export default function Bahan() {
	const columns = [
		{ key: 'name', label: t('stock.col.name'), sortable: true },
		{ key: 'cat', label: t('stock.col.cat'), hideBelow: 'md' },
		{ key: 'stock', label: t('stock.col.stock'), sortable: true, align: 'right' },
		{ key: 'min', label: t('stock.col.min'), align: 'right', hideBelow: 'sm' },
		{ key: 'lastBuy', label: t('stock.col.lastBuy'), sortable: true, hideBelow: 'md' },
		{ key: 'supplier', label: t('stock.col.supplier'), hideBelow: 'lg' },
		{ key: 'status', label: t('col.status') }
	];
	const fields = [
		{ key: 'name', label: t('stock.col.name') },
		{ key: 'cat', label: t('stock.col.cat'), type: 'select', options: CATS.map((c) => ({ value: c, label: t(`stock.cat.${c}`) })) },
		{ key: 'unit', label: t('stock.col.unit') },
		{ key: 'stock', label: t('stock.col.stock'), type: 'number', step: '0.5' },
		{ key: 'min', label: t('stock.col.min'), type: 'number', step: '0.5' },
		{ key: 'lastBuy', label: t('stock.col.lastBuy'), type: 'date' },
		{ key: 'supplier', label: t('stock.col.supplier') }
	];
	return (
		<CrudPage
			title={t('nav.bahan')}
			addLabel={t('stock.add')}
			rows={ROWS}
			columns={columns}
			fields={fields}
			searchKeys={['name', 'supplier', 'id']}
			searchPlaceholder={t('stock.search')}
			pageSize={12}
			filter={{ key: 'status', label: t('stock.filter'), options: ['empty', 'low', 'safe'].map((v) => ({ value: v, label: t(`status.${v}`) })) }}
			blank={() => ({ name: '', cat: 'protein', unit: 'kg', stock: '10', min: '5', lastBuy: today, supplier: '' })}
			itemName={(r) => r.name}
			prepare={(v, old, rows) => {
				const stock = Number(v.stock);
				const min = Number(v.min);
				return { id: old?.id ?? `BH-${String(rows.length + 1).padStart(2, '0')}`, name: v.name, cat: v.cat, unit: v.unit, stock, min, lastBuy: v.lastBuy, supplier: v.supplier, status: statusOf(stock, min) };
			}}
			cell={(r, c) => {
				if (c.key === 'cat') return t(`stock.cat.${r.cat}`);
				if (c.key === 'stock') return `${fmtN(r.stock)} ${r.unit}`;
				if (c.key === 'min') return `${fmtN(r.min)} ${r.unit}`;
				if (c.key === 'lastBuy') return fmtDate(r.lastBuy);
				if (c.key === 'status') return <Status code={r.status} tone={TONE[r.status]} />;
				return r[c.key];
			}}
			summary={(rows) => {
				const count = (s) => rows.filter((r) => r.status === s).length;
				const worst = [...rows]
					.filter((r) => r.min > 0)
					.sort((a, b) => a.stock / a.min - b.stock / b.min)
					.slice(0, 5)
					.map((r) => ({ label: r.name, value: Math.round((r.stock / r.min) * 100) }));
				return (
					<Strip>
						<Mini title={t('stock.s.low')} value={fmtN(count('low') + count('empty'))} tone="text-bad">
							<ul className="grid gap-1 text-[13px]">
								{rows
									.filter((r) => r.status !== 'safe')
									.slice(0, 5)
									.map((r) => (
										<li key={r.id} className="flex items-center justify-between gap-2 border-b border-line pb-1 last:border-b-0">
											<span className="min-w-0 truncate">{r.name}</span>
											<span className={`shrink-0 font-display font-extrabold tabular-nums ${r.status === 'empty' ? 'text-bad' : ''}`}>{`${fmtN(r.stock)} ${r.unit}`}</span>
										</li>
									))}
							</ul>
						</Mini>
						<Mini title={t('stock.s.ratio')}>
							<HBars rows={worst} format={(v) => `${v}%`} color="var(--c5)" />
						</Mini>
						<Mini title={t('stock.s.status')}>
							<Donut
								size={104}
								data={['safe', 'low', 'empty'].map((s) => ({ label: t(`status.${s}`), value: count(s) }))}
								colors={['var(--c6)', 'var(--c2)', 'var(--c5)']}
								center={fmtN(rows.length)}
								centerLabel={t('stock.s.items')}
								ariaLabel={t('stock.s.status')}
							/>
						</Mini>
					</Strip>
				);
			}}
		/>
	);
}
