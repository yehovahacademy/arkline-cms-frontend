import { useNavigate } from 'react-router-dom';
import PublicationForm from '@/components/publications/PublicationForm';
import publicationService from '@/services/publicationService';

export default function CreatePublication() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await publicationService.create(values);
    navigate('/publications');
  };

  return (
    <div>
      <h1>Create Publication</h1>
      <PublicationForm onSubmit={handleSubmit} submitText="Create" />
    </div>
  );
}
