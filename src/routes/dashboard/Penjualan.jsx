import CrudPage from '../../lib/components/CrudPage.jsx';
import { Strip, Mini } from '../../lib/components/Strip.jsx';
import { MiniBars, Donut, SegBar } from '../../lib/charts/viz.jsx';
import { SALES, VARIANTS, PRICE } from '../../lib/data/mie.js';
import { t } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';
import Badge from '../../lib/components/Badge.jsx';
import { fmtDate, fmtN, cartOptions, cartLabel, sumByDate, today } from './helpers.jsx';

export default function Penjualan() {
	const columns = [
		{ key: 'id', label: t('col.id'), hideBelow: 'lg' },
		{ key: 'date', label: t('col.date'), sortable: true },
		{ key: 'time', label: t('sales.col.time'), hideBelow: 'md' },
		{ key: 'cart', label: t('col.cart'), hideBelow: 'sm' },
		{ key: 'variant', label: t('sales.col.variant'), sortable: true },
		{ key: 'qty', label: t('sales.col.qty'), sortable: true, align: 'right' },
		{ key: 'price', label: t('sales.col.price'), align: 'right', hideBelow: 'lg' },
		{ key: 'total', label: t('col.total'), sortable: true, align: 'right' },
		{ key: 'pay', label: t('sales.col.pay'), hideBelow: 'md' }
	];
	const fields = [
		{ key: 'date', label: t('col.date'), type: 'date' },
		{ key: 'time', label: t('sales.col.time'), type: 'time' },
		{ key: 'cart', label: t('col.cart'), type: 'select', options: cartOptions() },
		{ key: 'variant', label: t('sales.col.variant'), type: 'select', options: VARIANTS.map((v) => ({ value: v.key, label: t(`variant.${v.key}`) })) },
		{ key: 'qty', label: t('sales.col.qty'), type: 'number', min: 1 },
		{ key: 'pay', label: t('sales.col.pay'), type: 'select', options: [{ value: 'cash', label: t('pay.cash') }, { value: 'qris', label: t('pay.qris') }] }
	];
	return (
		<CrudPage
			title={t('nav.penjualan')}
			addLabel={t('sales.add')}
			rows={SALES}
			columns={columns}
			fields={fields}
			searchKeys={['id', 'date', 'variant', 'cart']}
			searchPlaceholder={t('sales.search')}
			filter={{ key: 'variant', label: t('sales.filter'), options: VARIANTS.map((v) => ({ value: v.key, label: t(`variant.${v.key}`) })) }}
			blank={() => ({ date: today, time: '12.00', cart: 'G1', variant: 'biasa', qty: '10', pay: 'cash' })}
			itemName={(r) => `${r.id} (${t(`variant.${r.variant}`)})`}
			prepare={(v, old, rows) => ({ id: old?.id ?? `PJ-${1300 + rows.length}`, date: v.date, time: v.time.replace(':', '.'), cart: v.cart, variant: v.variant, qty: Number(v.qty), price: PRICE[v.variant], total: Number(v.qty) * PRICE[v.variant], pay: v.pay })}
			cell={(r, c) => {
				if (c.key === 'date') return fmtDate(r.date);
				if (c.key === 'cart') return cartLabel(r.cart);
				if (c.key === 'variant') return t(`variant.${r.variant}`);
				if (c.key === 'price' || c.key === 'total') return formatRupiah(r[c.key]);
				if (c.key === 'pay') return <Badge tone={r.pay === 'qris' ? 'primary' : 'neutral'}>{t(`pay.${r.pay}`)}</Badge>;
				return r[c.key];
			}}
			summary={(rows) => {
				const byDay = sumByDate(rows, 'qty').slice(-12);
				const qty = VARIANTS.map((v) => ({ label: t(`variant.${v.key}`), value: rows.filter((r) => r.variant === v.key).reduce((a, r) => a + r.qty, 0) }));
				const total = rows.reduce((a, r) => a + r.total, 0);
				const qris = rows.filter((r) => r.pay === 'qris').reduce((a, r) => a + r.total, 0);
				return (
					<Strip>
						<Mini title={t('sales.s.perDay')} value={fmtN(byDay.reduce((a, d) => a + d.value, 0))}>
							<MiniBars data={byDay.map((d) => d.value)} labels={byDay.map((d) => d.date.slice(5))} ariaLabel={t('sales.s.perDay')} />
						</Mini>
						<Mini title={t('sales.s.mix')}>
							<Donut data={qty} size={104} center={fmtN(qty.reduce((a, d) => a + d.value, 0))} centerLabel={t('sales.s.portions')} ariaLabel={t('sales.s.mix')} />
						</Mini>
						<Mini title={t('sales.s.pay')} value={formatRupiah(total)}>
							<SegBar parts={[{ label: t('pay.cash'), value: total - qris }, { label: t('pay.qris'), value: qris }]} colors={['var(--c3)', 'var(--c1)']} ariaLabel={t('sales.s.pay')} />
						</Mini>
					</Strip>
				);
			}}
		/>
	);
}
