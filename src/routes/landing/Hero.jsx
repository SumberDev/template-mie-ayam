import Button from '../../lib/components/Button.jsx';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import BowlFallback from './BowlFallback.jsx';
import { t, tm } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/bowl.js');

/** Sampul: masthead raksasa, mangkuk 3D terpotong tepi, tiga cover lines bersel, pita hazard di dasar. */
export default function Hero({ onOrder }) {
	const covers = tm('landing.hero.covers');
	const tape = tm('landing.hero.tape');
	const tapeLine = tape.join('   ///   ');
	return (
		<section className="relative isolate overflow-hidden border-b-2 border-rule" aria-labelledby="hero-title">
			<div className="mx-auto flex max-w-[1400px] flex-col px-4 pt-6 lg:min-h-[max(40rem,calc(100svh-4rem-2.75rem))] lg:px-10 lg:pt-8">
				<div className="relative z-10">
					<h1 id="hero-title" className="m-0 flex flex-col items-start leading-none">
						<span className="cut cut-sm inline-block bg-signal px-3 py-1.5 font-display text-sm font-extrabold tracking-[0.28em] text-signal-fg uppercase sm:text-lg" style={{ '--cut-line': 'var(--page)' }}>
							{t('landing.hero.kind')}
						</span>
						<span className="mt-1 -ml-1 block font-display text-[clamp(3.25rem,19vw,6rem)] leading-[0.82] font-black tracking-[-0.045em] text-fg uppercase sm:text-[clamp(6rem,15vw,13.5rem)]">
							{t('landing.hero.name')}
						</span>
					</h1>
					<div className="mt-1 h-3 w-full max-w-[min(100%,56rem)] hazard" aria-hidden="true"></div>
				</div>

				<p className="relative z-10 mt-5 max-w-xl bg-page/80 text-lg leading-snug font-medium text-fg sm:text-xl lg:max-w-[34rem]">{t('landing.hero.lead')}</p>
				<div className="relative z-10 mt-5 flex flex-wrap gap-3">
					<Button size="lg" onClick={onOrder}>
						{t('landing.hero.order')}
					</Button>
					<Button size="lg" variant="outline" href="#menu">
						{t('landing.hero.menu')}
					</Button>
				</div>

				<ThreeCanvas
					load={loadScene}
					label={t('landing.hero.visual')}
					className="-mx-4 mt-2 h-[21rem] sm:h-[26rem] lg:absolute lg:inset-0 lg:mx-0 lg:mt-0 lg:h-auto"
					fallback={<BowlFallback />}
				/>

				<ol className="relative z-10 mt-auto grid grid-cols-1 gap-0 py-6 lg:w-[62%] lg:grid-cols-3 lg:pt-10 lg:pb-8">
					{covers.map((c, i) => (
						<li key={c.k} className="cut border-2 border-rule bg-surface p-3.5 lg:-ml-[2px] lg:first:ml-0 [&:not(:first-child)]:-mt-[2px] lg:[&:not(:first-child)]:mt-0">
							<p className="font-display text-[11px] font-extrabold tracking-[0.2em] text-primary uppercase">{`C${i + 1}`}</p>
							<p className="mt-1 font-display text-[15px] leading-tight font-extrabold text-fg uppercase">{c.title}</p>
							<p className="mt-1 text-[13px] leading-snug text-muted">{c.text}</p>
						</li>
					))}
				</ol>
			</div>
			<div className="relative z-10 overflow-hidden border-t-2 border-rule bg-plate py-2.5 text-plate-fg" aria-hidden="true">
				<div className="sd-ticker flex w-max gap-0 font-display text-xs font-extrabold tracking-[0.25em] whitespace-pre uppercase">
					<span>{`${tapeLine}   ///   `}</span>
					<span>{`${tapeLine}   ///   `}</span>
					<span>{`${tapeLine}   ///   `}</span>
					<span>{`${tapeLine}   ///   `}</span>
				</div>
			</div>
		</section>
	);
}
