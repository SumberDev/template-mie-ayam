/** <Textarea label={t('form.notes')} value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} /> */
import { useId } from 'react';

/** @param {{ label?: string, value?: string, id?: string, hint?: string, error?: string, rows?: number, className?: string, [key: string]: any }} props */
export default function Textarea({ label, id: idProp, hint, error, rows = 4, className = '', ...rest }) {
	const uid = useId();
	const id = idProp ?? uid;
	return (
		<div className={`flex flex-col gap-1.5 ${className}`}>
			{label && (
				<label htmlFor={id} className="font-display text-xs font-bold tracking-wide text-fg uppercase">
					{label}
				</label>
			)}
			<textarea
				id={id}
				rows={rows}
				aria-invalid={error ? 'true' : undefined}
				className={`w-full min-w-0 resize-y rounded-md border-2 bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted/70 transition outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 ${
					error ? 'border-bad' : 'border-rule/60'
				}`}
				{...rest}
			></textarea>
			{error ? <p className="text-xs text-bad">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}
		</div>
	);
}
