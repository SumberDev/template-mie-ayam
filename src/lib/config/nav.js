/**
 * Menu rail dashboard. `label` = KUNCI i18n. `href` tanpa base path.
 */
import { LayoutDashboard, Wheat, ReceiptText, Package, Store, Wallet, Settings } from 'lucide-react';

export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', icon: LayoutDashboard },
	{ href: '/dashboard/produksi-mie', label: 'nav.produksi', icon: Wheat },
	{ href: '/dashboard/penjualan', label: 'nav.penjualan', icon: ReceiptText },
	{ href: '/dashboard/bahan', label: 'nav.bahan', icon: Package },
	{ href: '/dashboard/gerobak', label: 'nav.gerobak', icon: Store },
	{ href: '/dashboard/laba', label: 'nav.laba', icon: Wallet },
	{ href: '/dashboard/settings', label: 'nav.settings', icon: Settings }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
