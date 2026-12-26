import { useState } from 'react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Switch from '../../lib/components/Switch.jsx';
import { theme, useTheme } from '../../lib/stores/theme.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

export default function Settings() {
	const { mode } = useTheme();
	const [profile, setProfile] = useState({ name: 'Wawan Hartono', business: 'Mie Ayam Bangjo', phone: '0812-5550-0147', address: 'Jl. Pandanaran No. 37, Semarang Tengah' });
	const [notif, setNotif] = useState({ low: true, short: true, daily: false });
	const [saving, setSaving] = useState(false);
	const field = (key) => ({ value: profile[key], onChange: (e) => setProfile((p) => ({ ...p, [key]: e.target.value })) });
	const toggle = (key) => ({ checked: notif[key], onCheckedChange: (v) => setNotif((n) => ({ ...n, [key]: v })) });

	async function save(e) {
		e.preventDefault();
		setSaving(true);
		await new Promise((r) => setTimeout(r, 500));
		setSaving(false);
		toast.success(t('toast.saved'));
	}

	return (
		<>
			<title>{`${t('nav.settings')} · ${t('brand.name')}`}</title>
			<PageHeader title={t('nav.settings')} />
			<div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
				<Card code="S1" title={t('settings.profile')} className="xl:col-span-2">
					<form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save}>
						<Input label={t('form.fullName')} {...field('name')} />
						<Input label={t('form.businessName')} {...field('business')} />
						<Input label={t('form.phone')} type="tel" {...field('phone')} />
						<Input label={t('form.address')} {...field('address')} />
						<div className="flex justify-end sm:col-span-2">
							<Button type="submit" loading={saving}>
								{t('action.saveChanges')}
							</Button>
						</div>
					</form>
				</Card>
				<div className="grid grid-cols-1 content-start gap-5">
					<Card code="S2" title={t('settings.appearance')}>
						<div className="grid grid-cols-1 gap-4">
							<Select
								label={t('settings.theme')}
								value={mode}
								onChange={(e) => theme.set(e.target.value)}
								options={[{ value: 'system', label: t('theme.system') }, { value: 'light', label: t('theme.light') }, { value: 'dark', label: t('theme.dark') }]}
							/>
							<Select label={t('settings.language')} value={i18n.locale} onChange={(e) => i18n.set(e.target.value)} options={[{ value: 'id', label: t('lang.id') }, { value: 'en', label: t('lang.en') }]} />
						</div>
					</Card>
					<Card code="S3" title={t('settings.notifications')}>
						<div className="grid grid-cols-1 gap-4">
							<Switch {...toggle('low')} label={t('settings.notifLow')} />
							<Switch {...toggle('short')} label={t('settings.notifShort')} />
							<Switch {...toggle('daily')} label={t('settings.notifDaily')} />
						</div>
					</Card>
				</div>
			</div>
		</>
	);
}
