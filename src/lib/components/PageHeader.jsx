/**
 * Kepala halaman dashboard: breadcrumb kecil + judul besar kapital + aksi.
 * @param {{ title: string, crumb?: string, actions?: import('react').ReactNode }} props
 */
export default function PageHeader({ title, actions }) {
	return (
		<div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
			<h1 className="min-w-0 font-display text-3xl leading-none font-black tracking-tight text-fg uppercase sm:text-4xl">{title}</h1>
			{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}
