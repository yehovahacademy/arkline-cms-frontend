import { useEffect, useState } from 'react';
import FormField from '@/components/forms/FormField';
import RichTextEditor from '@/components/forms/RichTextEditor';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import categoryService from '@/services/categoryService';
import { PUBLICATION_STATUS } from '@/utils/constants';
import { slugify, validatePublication } from '@/utils/validators';

const empty = { title: '', slug: '', excerpt: '', content: '', category: '', status: PUBLICATION_STATUS.DRAFT };

export default function PublicationForm({ initialValues, onSubmit, submitText = 'Save' }) {
  const [values, setValues] = useState({ ...empty, ...initialValues });
  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    categoryService.getAll().then((res) => setCategories(res.data ?? res)).catch(() => setCategories([]));
  }, []);

  const set = (field) => (e) => {
    const value = e?.target ? e.target.value : e;
    setValues((v) => ({
      ...v,
      [field]: value,
      ...(field === 'title' && !initialValues?.slug ? { slug: slugify(value) } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validatePublication(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <FormField label="Title" htmlFor="title" error={errors.title}>
        <Input id="title" value={values.title} onChange={set('title')} />
      </FormField>
      <FormField label="Slug" htmlFor="slug">
        <Input id="slug" value={values.slug} onChange={set('slug')} />
      </FormField>
      <FormField label="Excerpt" htmlFor="excerpt">
        <textarea id="excerpt" rows={2} value={values.excerpt} onChange={set('excerpt')} />
      </FormField>
      <FormField label="Category" htmlFor="category" error={errors.category}>
        <select id="category" value={values.category} onChange={set('category')}>
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Status" htmlFor="status">
        <select id="status" value={values.status} onChange={set('status')}>
          {Object.values(PUBLICATION_STATUS).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Content" error={errors.content}>
        <RichTextEditor value={values.content} onChange={set('content')} />
      </FormField>
      {submitError && <p className="field-error">{submitError}</p>}
      <Button type="submit" loading={submitting}>{submitText}</Button>
    </form>
  );
}
