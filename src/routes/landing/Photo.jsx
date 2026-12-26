/** Foto stok dari static/photos. Selalu pakai srcset 800/1280, width/height asli, alt dari i18n. */
import { asset } from '../../lib/utils/paths.js';

export const PHOTOS = {
	'01': { w: 1280, h: 720 },
	'03': { w: 1280, h: 853 },
	'05': { w: 1280, h: 720 },
	'07': { w: 1280, h: 855 },
	'11': { w: 1024, h: 1280 }
};

/** @param {{ id: keyof typeof PHOTOS, alt: string, sizes: string, className?: string, priority?: boolean, style?: import('react').CSSProperties }} props */
export default function Photo({ id, alt, sizes, className = '', priority = false, style }) {
	const p = PHOTOS[id];
	const small = Math.round((800 * p.h) / p.w);
	return (
		<img
			src={asset(`/photos/foto-${id}.webp`)}
			srcSet={`${asset(`/photos/foto-${id}-800.webp`)} 800w, ${asset(`/photos/foto-${id}.webp`)} ${p.w}w`}
			sizes={sizes}
			width={p.w}
			height={p.h}
			alt={alt}
			loading={priority ? undefined : 'lazy'}
			decoding="async"
			fetchPriority={priority ? 'high' : undefined}
			className={`photo block h-full w-full object-cover ${className}`}
			style={style}
			data-small={small}
		/>
	);
}
