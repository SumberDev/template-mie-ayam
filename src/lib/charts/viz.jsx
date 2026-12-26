/**
 * Grafik SVG/CSS buatan sendiri (tanpa pustaka). Warna dari token --c1..--c6 sehingga ikut tema terang/gelap.
 * Semua teks yang terlihat dikirim lewat props (sudah diterjemahkan oleh pemanggil).
 */
import { useEffect, useId, useRef, useState } from 'react';
import { i18n } from '../i18n/index.js';
import { formatNumber } from '../utils/format.js';

/** Lebar wadah (px) supaya teks grafik tetap berukuran asli di HP. */
function useWidth(def = 720) {
	const ref = useRef(null);
	const [w, setW] = useState(def);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	return [ref, w];
}

export const COLORS = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];

/** Garis kecil di dalam KPI dan sel tabel. */
export function Sparkline({ data, color = 'var(--c1)', width = 96, height = 28, label }) {
	const max = Math.max(...data);
	const min = Math.min(...data);
	const span = max - min || 1;
	const pts = data.map((v, i) => [(i / (data.length - 1)) * width, height - 3 - ((v - min) / span) * (height - 6)]);
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
	return (
		<svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="block max-w-full" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
			<path d={`${d}L${width} ${height}L0 ${height}Z`} fill={color} opacity="0.16" />
			<path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
			<circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2.6" fill={color} />
		</svg>
	);
}

/** Batang bertumpuk. days: [{ label, parts: number[] }], keys: nama seri, tooltip + fokus papan ketik. */
export function StackedBars({ days, keys, colors = COLORS, ariaLabel, unit = '' }) {
	const [hover, setHover] = useState(null);
	const [boxRef, W] = useWidth();
	const H = W < 520 ? 230 : 270;
	const pad = { l: 38, r: 8, t: 10, b: 26 };
	const totals = days.map((d) => d.parts.reduce((a, b) => a + b, 0));
	const rawMax = Math.max(...totals);
	const step = rawMax > 300 ? 100 : 50;
	const max = Math.ceil(rawMax / step) * step;
	const iw = W - pad.l - pad.r;
	const ih = H - pad.t - pad.b;
	const bw = iw / days.length;
	const barW = Math.max(4, bw * 0.68);
	const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);
	const every = Math.max(1, Math.ceil(days.length / Math.floor(iw / 30)));
	const fmt = (v) => formatNumber(v, i18n.intl);
	const h = hover != null ? days[hover] : null;
	return (
		<div className="relative" ref={boxRef}>
			<svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block h-auto max-w-full" role="group" aria-label={ariaLabel} onPointerLeave={() => setHover(null)}>
				{ticks.map((v) => {
					const y = pad.t + ih - (v / max) * ih;
					return (
						<g key={v}>
							<line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="var(--grid)" strokeWidth="1" />
							<text x={pad.l - 6} y={y + 4} textAnchor="end" fontSize="11" fill="var(--muted)" className="tabular-nums">
								{v}
							</text>
						</g>
					);
				})}
				{days.map((d, i) => {
					const x = pad.l + i * bw + (bw - barW) / 2;
					let acc = 0;
					return (
						<g key={d.label + i} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0} role="img" aria-label={`${d.label}: ${fmt(totals[i])} ${unit}`}>
							<rect x={pad.l + i * bw} y={pad.t} width={bw} height={ih} fill="transparent" />
							{hover === i && <rect x={pad.l + i * bw} y={pad.t} width={bw} height={ih} fill="var(--c1)" opacity="0.1" />}
							{d.parts.map((p, k) => {
								const hh = (p / max) * ih;
								acc += p;
								const y = pad.t + ih - (acc / max) * ih;
								return <rect key={k} x={x} y={y} width={barW} height={Math.max(0, hh - 0.8)} fill={colors[k]} />;
							})}
							{i % every === 0 && (
								<text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--muted)" className="tabular-nums">
									{d.label}
								</text>
							)}
						</g>
					);
				})}
				<line x1={pad.l} x2={W - pad.r} y1={pad.t + ih} y2={pad.t + ih} stroke="var(--rule)" strokeWidth="2" />
			</svg>
			{h && (
				<div
					className="pointer-events-none absolute top-1 z-10 min-w-36 border-2 border-rule bg-surface p-2 text-xs shadow-none"
					style={{ left: `${Math.min(72, Math.max(0, ((pad.l + hover * bw) / W) * 100 - 2))}%` }}
					role="status"
				>
					<p className="font-display font-extrabold tabular-nums">{`${h.label}: ${fmt(totals[hover])} ${unit}`}</p>
					<ul className="mt-1 grid gap-0.5">
						{keys.map((k, i) => (
							<li key={k} className="flex items-center justify-between gap-3">
								<span className="flex items-center gap-1.5">
									<span className="size-2.5" style={{ background: colors[i] }} aria-hidden="true"></span>
									{k}
								</span>
								<span className="tabular-nums">{fmt(h.parts[i])}</span>
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
}

/** Legenda horizontal. */
export function Legend({ items, colors = COLORS, className = '' }) {
	return (
		<ul className={`flex flex-wrap gap-x-4 gap-y-1 text-xs text-fg ${className}`}>
			{items.map((k, i) => (
				<li key={k} className="flex items-center gap-1.5">
					<span className="size-3 border border-rule/40" style={{ background: colors[i % colors.length] }} aria-hidden="true"></span>
					{k}
				</li>
			))}
		</ul>
	);
}

/** Peringkat batang horizontal. rows: [{ label, value, sub? }] */
export function HBars({ rows, format = (v) => formatNumber(v, i18n.intl), color = 'var(--c1)' }) {
	const max = Math.max(...rows.map((r) => r.value)) || 1;
	return (
		<ol className="grid gap-2.5">
			{rows.map((r, i) => (
				<li key={r.label} className="grid grid-cols-[1.4rem_minmax(0,1fr)] items-center gap-x-2 gap-y-0.5">
					<span className="font-display text-xs font-extrabold text-muted tabular-nums">{i + 1}</span>
					<div className="min-w-0">
						<div className="flex items-baseline justify-between gap-2 text-[13px]">
							<span className="min-w-0 truncate font-semibold">{r.label}</span>
							<span className="shrink-0 font-display font-extrabold tabular-nums">{format(r.value)}</span>
						</div>
						<div className="mt-1 h-3 bg-surface-2" aria-hidden="true">
							<div className="h-full" style={{ width: `${(r.value / max) * 100}%`, background: i === 0 ? color : 'var(--c3)' }}></div>
						</div>
					</div>
				</li>
			))}
		</ol>
	);
}

/** Donat. data: [{ label, value }] */
export function Donut({ data, center, centerLabel, colors = COLORS, ariaLabel, size = 132 }) {
	const total = data.reduce((a, d) => a + d.value, 0) || 1;
	const r = 46;
	const c = 2 * Math.PI * r;
	let acc = 0;
	const fmt = (v) => formatNumber(v, i18n.intl);
	return (
		<div className="flex flex-wrap items-center gap-4">
			<svg viewBox="0 0 120 120" width={size} height={size} className="shrink-0" role="img" aria-label={ariaLabel}>
				<circle cx="60" cy="60" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="18" />
				<g transform="rotate(-90 60 60)">
					{data.map((d, i) => {
						const len = (d.value / total) * c;
						const el = <circle key={d.label} cx="60" cy="60" r={r} fill="none" stroke={colors[i]} strokeWidth="18" strokeDasharray={`${Math.max(0, len - 1.5)} ${c}`} strokeDashoffset={-acc} />;
						acc += len;
						return el;
					})}
				</g>
				{center && (
					<>
						<text x="60" y="61" textAnchor="middle" fontSize="17" fontWeight="800" fill="var(--fg)" fontFamily="var(--font-display)" className="tabular-nums">
							{center}
						</text>
						{centerLabel && (
							<text x="60" y="76" textAnchor="middle" fontSize="8.5" fill="var(--muted)">
								{centerLabel}
							</text>
						)}
					</>
				)}
			</svg>
			<ul className="grid min-w-0 flex-1 gap-1.5 text-[13px]">
				{data.map((d, i) => (
					<li key={d.label} className="flex items-center justify-between gap-3">
						<span className="flex min-w-0 items-center gap-1.5">
							<span className="size-3 shrink-0" style={{ background: colors[i] }} aria-hidden="true"></span>
							<span className="truncate">{d.label}</span>
						</span>
						<span className="shrink-0 font-display font-extrabold tabular-nums">{`${fmt(d.value)} (${Math.round((d.value / total) * 100)}%)`}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Peta panas hari x jam. matrix[row][col]. */
export function Heat({ matrix, rowLabels, colLabels, ariaLabel, unit }) {
	const max = Math.max(...matrix.flat());
	return (
		<div role="img" aria-label={ariaLabel}>
			<div className="grid gap-[3px]" style={{ gridTemplateColumns: `2.1rem repeat(${colLabels.length}, minmax(0, 1fr))` }}>
				<span></span>
				{colLabels.map((c) => (
					<span key={c} className="text-center text-[10px] text-muted tabular-nums">
						{c}
					</span>
				))}
				{matrix.map((row, ri) => (
					<Row key={rowLabels[ri]} label={rowLabels[ri]} row={row} max={max} unit={unit} colLabels={colLabels} />
				))}
			</div>
			<div className="mt-2 flex items-center gap-2 text-[10px] text-muted" aria-hidden="true">
				<span>0</span>
				<span className="h-2 flex-1" style={{ background: 'linear-gradient(to right, var(--surface-2), var(--c1))' }}></span>
				<span className="tabular-nums">{max}</span>
			</div>
		</div>
	);
}
function Row({ label, row, max, unit, colLabels }) {
	return (
		<>
			<span className="self-center text-[11px] font-semibold text-muted">{label}</span>
			{row.map((v, i) => (
				<span
					key={i}
					title={`${label} ${colLabels[i]}: ${v} ${unit}`}
					className="aspect-square min-h-5 w-full"
					style={{ background: `color-mix(in oklch, var(--c1) ${Math.round((v / max) * 100)}%, var(--surface-2))` }}
				></span>
			))}
		</>
	);
}

/** Cincin progres. */
export function Ring({ value, max, label, sub, size = 150, ariaLabel }) {
	const pct = Math.min(1, value / max);
	const r = 52;
	const c = 2 * Math.PI * r;
	return (
		<svg viewBox="0 0 130 130" width={size} height={size} className="block max-w-full" role="img" aria-label={ariaLabel}>
			<circle cx="65" cy="65" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="14" />
			<circle cx="65" cy="65" r={r} fill="none" stroke="var(--c1)" strokeWidth="14" strokeDasharray={`${pct * c} ${c}`} transform="rotate(-90 65 65)" />
			<text x="65" y="68" textAnchor="middle" fontSize="26" fontWeight="900" fill="var(--fg)" fontFamily="var(--font-display)" className="tabular-nums">
				{label}
			</text>
			{sub && (
				<text x="65" y="84" textAnchor="middle" fontSize="9" fill="var(--muted)">
					{sub}
				</text>
			)}
		</svg>
	);
}

/** Garis/area dengan pembanding periode lalu. series: number[]; compare: number[] */
export function Trend({ series, compare, labels, ariaLabel, format = (v) => v, yLabel }) {
	const uid = useId();
	const [boxRef, W] = useWidth();
	const H = W < 520 ? 190 : 220;
	const pad = { l: 46, r: 8, t: 10, b: 24 };
	const all = [...series, ...(compare ?? [])];
	const max = Math.max(...all) * 1.08;
	const min = 0;
	const iw = W - pad.l - pad.r;
	const ih = H - pad.t - pad.b;
	const X = (i) => pad.l + (i / (series.length - 1)) * iw;
	const Y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;
	const path = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
	const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
	const [hv, setHv] = useState(null);
	return (
		<div className="relative" ref={boxRef}>
			<svg
				viewBox={`0 0 ${W} ${H}`}
				width={W}
				height={H}
				className="block h-auto max-w-full"
				role="img"
				aria-label={ariaLabel}
				onPointerMove={(e) => {
					const r = e.currentTarget.getBoundingClientRect();
					const x = ((e.clientX - r.left) / r.width) * W;
					setHv(Math.max(0, Math.min(series.length - 1, Math.round(((x - pad.l) / iw) * (series.length - 1)))));
				}}
				onPointerLeave={() => setHv(null)}
			>
				<defs>
					<linearGradient id={`${uid}-a`} x1="0" x2="0" y1="0" y2="1">
						<stop offset="0" stopColor="var(--c1)" stopOpacity="0.35" />
						<stop offset="1" stopColor="var(--c1)" stopOpacity="0.02" />
					</linearGradient>
				</defs>
				{ticks.map((v) => (
					<g key={v}>
						<line x1={pad.l} x2={W - pad.r} y1={Y(v)} y2={Y(v)} stroke="var(--grid)" />
						<text x={pad.l - 6} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="var(--muted)" className="tabular-nums">
							{yLabel(v)}
						</text>
					</g>
				))}
				{labels.map((l, i) =>
					i % Math.ceil(labels.length / 8) === 0 ? (
						<text key={l + i} x={X(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--muted)" className="tabular-nums">
							{l}
						</text>
					) : null
				)}
				{compare && <path d={path(compare)} fill="none" stroke="var(--c4)" strokeWidth="2" strokeDasharray="5 4" />}
				<path d={`${path(series)}L${X(series.length - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z`} fill={`url(#${uid}-a)`} />
				<path d={path(series)} fill="none" stroke="var(--c1)" strokeWidth="3" strokeLinejoin="round" />
				{hv != null && (
					<g>
						<line x1={X(hv)} x2={X(hv)} y1={pad.t} y2={pad.t + ih} stroke="var(--rule)" strokeWidth="1.5" />
						<circle cx={X(hv)} cy={Y(series[hv])} r="5" fill="var(--c1)" stroke="var(--surface)" strokeWidth="2" />
						{compare && <circle cx={X(hv)} cy={Y(compare[hv])} r="4" fill="var(--c4)" stroke="var(--surface)" strokeWidth="2" />}
					</g>
				)}
			</svg>
			{hv != null && (
				<div className="pointer-events-none absolute top-1 z-10 border-2 border-rule bg-surface p-2 text-xs" style={{ left: `${Math.min(70, Math.max(2, (X(hv) / W) * 100 - 6))}%` }} role="status">
					<p className="font-display font-extrabold">{labels[hv]}</p>
					<p className="tabular-nums">{format(series[hv])}</p>
					{compare && <p className="text-muted tabular-nums">{format(compare[hv])}</p>}
				</div>
			)}
		</div>
	);
}

/** Batang mini untuk strip ringkasan halaman manajemen. */
export function MiniBars({ data, color = 'var(--c1)', height = 64, labels, ariaLabel }) {
	const max = Math.max(...data) || 1;
	return (
		<div role="img" aria-label={ariaLabel}>
			<div className="flex items-end gap-[3px]" style={{ height }}>
				{data.map((v, i) => (
					<span key={i} className="min-w-0 flex-1" title={labels ? `${labels[i]}: ${v}` : String(v)} style={{ height: `${Math.max(4, (v / max) * 100)}%`, background: i === data.length - 1 ? color : 'var(--c3)' }}></span>
				))}
			</div>
		</div>
	);
}

/** Batang segmen tunggal (komposisi). parts: [{ label, value }] */
export function SegBar({ parts, colors = COLORS, ariaLabel }) {
	const total = parts.reduce((a, p) => a + p.value, 0) || 1;
	return (
		<div>
			<div className="flex h-5 w-full overflow-hidden border-2 border-rule" role="img" aria-label={ariaLabel}>
				{parts.map((p, i) => (
					<span key={p.label} style={{ width: `${(p.value / total) * 100}%`, background: colors[i] }} title={`${p.label}: ${Math.round((p.value / total) * 100)}%`}></span>
				))}
			</div>
			<Legend items={parts.map((p) => `${p.label} ${Math.round((p.value / total) * 100)}%`)} colors={colors} className="mt-2" />
		</div>
	);
}
