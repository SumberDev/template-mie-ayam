import AppLink from '../../lib/components/AppLink.jsx';
import Card from '../../lib/components/Card.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

/** Denah ilustrasi kedai dan parkir gerobak: tiap ruang adalah pintasan ke halaman kerja. */
export default function Denah({ zones }) {
	const rooms = [
		{ k: 0, x: 12, y: 12, w: 200, h: 150 },
		{ k: 1, x: 212, y: 12, w: 176, h: 88 },
		{ k: 2, x: 212, y: 100, w: 176, h: 62 },
		{ k: 3, x: 388, y: 12, w: 240, h: 150 },
		{ k: 4, x: 12, y: 162, w: 376, h: 56 }
	];
	return (
		<Card code="G0" title={t('dash.map.title')}>
			<svg viewBox="0 0 640 250" className="mx-auto h-auto max-h-72 w-full max-w-4xl" role="group" aria-label={t('dash.map.label')}>
				<rect x="0" y="0" width="640" height="250" fill="var(--surface-2)" />
				<path d="M0 230h640" stroke="var(--rule)" strokeWidth="2" strokeDasharray="14 10" />
				<text x="628" y="246" textAnchor="end" fontSize="11" fontWeight="800" fill="var(--muted)" letterSpacing="2" style={{ textTransform: 'uppercase' }}>
					{t('dash.map.street')}
				</text>
				{rooms.map((r) => {
					const z = zones[r.k];
					const small = r.h <= 62;
					const hov = 'group-hover:fill-[var(--signal-fg)] group-focus-visible:fill-[var(--signal-fg)]';
					return (
						<AppLink key={z.href} href={link(z.href)} className="group outline-none">
							<g>
								<rect x={r.x} y={r.y} width={r.w} height={r.h} fill="var(--surface)" stroke="var(--rule)" strokeWidth="3" className="group-hover:fill-[var(--signal)] group-focus-visible:fill-[var(--signal)]" />
								<text x={r.x + 12} y={small ? r.y + r.h / 2 + 5 : r.y + 24} fontSize="12" fontWeight="800" fill="var(--primary)" letterSpacing="2" className={hov}>{`Z${r.k + 1}`}</text>
								<text x={small ? r.x + 44 : r.x + 12} y={small ? r.y + r.h / 2 + 5 : r.y + 48} fontSize="14" fontWeight="900" fill="var(--fg)" style={{ textTransform: 'uppercase' }} className={hov}>
									{z.name}
								</text>
								{(!small || r.w > 300) && (
									<text x={small ? r.x + r.w - 12 : r.x + 12} y={small ? r.y + r.h / 2 + 5 : r.y + 70} textAnchor={small ? 'end' : 'start'} fontSize="12" fontWeight="600" fill="var(--muted)" className={hov}>
										{z.note}
									</text>
								)}
							</g>
						</AppLink>
					);
				})}
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<g key={i}>
						<rect x={398 + (i % 3) * 74} y={92 + Math.floor(i / 3) * 34} width="60" height="26" fill="none" stroke="var(--rule)" strokeWidth="2" strokeDasharray="5 4" pointerEvents="none" />
						<text x={428 + (i % 3) * 74} y={110 + Math.floor(i / 3) * 34} textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--muted)" pointerEvents="none">{`G${i + 1}`}</text>
					</g>
				))}
				<rect x="212" y="156" width="56" height="12" fill="var(--signal)" />
				<text x="240" y="204" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--muted)" letterSpacing="1.5" style={{ textTransform: 'uppercase' }} pointerEvents="none">
					{t('dash.map.door')}
				</text>
			</svg>
		</Card>
	);
}
