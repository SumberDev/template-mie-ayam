/**
 * Tombol serbaguna. Dengan `href` dirender sebagai link (pakai link() untuk href internal).
 * <Button variant="primary" size="md" onClick={...}>{t('action.save')}</Button>
 * <Button href={link('/login')} variant="secondary">...</Button>
 */
import { LoaderCircle } from 'lucide-react';
import AppLink from './AppLink.jsx';

const variants = {
	primary: 'bg-signal text-signal-fg hover:brightness-110 active:brightness-95',
	accent: 'bg-accent text-accent-fg hover:brightness-105 active:brightness-95',
	secondary: 'bg-ink text-page hover:opacity-90',
	outline: 'border-2 border-rule bg-transparent text-fg hover:bg-surface-2',
	ghost: 'text-fg hover:bg-surface-2',
	danger: 'bg-bad text-page hover:brightness-110'
};
const sizes = {
	sm: 'h-9 gap-1.5 rounded-md px-3 text-xs',
	md: 'cut cut-sm h-11 gap-2 rounded-md px-4 text-[13px]',
	lg: 'cut h-12 gap-2 rounded-md px-6 text-sm',
	icon: 'size-11 rounded-md'
};

/**
 * @param {{ variant?: 'primary'|'secondary'|'ghost'|'accent'|'danger'|'outline', size?: 'sm'|'md'|'lg'|'icon', href?: string, type?: 'button'|'submit'|'reset', loading?: boolean, disabled?: boolean, block?: boolean, className?: string, children?: import('react').ReactNode, [key: string]: any }} props
 */
export default function Button({
	variant = 'primary',
	size = 'md',
	href,
	type = 'button',
	loading = false,
	disabled = false,
	block = false,
	className = '',
	children,
	...rest
}) {
	// Kelas `hidden` dari pemanggil (mis. "hidden sm:inline-flex") harus menang atas display bawaan.
	const display = /(^|\s)hidden(\s|$)/.test(className) ? '' : 'inline-flex';
	const classes = [
		display,
		'shrink-0 items-center justify-center font-display font-extrabold tracking-wide whitespace-nowrap uppercase transition select-none',
		'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
		variants[variant],
		sizes[size],
		block ? 'w-full' : '',
		className
	].join(' ');

	if (href) {
		return (
			<AppLink href={href} className={classes} aria-disabled={disabled || undefined} {...rest}>
				{children}
			</AppLink>
		);
	}
	return (
		<button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
			{loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
			{children}
		</button>
	);
}
