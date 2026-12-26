/**
 * Panel dengan kepala berkode. title = teks terjemahan pendek, code = kode kompartemen (mis. "G1").
 * @param {{ title?: string, code?: string, padded?: boolean, className?: string, actions?: import('react').ReactNode, children?: import('react').ReactNode, [key: string]: any }} props
 */
export default function Card({ title, code, padded = true, className = '', actions, children, ...rest }) {
	return (
		<section className={`cut min-w-0 border-2 border-rule bg-surface ${className}`} {...rest}>
			{(title || actions) && (
				<header className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b-2 border-rule bg-surface-2 py-1.5 pr-8 pl-3">
					<h2 className="flex min-w-0 items-center gap-2 font-display text-[13px] font-extrabold tracking-wide text-fg uppercase">
						{code && <span className="shrink-0 bg-signal px-1.5 py-0.5 text-[11px] text-signal-fg">{code}</span>}
						<span className="min-w-0 truncate">{title}</span>
					</h2>
					{actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
				</header>
			)}
			<div className={padded ? 'p-4' : ''}>{children}</div>
		</section>
	);
}
