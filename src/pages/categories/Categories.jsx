import { useEffect, useState } from 'react';
import categoryService from '@/services/categoryService';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FormField from '@/components/forms/FormField';
import Loader from '@/components/common/Loader';
import { slugify } from '@/utils/validators';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // {} for new, category for edit
  const [name, setName] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    categoryService
      .getAll()
      .then((res) => setCategories(res.data ?? res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openModal = (category = {}) => {
    setEditing(category);
    setName(category.name ?? '');
  };

  const save = async () => {
    if (!name.trim()) return;
    const payload = { name, slug: slugify(name) };
    if (editing.id) await categoryService.update(editing.id, payload);
    else await categoryService.create(payload);
    setEditing(null);
    load();
  };

  const remove = async () => {
    await categoryService.remove(toDelete.id);
    setToDelete(null);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ margin: 0 }}>Categories</h1>
        <Button onClick={() => openModal()}>+ New Category</Button>
      </div>
      {error && <p className="field-error">{error}</p>}
      {loading ? (
        <Loader />
      ) : (
        <table className="table">
          <thead><tr><th>Name</th><th>Slug</th><th style={{ width: 160 }}>Actions</th></tr></thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td className="muted">{c.slug}</td>
                <td style={{ display: 'flex', gap: '.4rem' }}>
                  <Button variant="secondary" size="sm" onClick={() => openModal(c)}>Edit</Button>
                  <Button variant="danger" size="sm" onClick={() => setToDelete(c)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal
        isOpen={Boolean(editing)}
        title={editing?.id ? 'Edit Category' : 'New Category'}
        onClose={() => setEditing(null)}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></>}
      >
        <FormField label="Name" htmlFor="cat-name">
          <Input id="cat-name" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
        </FormField>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(toDelete)}
        title="Delete category"
        message={`Delete "${toDelete?.name}"?`}
        confirmText="Delete"
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
