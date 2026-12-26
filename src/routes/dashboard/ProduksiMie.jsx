import CrudPage from '../../lib/components/CrudPage.jsx';
import { Strip, Mini } from '../../lib/components/Strip.jsx';
import { MiniBars, Sparkline, SegBar } from '../../lib/charts/viz.jsx';
import { PRODUCTION } from '../../lib/data/mie.js';
import { t } from '../../lib/i18n/index.js';
import { fmtDate, fmtNum, Status, sumByDate, today } from './helpers.jsx';

const statusOf = (left) => (left < 0.8 ? 'sold' : left < 2 ? 'little' : 'much');
const TONE = { sold: 'success', little: 'warning', much: 'danger' };
const withStatus = (r) => ({ ...r, status: statusOf(r.left) });
const ROWS = PRODUCTION.map(withStatus).reverse();

export default function ProduksiMie() {
	const columns = [
		{ key: 'date', label: t('col.date'), sortable: true },
		{ key: 'batch', label: t('prod.col.batch'), hideBelow: 'sm' },
		{ key: 'flour', label: t('prod.col.flour'), sortable: true, align: 'right', hideBelow: 'md' },
		{ key: 'egg', label: t('prod.col.egg'), align: 'right', hideBelow: 'md' },
		{ key: 'noodle', label: t('prod.col.noodle'), sortable: true, align: 'right' },
		{ key: 'portion', label: t('prod.col.portion'), align: 'right', hideBelow: 'lg' },
		{ key: 'sold', label: t('prod.col.sold'), align: 'right', hideBelow: 'md' },
		{ key: 'left', label: t('prod.col.left'), sortable: true, align: 'right' },
		{ key: 'status', label: t('col.status') }
	];
	const fields = [
		{ key: 'date', label: t('col.date'), type: 'date' },
		{ key: 'batch', label: t('prod.col.batch'), type: 'select', options: [{ value: 'pagi', label: t('prod.batch.pagi') }, { value: 'siang', label: t('prod.batch.siang') }] },
		{ key: 'flour', label: t('prod.col.flour'), type: 'number', step: '0.5' },
		{ key: 'egg', label: t('prod.col.egg'), type: 'number' },
		{ key: 'noodle', label: t('prod.col.noodle'), type: 'number', step: '0.1' },
		{ key: 'portion', label: t('prod.col.portion'), type: 'number' },
		{ key: 'left', label: t('prod.col.left'), type: 'number', step: '0.1' }
	];
	return (
		<CrudPage
			title={t('nav.produksi')}
			addLabel={t('prod.add')}
			rows={ROWS}
			columns={columns}
			fields={fields}
			searchKeys={['id', 'date', 'batch']}
			searchPlaceholder={t('prod.search')}
			filter={{ key: 'status', label: t('prod.filter'), options: ['sold', 'little', 'much'].map((v) => ({ value: v, label: t(`status.${v}`) })) }}
			blank={() => ({ date: today, batch: 'pagi', flour: '16', egg: '66', noodle: '24', portion: '110', left: '0' })}
			itemName={(r) => `${r.id} (${fmtDate(r.date)})`}
			prepare={(v, old, rows) => {
				const noodle = Number(v.noodle);
				const left = Math.min(noodle, Number(v.left));
				return withStatus({ id: old?.id ?? `PM-${String(rows.length + 1).padStart(3, '0')}`, date: v.date, batch: v.batch, flour: Number(v.flour), egg: Number(v.egg), noodle, portion: Number(v.portion), sold: Math.round((noodle - left) * 10) / 10, left });
			}}
			cell={(r, c) => {
				if (c.key === 'date') return fmtDate(r.date);
				if (c.key === 'batch') return t(`prod.batch.${r.batch}`);
				if (['flour', 'noodle', 'sold', 'left'].includes(c.key)) return fmtNum(r[c.key], 1);
				if (c.key === 'portion') return `${r.portion} g`;
				if (c.key === 'status') return <Status code={r.status} tone={TONE[r.status]} />;
				return r[c.key];
			}}
			summary={(rows) => {
				const noodle = sumByDate(rows, 'noodle').slice(-14);
				const flour = sumByDate(rows, 'flour').slice(-14);
				const td = rows.filter((r) => r.date === today);
				const nT = td.reduce((a, r) => a + r.noodle, 0);
				const lT = td.reduce((a, r) => a + r.left, 0);
				const pT = td.reduce((a, r) => a + (r.sold * 1000) / r.portion, 0);
				return (
					<Strip cols={4}>
						<Mini title={t('prod.s.noodle')} value={`${fmtNum(nT, 1)} kg`}>
							<MiniBars data={noodle.map((d) => d.value)} labels={noodle.map((d) => d.date.slice(5))} ariaLabel={t('prod.s.noodle')} />
						</Mini>
						<Mini title={t('prod.s.left')} value={`${fmtNum(lT, 1)} kg`} tone={lT >= 2 ? 'text-bad' : 'text-ok'}>
							<SegBar parts={[{ label: t('prod.col.sold'), value: Math.max(0, nT - lT) }, { label: t('prod.col.left'), value: lT }]} colors={['var(--c1)', 'var(--c5)']} ariaLabel={t('prod.s.left')} />
						</Mini>
						<Mini title={t('prod.s.flour')} value={`${fmtNum(td.reduce((a, r) => a + r.flour, 0))} kg`}>
							<Sparkline data={flour.map((d) => d.value)} width={220} height={40} label={t('prod.s.flour')} />
						</Mini>
						<Mini title={t('prod.s.portions')} value={fmtNum(pT)}>
							<Sparkline data={sumByDate(rows, 'sold').slice(-14).map((d) => d.value)} width={220} height={40} color="var(--c3)" label={t('prod.s.portionsHint')} />
						</Mini>
					</Strip>
				);
			}}
		/>
	);
}
