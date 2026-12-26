import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Textarea from '../../lib/components/Textarea.jsx';
import Button from '../../lib/components/Button.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

const PRICES = [18000, 24000, 22000, 22000, 32000, 22000];
const SLOTS = ['06.30', '07.30', '09.00', '10.30', '11.30', '12.00', '12.30', '13.00', '13.30'];
const EMPTY = { name: '', phone: '', menu: '0', qty: '1', slot: '12.00', note: '' };

/** Form pesan semangkuk (demo): validasi sisi klien, ringkasan tiket, toast. Tidak ada data yang dikirim. */
export default function OrderModal({ open, onClose }) {
	const menus = tm('landing.order.menus');
	const [f, setF] = useState(EMPTY);
	const [errors, setErrors] = useState({});
	const [done, setDone] = useState(null);
	const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

	const total = PRICES[Number(f.menu)] * (Number(f.qty) || 0);

	function close() {
		onClose();
		setTimeout(() => {
			setDone(null);
			setErrors({});
		}, 200);
	}

	function submit(e) {
		e.preventDefault();
		const next = {};
		if (f.name.trim().length < 2) next.name = t('validation.required');
		if (!/^08\d{8,11}$/.test(f.phone.replace(/[\s-]/g, ''))) next.phone = t('validation.phone');
		const q = Number(f.qty);
		if (!Number.isInteger(q) || q < 1 || q > 30) next.qty = t('landing.order.qtyError');
		setErrors(next);
		if (Object.keys(next).length) return;
		setDone({ name: f.name.trim(), menu: menus[Number(f.menu)], qty: q, slot: f.slot, total });
		toast.success(t('landing.order.toast'));
		setF(EMPTY);
	}

	return (
		<Modal
			open={open}
			onClose={close}
			title={done ? t('landing.order.doneTitle') : t('landing.order.title')}
			description={done ? undefined : t('landing.order.demo')}
			footer={
				done ? (
					<Button onClick={close}>{t('action.close')}</Button>
				) : (
					<>
						<Button variant="outline" onClick={close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="order-form">
							{t('landing.order.submit')}
						</Button>
					</>
				)
			}
		>
			{done ? (
				<div className="flex gap-3">
					<CircleCheck className="mt-0.5 size-6 shrink-0 text-ok" aria-hidden="true" />
					<dl className="grid min-w-0 grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
						<dt className="text-muted">{t('landing.order.fName')}</dt>
						<dd className="font-semibold">{done.name}</dd>
						<dt className="text-muted">{t('landing.order.fMenu')}</dt>
						<dd className="font-semibold">{`${done.qty} x ${done.menu}`}</dd>
						<dt className="text-muted">{t('landing.order.fSlot')}</dt>
						<dd className="font-semibold tabular-nums">{done.slot}</dd>
						<dt className="text-muted">{t('landing.order.total')}</dt>
						<dd className="font-display font-extrabold tabular-nums">{formatRupiah(done.total)}</dd>
						<dd className="col-span-2 mt-2 text-muted">{t('landing.order.doneText')}</dd>
					</dl>
				</div>
			) : (
				<form id="order-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={submit} noValidate>
					<Input className="sm:col-span-1" label={t('landing.order.fName')} value={f.name} onChange={set('name')} error={errors.name} autoComplete="name" required />
					<Input className="sm:col-span-1" label={t('landing.order.fPhone')} type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" placeholder="0812 5550 0147" required />
					<Select className="sm:col-span-2" label={t('landing.order.fMenu')} value={f.menu} onChange={set('menu')} options={menus.map((m, i) => ({ value: String(i), label: `${m} (${formatRupiah(PRICES[i])})` }))} />
					<Input label={t('landing.order.fQty')} type="number" min="1" max="30" value={f.qty} onChange={set('qty')} error={errors.qty} required />
					<Select label={t('landing.order.fSlot')} value={f.slot} onChange={set('slot')} options={SLOTS.map((s) => ({ value: s, label: s }))} />
					<Textarea className="sm:col-span-2" label={t('landing.order.fNote')} rows={2} value={f.note} onChange={set('note')} placeholder={t('landing.order.notePh')} />
					<p className="text-sm font-semibold tabular-nums sm:col-span-2">
						{t('landing.order.total')}
						{': '}
						<span className="font-display font-extrabold">{formatRupiah(total)}</span>
					</p>
				</form>
			)}
		</Modal>
	);
}
