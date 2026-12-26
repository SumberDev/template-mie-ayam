/**
 * Data contoh Mie Ayam Bangjo (deterministik). Semua dihitung di level modul dari generator seeded.
 * Teks status/varian disimpan sebagai kode; label diambil dari i18n saat tampil.
 */
import { createRng } from './dummy.js';

const DAY = 86400000;
/** Hari ke-`back` sebelum 1 Desember 2026 (UTC tengah malam). */
export const dayAt = (back) => new Date(Date.UTC(2026, 11, 1) - back * DAY);
export const iso = (d) => d.toISOString().slice(0, 10);

export const VARIANTS = [
	{ key: 'biasa', price: 18000 },
	{ key: 'bakso', price: 24000 },
	{ key: 'pangsit', price: 22000 },
	{ key: 'ceker', price: 22000 },
	{ key: 'komplit', price: 32000 }
];
export const PRICE = Object.fromEntries(VARIANTS.map((v) => [v.key, v.price]));
export const HPP = { biasa: 11800, bakso: 15500, pangsit: 14400, ceker: 14600, komplit: 20500 };

export const CARTS = [
	{ id: 'G1', name: 'Kedai Pandanaran', kind: 'branch', place: 'Jl. Pandanaran No. 37, Semarang Tengah', seller: 'Slamet Riyadi', status: 'open' },
	{ id: 'G2', name: 'Gerobak 1 Sekolah', kind: 'cart', place: 'Depan SD Tunas Bangsa, Bulustalan', seller: 'Jumadi', status: 'open' },
	{ id: 'G3', name: 'Gerobak 2 Pasar Pagi', kind: 'cart', place: 'Gerbang timur Pasar Johar Baru', seller: 'Supardi', status: 'open' },
	{ id: 'G4', name: 'Gerobak 3 Perkantoran', kind: 'cart', place: 'Jl. Pemuda, deretan ruko', seller: 'Yanto Wibowo', status: 'closed' },
	{ id: 'G5', name: 'Cabang Tembalang', kind: 'branch', place: 'Jl. Banjarsari Raya No. 12, Tembalang', seller: 'Nur Hidayati', status: 'open' },
	{ id: 'G6', name: 'Gerobak 4 Kampus', kind: 'cart', place: 'Pintu belakang kampus, Jl. Prof. Soedarto', seller: 'Bagas Pratama', status: 'service' }
];
const CART_WEIGHT = [1.45, 0.8, 0.95, 0.9, 1.2, 0.7];

/** 30 hari penjualan harian per varian (untuk beranda). index 0 = 29 hari lalu. */
export const DAILY = (() => {
	const rng = createRng(2026);
	return Array.from({ length: 30 }, (_, k) => {
		const back = 29 - k;
		const d = dayAt(back);
		const dow = d.getUTCDay();
		const f = dow === 0 ? 0.78 : dow === 6 ? 1.12 : 1;
		const parts = [
			Math.round(f * rng.int(68, 92)),
			Math.round(f * rng.int(26, 40)),
			Math.round(f * rng.int(20, 32)),
			Math.round(f * rng.int(14, 24)),
			Math.round(f * rng.int(7, 15))
		];
		const porsi = parts.reduce((a, b) => a + b, 0);
		const omzet = parts.reduce((a, p, i) => a + p * VARIANTS[i].price, 0);
		const hpp = parts.reduce((a, p, i) => a + p * HPP[VARIANTS[i].key], 0);
		const fixed = 118000 + rng.int(-9000, 12000);
		return { date: iso(d), day: d.getUTCDate(), dow, parts, porsi, omzet, laba: omzet - hpp - fixed - 95000, kg: Math.round(porsi * 0.115 * 10) / 10 };
	});
})();

/** Omzet 30 hari sebelumnya (pembanding). */
export const PREV_OMZET = (() => {
	const rng = createRng(99);
	return DAILY.map((d) => Math.round((d.omzet * rng.float(0.82, 1.04)) / 1000) * 1000);
})();

/** Jam sibuk: 7 hari (Sen..Min) x 9 jam (06..14), jumlah porsi rata-rata. */
export const HEAT = (() => {
	const rng = createRng(31);
	const shape = [0.34, 0.5, 0.42, 0.38, 0.7, 1, 0.92, 0.5, 0.18];
	const day = [1, 0.97, 1.02, 1, 1.08, 1.12, 0.82];
	return day.map((df) => shape.map((s) => Math.round(s * df * 58 * rng.float(0.88, 1.1))));
})();

const PROD = (() => {
	const rng = createRng(11);
	const rows = [];
	let n = 1;
	for (let back = 14; back >= 0; back--) {
		const d = dayAt(back);
		for (const batch of ['pagi', 'siang']) {
			const terigu = batch === 'pagi' ? rng.int(14, 20) : rng.int(6, 10);
			const mie = Math.round(terigu * 1.5 * 10) / 10;
			const sisa = Math.round(rng.float(0, batch === 'pagi' ? 3.2 : 2.2) * 10) / 10;
			rows.push({
				id: `PM-${String(n++).padStart(3, '0')}`,
				date: iso(d),
				batch,
				flour: terigu,
				egg: terigu * 4 + rng.int(-4, 8),
				noodle: mie,
				portion: 110,
				sold: Math.round((mie - sisa) * 10) / 10,
				left: sisa
			});
		}
	}
	return rows;
})();
export const PRODUCTION = PROD;

export const SALES = (() => {
	const rng = createRng(21);
	const slots = ['06.30', '07.15', '08.40', '10.20', '11.30', '12.10', '12.45', '13.20'];
	return Array.from({ length: 48 }, (_, i) => {
		const back = Math.floor(i / 4);
		const variant = rng.weighted(VARIANTS.map((v) => v.key), [46, 20, 15, 11, 8]);
		const cart = rng.weighted(CARTS, CART_WEIGHT);
		const qty = rng.int(6, 34);
		return { id: `PJ-${String(1200 + i)}`, date: iso(dayAt(back)), time: slots[i % slots.length], cart: cart.id, variant, qty, price: PRICE[variant], total: qty * PRICE[variant], pay: rng.bool(0.42) ? 'qris' : 'cash' };
	});
})();

const STOCK_BASE = [
	['Ayam fillet', 'protein', 'kg', 40, 'Pak Darto, RPA Mijen'],
	['Ceker ayam', 'protein', 'kg', 18, 'Pak Darto, RPA Mijen'],
	['Bakso sapi halus', 'protein', 'kg', 14, 'Bakso Sentosa Rejo'],
	['Sawi hijau', 'veg', 'ikat', 30, 'Pasar Johar, Bu Mimin'],
	['Daun bawang', 'veg', 'ikat', 20, 'Pasar Johar, Bu Mimin'],
	['Bawang putih', 'spice', 'kg', 8, 'Toko Mulya Jaya'],
	['Bawang merah', 'spice', 'kg', 10, 'Toko Mulya Jaya'],
	['Minyak bawang', 'spice', 'liter', 12, 'Dibuat sendiri'],
	['Kecap manis', 'spice', 'botol', 24, 'Toko Mulya Jaya'],
	['Kecap asin', 'spice', 'botol', 8, 'Toko Mulya Jaya'],
	['Merica bubuk', 'spice', 'bungkus', 10, 'Toko Mulya Jaya'],
	['Garam', 'spice', 'kg', 6, 'Toko Mulya Jaya'],
	['Gula merah', 'spice', 'kg', 5, 'Toko Mulya Jaya'],
	['Cabai rawit', 'veg', 'kg', 6, 'Pasar Johar, Bu Mimin'],
	['Terigu protein tinggi', 'staple', 'sak', 6, 'UD Sumber Pangan'],
	['Telur ayam', 'staple', 'tray', 10, 'UD Sumber Pangan'],
	['Tepung tapioka', 'staple', 'kg', 8, 'UD Sumber Pangan'],
	['Kerupuk pangsit', 'staple', 'pak', 40, 'Pak Hendra, Kudus'],
	['Kulit pangsit', 'staple', 'pak', 30, 'Pak Hendra, Kudus'],
	['Minyak goreng', 'staple', 'liter', 36, 'UD Sumber Pangan'],
	['Teh celup', 'drink', 'kotak', 12, 'Toko Mulya Jaya'],
	['Jeruk peras', 'drink', 'kg', 8, 'Pasar Johar, Bu Mimin'],
	['Es batu balok', 'drink', 'balok', 14, 'Pabrik Es Gajah Mada'],
	['Gas elpiji 12 kg', 'energy', 'tabung', 6, 'Agen Gas Pandanaran'],
	['Gas elpiji 3 kg', 'energy', 'tabung', 8, 'Agen Gas Pandanaran'],
	['Mangkuk dan tutup bawa pulang', 'pack', 'pak', 20, 'Toko Plastik Kita'],
	['Kantong plastik kuah', 'pack', 'pak', 25, 'Toko Plastik Kita'],
	['Sendok garpu kayu', 'pack', 'pak', 18, 'Toko Plastik Kita']
];
export const STOCK = (() => {
	const rng = createRng(41);
	return STOCK_BASE.map(([name, cat, unit, min, supplier], i) => {
		const r = rng.next();
		const stock = r < 0.12 ? 0 : r < 0.34 ? Math.max(1, Math.round(min * rng.float(0.3, 0.9))) : Math.round(min * rng.float(1.1, 2.4));
		return { id: `BH-${String(i + 1).padStart(2, '0')}`, name, cat, unit, min, stock, lastBuy: iso(dayAt(rng.int(0, 9))), supplier };
	});
})();

/** Setoran harian per gerobak: 6 gerobak x 7 hari. */
export const REMITS = (() => {
	const rng = createRng(51);
	const rows = [];
	let n = 1;
	for (let back = 6; back >= 0; back--) {
		CARTS.forEach((c, ci) => {
			const open = !(c.status === 'service' && back < 3);
			const portions = open ? Math.round(rng.int(80, 130) * CART_WEIGHT[ci] * 0.95) : 0;
			const due = portions * 20700;
			const paid = open ? due - rng.pick([0, 0, 0, 0, 0, 0, 0, 0, 5000, 10000]) : 0;
			rows.push({ id: `ST-${String(n++).padStart(3, '0')}`, date: iso(dayAt(back)), cart: c.id, seller: c.seller, portions, due, paid, status: !open ? 'closed' : paid < due ? 'short' : 'ok' });
		});
	}
	return rows;
})();

/** Laba harian per gerobak: 6 gerobak x 6 hari. */
export const PROFIT = (() => {
	const rng = createRng(61);
	const rows = [];
	let n = 1;
	for (let back = 5; back >= 0; back--) {
		CARTS.forEach((c, ci) => {
			const portions = Math.round(rng.int(80, 130) * CART_WEIGHT[ci] * 0.95);
			const revenue = portions * rng.int(20400, 21200);
			const cogs = Math.round((portions * rng.int(12900, 13700)) / 100) * 100;
			const gas = c.kind === 'cart' ? rng.int(18, 26) * 1000 : rng.int(30, 42) * 1000;
			const rent = c.kind === 'branch' ? 145000 : 25000;
			rows.push({ id: `LB-${String(n++).padStart(3, '0')}`, date: iso(dayAt(back)), cart: c.id, portions, revenue, cogs, gas, rent, profit: revenue - cogs - gas - rent });
		});
	}
	return rows;
})();

export const cartName = (id) => CARTS.find((c) => c.id === id)?.name ?? id;
