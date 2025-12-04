import { useCropBuilder } from '../hooks/useCropBuilder';
import CropBuilderPage from '../components/CropBuilderPage';

export default function CropBuilderLogic({ cultivoId }) {
  const { parcels, createParcel, editParcel, removeParcel } = useCropBuilder(cultivoId);

  return (
    <CropBuilderPage
      parcels={parcels}
      onAddParcel={createParcel}
      onEditParcel={editParcel}
      onDeleteParcel={removeParcel}
    />
  );
}
