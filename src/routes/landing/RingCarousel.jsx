import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Photo from './Photo.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

const ITEMS = [
	{ photo: '01', price: 18000 },
	{ photo: '03', price: 20000 },
	{ photo: '11', price: 22000 },
	{ photo: '05', price: 14000 },
	{ photo: '07', price: 17000 }
];

/** Cincin 3D (CSS perspective + rotateY): tarik, tombol panah, atau papan ketik. Gerak dikurangi: daftar geser horizontal. */
export default function RingCarousel() {
	const names = tm('landing.ring.items');
	const m = ITEMS.length;
	// Cincin 10 sisi: tiap foto dua kali (di seberang), supaya sisi depan menampilkan 5 kartu berdampingan.
	const n = m * 2;
	const step = 360 / n;
	const [idx, setIdx] = useState(0);
	const [drag, setDrag] = useState(0);
	const [dragging, setDragging] = useState(false);
	const [reduced, setReduced] = useState(false);
	const [cardW, setCardW] = useState(260);
	const stageRef = useRef(null);
	const start = useRef(null);

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		setReduced(mq.matches);
		const on = (e) => setReduced(e.matches);
		mq.addEventListener('change', on);
		return () => mq.removeEventListener('change', on);
	}, []);

	useEffect(() => {
		const el = stageRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => setCardW(Math.max(190, Math.min(260, el.clientWidth * 0.46))));
		ro.observe(el);
		return () => ro.disconnect();
	}, [reduced]);

	const radius = (cardW / 2 / Math.tan(Math.PI / n)) * 1.08 + 10;
	const go = (d) => setIdx((i) => i + d);
	const active = ((idx % m) + m) % m;

	const onDown = (e) => {
		start.current = { x: e.clientX, idx };
		setDragging(true);
		e.currentTarget.setPointerCapture?.(e.pointerId);
	};
	const onMove = (e) => {
		if (!start.current) return;
		setDrag(e.clientX - start.current.x);
	};
	const onUp = () => {
		if (!start.current) return;
		const moved = Math.round(-drag / 140);
		start.current = null;
		setDragging(false);
		setDrag(0);
		if (moved) go(moved);
	};
	const onKey = (e) => {
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			go(1);
		}
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			go(-1);
		}
	};
	const onWheel = (e) => {
		if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 24) go(e.deltaX > 0 ? 1 : -1);
	};

	const card = (it, i) => (
		<figure className="cut m-0 flex h-full flex-col border-2 border-rule bg-surface">
			<div className="aspect-[4/5] overflow-hidden border-b-2 border-rule">
				<Photo id={it.photo} alt={names[i].alt} sizes="300px" />
			</div>
			<figcaption className="flex items-end justify-between gap-2 p-3">
				<span className="min-w-0 font-display text-[13px] leading-tight font-extrabold text-fg uppercase">{names[i].name}</span>
				<span className="shrink-0 bg-signal px-1.5 py-0.5 font-display text-xs font-extrabold text-signal-fg tabular-nums">{formatRupiah(it.price)}</span>
			</figcaption>
		</figure>
	);

	if (reduced) {
		return (
			<ul className="flex snap-x gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label={t('landing.ring.label')}>
				{ITEMS.map((it, i) => (
					<li key={it.photo} className="w-60 shrink-0 snap-start">
						{card(it, i)}
					</li>
				))}
			</ul>
		);
	}

	const rotation = -(idx * step) + drag * 0.28;
	return (
		<div>
			<div
				ref={stageRef}
				className="ring-stage relative h-[24rem] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing sm:h-[27rem]"
				role="group"
				aria-roledescription="carousel"
				aria-label={t('landing.ring.label')}
				tabIndex={0}
				onKeyDown={onKey}
				onPointerDown={onDown}
				onPointerMove={onMove}
				onPointerUp={onUp}
				onPointerCancel={onUp}
				onWheel={onWheel}
			>
				<div className="absolute top-1/2 left-1/2" style={{ width: cardW, height: cardW * 1.38, transform: 'translate(-50%,-50%)', transformStyle: 'preserve-3d' }}>
					<div className="ring-rot absolute inset-0" data-dragging={dragging} style={{ transform: `translateZ(${-radius}px) rotateY(${rotation}deg)` }}>
						{[...ITEMS, ...ITEMS].map((it, k) => (
							<div
								key={k}
								className="ring-face absolute inset-0"
								style={{ transform: `rotateY(${k * step}deg) translateZ(${radius}px)` }}
								aria-hidden={k % m !== active || k >= m}
							>
								{card(it, k % m)}
							</div>
						))}
					</div>
				</div>
			</div>
			<div className="mt-3 flex items-center justify-between gap-3">
				<p className="min-w-0 text-sm text-muted" aria-live="polite">
					<span className="font-display font-extrabold text-fg uppercase">{names[active].name}</span>
					<span className="tabular-nums">{`  ${active + 1}/${m}`}</span>
				</p>
				<div className="flex gap-2">
					<button type="button" onClick={() => go(-1)} aria-label={t('landing.ring.prev')} className="grid size-11 place-items-center rounded-md border-2 border-rule text-fg hover:bg-surface-2">
						<ChevronLeft className="size-5" aria-hidden="true" />
					</button>
					<button type="button" onClick={() => go(1)} aria-label={t('landing.ring.next')} className="grid size-11 place-items-center rounded-md bg-signal text-signal-fg hover:brightness-110">
						<ChevronRight className="size-5" aria-hidden="true" />
					</button>
				</div>
			</div>
		</div>
	);
}
