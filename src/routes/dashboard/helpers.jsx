import Badge from '../../lib/components/Badge.jsx';
import { i18n, t } from '../../lib/i18n/index.js';
import { formatDate, formatNumber } from '../../lib/utils/format.js';
import { CARTS } from '../../lib/data/mie.js';

export const fmtDate = (d) => formatDate(d, 'medium', i18n.intl);
export const fmtNum = (v, d = 0) => new Intl.NumberFormat(i18n.intl, { maximumFractionDigits: d, minimumFractionDigits: d }).format(v);
export const fmtN = (v) => formatNumber(v, i18n.intl);
export const cartOptions = () => CARTS.map((c) => ({ value: c.id, label: c.name }));
export const cartLabel = (id) => CARTS.find((c) => c.id === id)?.name ?? id;

/** Badge status dari kode: label dari i18n `status.<kode>`. */
export function Status({ code, tone }) {
	return <Badge tone={tone}>{t(`status.${code}`)}</Badge>;
}

/** Jumlahkan nilai per tanggal, urut naik. */
export function sumByDate(rows, field) {
	const m = new Map();
	for (const r of rows) m.set(r.date, (m.get(r.date) ?? 0) + Number(r[field] || 0));
	return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([date, value]) => ({ date, value }));
}
export const dayNum = (iso) => Number(iso.slice(8, 10));
export const today = '2026-12-01';
