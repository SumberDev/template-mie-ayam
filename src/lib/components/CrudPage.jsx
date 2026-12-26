/**
 * Halaman manajemen generik: kepala + strip ringkasan + tabel (cari, filter, urut, paginasi) + modal tambah/ubah + konfirmasi hapus.
 * Dipakai oleh semua halaman manajemen supaya perilakunya seragam dan rapi di HP.
 */
import { useState } from 'react';
import { Plus, Pencil, Trash2, TriangleAlert } from 'lucide-react';
import PageHeader from './PageHeader.jsx';
import DataTable from './DataTable.jsx';
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import Input from './Input.jsx';
import Select from './Select.jsx';
import { toast } from '../stores/toast.js';
import { t } from '../i18n/index.js';

/**
 * @param {{
 *  title: string, addLabel: string, rows: any[], columns: any[], searchKeys: string[], fields: any[],
 *  cell: (row: any, col: any) => any, summary: (rows: any[]) => any, prepare: (values: any, old: any|null, rows: any[]) => any,
 *  blank: () => Record<string, any>, itemName: (row: any) => string, filter?: { key: string, label: string, options: {value: string, label: string}[] },
 *  pageSize?: number, searchPlaceholder?: string }} props
 */
export default function CrudPage({ title, addLabel, rows: initial, columns, searchKeys, fields, cell, summary, prepare, blank, itemName, filter, pageSize = 10, searchPlaceholder }) {
	const [rows, setRows] = useState(initial);
	const [filterValue, setFilterValue] = useState('all');
	const [form, setForm] = useState(/** @type {null | { old: any | null, values: any }} */ (null));
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const [del, setDel] = useState(/** @type {any} */ (null));

	const visible = filter && filterValue !== 'all' ? rows.filter((r) => r[filter.key] === filterValue) : rows;

	function openAdd() {
		setErrors({});
		setForm({ old: null, values: blank() });
	}
	function openEdit(row) {
		setErrors({});
		setForm({ old: row, values: Object.fromEntries(fields.map((f) => [f.key, String(row[f.key] ?? '')])) });
	}
	function submit(e) {
		e.preventDefault();
		if (!form) return;
		const next = {};
		for (const f of fields) {
			const v = String(form.values[f.key] ?? '').trim();
			if (f.required !== false && v === '') next[f.key] = t('validation.required');
			else if (f.type === 'number' && v !== '') {
				const n = Number(v);
				if (!Number.isFinite(n) || n < (f.min ?? 0)) next[f.key] = t('validation.positive');
			}
		}
		setErrors(next);
		if (Object.keys(next).length) return;
		const row = prepare(form.values, form.old, rows);
		if (form.old) {
			setRows((rs) => rs.map((r) => (r.id === form.old.id ? row : r)));
			toast.success(t('toast.updated'));
		} else {
			setRows((rs) => [row, ...rs]);
			toast.success(t('toast.created'));
		}
		setForm(null);
	}
	function confirmDelete() {
		setRows((rs) => rs.filter((r) => r.id !== del.id));
		setDel(null);
		toast.success(t('toast.deleted'));
	}

	return (
		<>
			<title>{`${title} · ${t('brand.name')}`}</title>
			<PageHeader
				title={title}
				actions={
					<Button data-testid="open-modal" onClick={openAdd}>
						<Plus className="size-4" aria-hidden="true" />
						{addLabel}
					</Button>
				}
			/>
			<div className="mb-5">{summary(rows)}</div>
			<DataTable
				rows={visible}
				columns={columns}
				searchKeys={searchKeys}
				pageSize={pageSize}
				searchPlaceholder={searchPlaceholder}
				cell={cell}
				toolbar={
					filter && (
						<Select aria-label={filter.label} value={filterValue} onChange={(e) => setFilterValue(e.target.value)} options={[{ value: 'all', label: filter.label }, ...filter.options]} className="min-w-44" />
					)
				}
				actions={(row) => (
					<span className="inline-flex gap-1">
						<button type="button" className="grid size-9 place-items-center rounded-md text-fg hover:bg-surface-2" aria-label={`${t('action.edit')}: ${itemName(row)}`} onClick={() => openEdit(row)}>
							<Pencil className="size-4" aria-hidden="true" />
						</button>
						<button type="button" className="grid size-9 place-items-center rounded-md text-bad hover:bg-surface-2" aria-label={`${t('action.delete')}: ${itemName(row)}`} onClick={() => setDel(row)}>
							<Trash2 className="size-4" aria-hidden="true" />
						</button>
					</span>
				)}
			/>

			<Modal
				open={!!form}
				onClose={() => setForm(null)}
				title={form?.old ? t('action.edit') : addLabel}
				footer={
					<>
						<Button variant="outline" onClick={() => setForm(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="crud-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				{form && (
					<form id="crud-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={submit} noValidate>
						{fields.map((f) =>
							f.type === 'select' ? (
								<Select key={f.key} label={f.label} value={form.values[f.key]} options={f.options} error={errors[f.key]} onChange={(e) => setForm((s) => ({ ...s, values: { ...s.values, [f.key]: e.target.value } }))} />
							) : (
								<Input
									key={f.key}
									label={f.label}
									type={f.type ?? 'text'}
									min={f.type === 'number' ? (f.min ?? 0) : undefined}
									step={f.step}
									inputMode={f.type === 'number' ? 'decimal' : undefined}
									value={form.values[f.key]}
									error={errors[f.key]}
									required={f.required !== false}
									onChange={(e) => setForm((s) => ({ ...s, values: { ...s.values, [f.key]: e.target.value } }))}
								/>
							)
						)}
					</form>
				)}
			</Modal>

			<Modal
				open={!!del}
				onClose={() => setDel(null)}
				size="sm"
				title={t('confirm.deleteTitle')}
				footer={
					<>
						<Button variant="outline" onClick={() => setDel(null)}>
							{t('action.cancel')}
						</Button>
						<Button variant="danger" onClick={confirmDelete}>
							{t('action.delete')}
						</Button>
					</>
				}
			>
				<p className="flex gap-3 text-sm">
					<TriangleAlert className="mt-0.5 size-5 shrink-0 text-bad" aria-hidden="true" />
					<span>{del ? t('confirm.deleteText', { item: itemName(del) }) : ''}</span>
				</p>
			</Modal>
		</>
	);
}
