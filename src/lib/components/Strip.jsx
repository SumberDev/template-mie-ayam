/** Strip ringkasan di atas tabel: 2 sampai 4 panel mini bergaris. `title` pendek, isi berupa grafik/indikator. */
export function Strip({ children, cols = 3 }) {
	const c = cols === 4 ? 'lg:grid-cols-4' : cols === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';
	return <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${c}`}>{children}</div>;
}

/** Panel mini. */
export function Mini({ title, value, tone, children, className = '' }) {
	return (
		<section className={`cut cut-sm min-w-0 border-2 border-rule bg-surface p-3.5 ${className}`} style={{ '--cut': '10px' }}>
			<h2 className="font-display text-[11px] font-extrabold tracking-[0.14em] text-muted uppercase">{title}</h2>
			{value != null && <p className={`mt-1 font-display text-2xl leading-none font-black tabular-nums ${tone ?? 'text-fg'}`}>{value}</p>}
			<div className="mt-2.5">{children}</div>
		</section>
	);
}
