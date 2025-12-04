import { useCrops } from '../hooks/useCrops';
import { useToast } from '../context/ToastContext';
import CultivosPage from '../components/CultivosPage';

export default function CultivosLogic() {
  const { cultivos, createCultivo, editCultivo, removeCultivo, error } = useCrops();
  const { showToast } = useToast();

  const handleCreate = (data) => {
    if (createCultivo(data)) showToast('Cultivo creado', 'success');
    else showToast(error || 'Error al crear', 'error');
  };

  const handleEdit = (id, updates) => {
    if (editCultivo(id, updates)) showToast('Cultivo actualizado', 'success');
    else showToast(error || 'Error al actualizar', 'error');
  };

  const handleDelete = (id) => {
    if (removeCultivo(id)) showToast('Cultivo eliminado', 'success');
    else showToast(error || 'Error al eliminar', 'error');
  };

  return (
    <CultivosPage
      cultivos={cultivos}
      onCreate={handleCreate}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}
