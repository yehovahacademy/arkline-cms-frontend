import { useEffect, useState } from 'react';
import MediaUploader from '@/components/media/MediaUploader';
import MediaGallery from '@/components/media/MediaGallery';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Loader from '@/components/common/Loader';
import mediaService from '@/services/mediaService';

export default function MediaLibrary() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    mediaService
      .getAll()
      .then((res) => setItems(res.data ?? res))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const remove = async () => {
    await mediaService.remove(toDelete.id);
    setItems((list) => list.filter((m) => m.id !== toDelete.id));
    setToDelete(null);
  };

  return (
    <div>
      <h1>Media Library</h1>
      <MediaUploader onUploaded={(m) => setItems((list) => [m, ...list])} />
      {loading ? <Loader /> : <MediaGallery items={items} onDelete={setToDelete} />}
      <ConfirmDialog
        isOpen={Boolean(toDelete)}
        title="Delete file"
        message={`Delete "${toDelete?.name}"?`}
        confirmText="Delete"
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
