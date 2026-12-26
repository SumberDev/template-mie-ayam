import { t } from '../../lib/i18n/index.js';

/** Peta ilustrasi persimpangan lampu merah (bangjo) tempat kedai berdiri. */
export default function MapSvg() {
	return (
		<svg viewBox="0 0 520 380" className="block h-auto w-full" role="img" aria-label={t('landing.loc.mapLabel')}>
			<rect width="520" height="380" fill="var(--surface-2)" />
			<g fill="var(--surface)" stroke="var(--line)" strokeWidth="2">
				<rect x="14" y="14" width="190" height="130" />
				<rect x="14" y="214" width="190" height="150" />
				<rect x="266" y="14" width="150" height="130" />
				<rect x="266" y="214" width="150" height="150" />
				<rect x="470" y="14" width="40" height="350" />
			</g>
			<g fill="var(--line)" opacity="0.7">
				<rect x="30" y="30" width="48" height="34" />
				<rect x="90" y="30" width="60" height="34" />
				<rect x="30" y="236" width="70" height="40" />
				<rect x="116" y="236" width="60" height="40" />
				<rect x="284" y="30" width="56" height="40" />
				<rect x="284" y="236" width="62" height="44" />
				<rect x="360" y="236" width="40" height="44" />
			</g>
			<rect x="0" y="158" width="520" height="42" fill="var(--plate)" />
			<rect x="218" y="0" width="34" height="380" fill="var(--plate)" />
			<path d="M0 179H520" stroke="var(--accent)" strokeWidth="3" strokeDasharray="16 12" />
			<path d="M235 0V380" stroke="var(--accent)" strokeWidth="3" strokeDasharray="16 12" />
			<rect x="218" y="158" width="34" height="42" fill="var(--plate)" />
			<g stroke="var(--plate-fg)" strokeWidth="5" opacity="0.9">
				<path d="M222 150h26M222 206h26" />
			</g>
			<rect x="30" y="165" width="168" height="28" fill="var(--plate)" />
			<text x="42" y="184" fill="var(--plate-fg)" fontFamily="Montserrat Variable, sans-serif" fontWeight="800" fontSize="13" letterSpacing="2">
				{t('landing.loc.street1')}
			</text>
			<text x="0" y="0" transform="translate(231 360) rotate(-90)" fill="var(--plate-fg)" fontFamily="Montserrat Variable, sans-serif" fontWeight="800" fontSize="13" letterSpacing="2">
				{t('landing.loc.street2')}
			</text>
			<g transform="translate(262 112)">
				<rect x="-9" y="-30" width="18" height="46" rx="3" fill="var(--plate)" />
				<circle cx="0" cy="-20" r="5" fill="oklch(0.62 0.22 27)" />
				<circle cx="0" cy="-7" r="5" fill="var(--accent)" />
				<circle cx="0" cy="6" r="5" fill="oklch(0.7 0.18 145)" />
				<rect x="-2" y="16" width="4" height="22" fill="var(--plate)" />
			</g>
			<g transform="translate(176 118)">
				<path d="M0 0l-16-30a22 22 0 1 1 32 0z" fill="var(--signal)" stroke="var(--plate)" strokeWidth="3" />
				<path d="M-9-31h18a9 9 0 0 1-18 0z" fill="var(--plate)" />
			</g>
			<text x="34" y="132" fill="var(--fg)" fontFamily="Montserrat Variable, sans-serif" fontWeight="800" fontSize="12" letterSpacing="1">
				{t('landing.loc.pin')}
			</text>
			<text x="278" y="126" fill="var(--fg)" fontFamily="Montserrat Variable, sans-serif" fontWeight="700" fontSize="11" letterSpacing="1">
				{t('landing.loc.light')}
			</text>
			<g transform="translate(470 330)" fill="none" stroke="var(--fg)" strokeWidth="2">
				<circle r="16" />
				<path d="M0 -12l5 14h-10z" fill="var(--fg)" />
			</g>
		</svg>
	);
}
