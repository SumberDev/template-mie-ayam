/** Foto studio mangkuk (hasil render adegan 3D yang sama): tampil saat 3D belum siap atau perangkat tanpa GPU. */
import dLight from '../../assets/hero-d-light.webp';
import dDark from '../../assets/hero-d-dark.webp';
import mLight from '../../assets/hero-m-light.webp';
import mDark from '../../assets/hero-m-dark.webp';

const BASE = 'absolute inset-0 size-full object-contain object-bottom lg:object-cover lg:object-right';

export default function BowlFallback() {
	return (
		<>
			<picture className="dark:hidden">
				<source media="(min-width: 1024px)" srcSet={dLight} width="1440" height="830" />
				<img src={mLight} width="390" height="336" alt="" className={BASE} decoding="async" />
			</picture>
			<picture className="hidden dark:block">
				<source media="(min-width: 1024px)" srcSet={dDark} width="1440" height="830" />
				<img src={mDark} width="390" height="336" alt="" className={BASE} decoding="async" />
			</picture>
		</>
	);
}
