/**
 * Daftar rute aplikasi (React Router, mode deklaratif).
 *
 * PENTING:
 * - Tulis setiap rute dengan path ABSOLUT literal, mis. path="/dashboard/stok". vite.config.js membaca
 *   atribut path="/..." di file ini untuk membuat build/<rute>/index.html (dipakai QA & server statis).
 * - Landing dimuat langsung (eager) supaya cepat tampil; halaman lain lazy (chunk terpisah) supaya JS awal kecil.
 * - <App> berlangganan bahasa aktif: ganti bahasa = seluruh pohon dirender ulang, jadi t() di mana pun ikut berganti.
 */
import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import Landing from './routes/Landing.jsx';
import AuthLayout from './routes/auth/AuthLayout.jsx';
import AppShell from './lib/layout/AppShell.jsx';
import Toaster from './lib/components/Toaster.jsx';
import { i18n, t, useI18n } from './lib/i18n/index.js';

const Login = lazy(() => import('./routes/auth/Login.jsx'));
const Register = lazy(() => import('./routes/auth/Register.jsx'));
const ForgotPassword = lazy(() => import('./routes/auth/ForgotPassword.jsx'));
const Dashboard = lazy(() => import('./routes/dashboard/Dashboard.jsx'));
const ProduksiMie = lazy(() => import('./routes/dashboard/ProduksiMie.jsx'));
const Penjualan = lazy(() => import('./routes/dashboard/Penjualan.jsx'));
const Bahan = lazy(() => import('./routes/dashboard/Bahan.jsx'));
const Gerobak = lazy(() => import('./routes/dashboard/Gerobak.jsx'));
const Laba = lazy(() => import('./routes/dashboard/Laba.jsx'));
const Settings = lazy(() => import('./routes/dashboard/Settings.jsx'));
const NotFound = lazy(() => import('./routes/NotFound.jsx'));

export default function App() {
	useI18n();

	// Render pertama selesai: buka tirai data-i18n-pending (lihat static/theme-init.js & app.css).
	useEffect(() => {
		i18n.ready();
	}, []);

	return (
		<>
			<meta name="description" content={t('meta.description')} />
			<Suspense fallback={null}>
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route element={<AuthLayout />}>
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/forgot-password" element={<ForgotPassword />} />
					</Route>
					<Route path="/dashboard" element={<AppShell />}>
						<Route index element={<Dashboard />} />
						<Route path="/dashboard/produksi-mie" element={<ProduksiMie />} />
						<Route path="/dashboard/penjualan" element={<Penjualan />} />
						<Route path="/dashboard/bahan" element={<Bahan />} />
						<Route path="/dashboard/gerobak" element={<Gerobak />} />
						<Route path="/dashboard/laba" element={<Laba />} />
						<Route path="/dashboard/settings" element={<Settings />} />
					</Route>
					<Route path="*" element={<NotFound />} />
				</Routes>
			</Suspense>
			<Toaster />
		</>
	);
}
