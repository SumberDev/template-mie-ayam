/** Landing = website Mie Ayam Bangjo untuk pelanggan. Urutan isi mengikuti rubrik majalah (sampul, K1 sampai K6). */
import { useState } from 'react';
import Nav from './landing/Nav.jsx';
import Hero from './landing/Hero.jsx';
import OrderModal from './landing/OrderModal.jsx';
import { MenuAndalan, Cincin, Dapur, Ulasan, Tarif, Tanya, Kolofon, Footer } from './landing/Sections.jsx';
import { t } from '../lib/i18n/index.js';

export default function Landing() {
	const [order, setOrder] = useState(false);
	const openOrder = () => setOrder(true);
	return (
		<>
			<title>{t('landing.title')}</title>
			<a href="#main" className="sr-only z-[60] bg-signal px-4 py-2 font-bold text-signal-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
				{t('a11y.skipToContent')}
			</a>
			<Nav onOrder={openOrder} />
			<main id="main">
				<Hero onOrder={openOrder} />
				<MenuAndalan />
				<Cincin />
				<Dapur />
				<Ulasan />
				<Tarif />
				<Tanya />
				<Kolofon onOrder={openOrder} />
			</main>
			<Footer />
			<OrderModal open={order} onClose={() => setOrder(false)} />
		</>
	);
}
