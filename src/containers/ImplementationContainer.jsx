import { useData } from '../context/DataContext';

export default function ImplementationContainer() {
  const { datos, cargando } = useData();
  return (
    <div className="container mt-4">
      <p>{cargando ? 'Cargando...' : `Indicadores: ${datos.length}`}</p>
    </div>
  );
}