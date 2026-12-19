import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PublicationForm from '@/components/publications/PublicationForm';
import Loader from '@/components/common/Loader';
import publicationService from '@/services/publicationService';

export default function EditPublication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [publication, setPublication] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    publicationService.getById(id).then(setPublication).catch((err) => setError(err.message));
  }, [id]);

  const handleSubmit = async (values) => {
    await publicationService.update(id, values);
    navigate(`/publications/${id}`);
  };

  if (error) return <p className="field-error">{error}</p>;
  if (!publication) return <Loader />;

  return (
    <div>
      <h1>Edit Publication</h1>
      <PublicationForm
        initialValues={{ ...publication, category: publication.category?.id ?? publication.category }}
        onSubmit={handleSubmit}
        submitText="Update"
      />
    </div>
  );
}
