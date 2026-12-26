import CrudPage from '../../lib/components/CrudPage.jsx';
import { Strip, Mini } from '../../lib/components/Strip.jsx';
import { HBars, Donut } from '../../lib/charts/viz.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { REMITS, CARTS } from '../../lib/data/mie.js';
import { t } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { fmtDate, fmtN, cartOptions, cartLabel, Status, today } from './helpers.jsx';

const TONE = { ok: 'success', short: 'warning', closed: 'neutral' };
const CART_TONE = { open: 'success', closed: 'neutral', service: 'warning' };
const ROWS = [...REMITS].reverse();

/** Denah ringkas: enam titik jualan sebagai sel bernomor. */
function Board() {
	return (
		<ul className="grid grid-cols-2 gap-0 sm:grid-cols-3 xl:grid-cols-6">
			{CARTS.map((c) => {
				const td = REMITS.find((r) => r.cart === c.id && r.date === today);
				return (
					<li key={c.id} className="-mt-[2px] -ml-[2px] min-w-0 border-2 border-rule bg-surface p-3 first:mt-0 first:ml-0">
						<div className="flex items-center justify-between gap-2">
							<span className="bg-signal px-1.5 py-0.5 font-display text-[11px] font-extrabold text-signal-fg">{c.id}</span>
							<Status code={`cart_${c.status}`} tone={CART_TONE[c.status]} />
						</div>
						<p className="mt-2 font-display text-[13px] leading-tight font-extrabold break-words uppercase">{c.name}</p>
						<p className="truncate text-xs text-muted">{c.seller}</p>
						<p className="mt-2 font-display text-lg leading-none font-black tabular-nums">{td ? fmtN(td.portions) : '0'}</p>
						<p className="text-[11px] text-muted">{t('cart.portionsToday')}</p>
					</li>
				);
			})}
		</ul>
	);
}

export default function Gerobak() {
	const columns = [
		{ key: 'date', label: t('col.date'), sortable: true },
		{ key: 'cart', label: t('col.cart'), sortable: true },
		{ key: 'seller', label: t('cart.col.seller'), hideBelow: 'md' },
		{ key: 'portions', label: t('cart.col.portions'), sortable: true, align: 'right' },
		{ key: 'due', label: t('cart.col.due'), align: 'right', hideBelow: 'lg' },
		{ key: 'paid', label: t('cart.col.paid'), sortable: true, align: 'right' },
		{ key: 'status', label: t('col.status') }
	];
	const fields = [
		{ key: 'date', label: t('col.date'), type: 'date' },
		{ key: 'cart', label: t('col.cart'), type: 'select', options: cartOptions() },
		{ key: 'portions', label: t('cart.col.portions'), type: 'number' },
		{ key: 'paid', label: t('cart.col.paid'), type: 'number', step: '1000' }
	];
	return (
		<CrudPage
			title={t('nav.gerobak')}
			addLabel={t('cart.add')}
			rows={ROWS}
			columns={columns}
			fields={fields}
			searchKeys={['id', 'seller', 'date', 'cart']}
			searchPlaceholder={t('cart.search')}
			filter={{ key: 'cart', label: t('cart.filter'), options: cartOptions() }}
			blank={() => ({ date: today, cart: 'G1', portions: '100', paid: '2070000' })}
			itemName={(r) => `${r.id} (${cartLabel(r.cart)})`}
			prepare={(v, old, rows) => {
				const portions = Number(v.portions);
				const due = portions * 20700;
				const paid = Number(v.paid);
				return { id: old?.id ?? `ST-${String(rows.length + 1).padStart(3, '0')}`, date: v.date, cart: v.cart, seller: CARTS.find((c) => c.id === v.cart).seller, portions, due, paid, status: portions === 0 ? 'closed' : paid < due ? 'short' : 'ok' };
			}}
			cell={(r, c) => {
				if (c.key === 'date') return fmtDate(r.date);
				if (c.key === 'cart') return cartLabel(r.cart);
				if (c.key === 'due' || c.key === 'paid') return formatRupiah(r[c.key]);
				if (c.key === 'portions') return fmtN(r.portions);
				if (c.key === 'status') return <Status code={`remit_${r.status}`} tone={TONE[r.status]} />;
				return r[c.key];
			}}
			summary={(rows) => {
				const per = CARTS.map((c) => ({ label: c.name, value: rows.filter((r) => r.cart === c.id).reduce((a, r) => a + r.paid, 0) })).sort((a, b) => b.value - a.value);
				const st = ['open', 'closed', 'service'].map((s) => ({ label: t(`status.cart_${s}`), value: CARTS.filter((c) => c.status === s).length }));
				const short = rows.filter((r) => r.status === 'short').length;
				return (
					<div className="grid grid-cols-1 gap-4">
						<Board />
						<Strip cols={3}>
							<Mini title={t('cart.s.rank')} className="sm:col-span-2">
								<HBars rows={per} format={(v) => formatRupiah(v)} />
							</Mini>
							<div className="grid grid-cols-1 gap-4">
								<Mini title={t('cart.s.status')}>
									<Donut data={st} size={88} colors={['var(--c6)', 'var(--c4)', 'var(--c2)']} center={fmtN(CARTS.length)} centerLabel={t('cart.s.points')} ariaLabel={t('cart.s.status')} />
								</Mini>
								<Mini title={t('cart.s.short')} value={fmtN(short)} tone={short ? 'text-bad' : 'text-ok'}>
									<Badge tone={short ? 'warning' : 'success'}>{short ? t('cart.s.shortYes') : t('cart.s.shortNo')}</Badge>
								</Mini>
							</div>
						</Strip>
					</div>
				);
			}}
		/>
	);
}
