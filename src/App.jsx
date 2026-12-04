import { useData } from './context/DataContext';

export default function App() {
  const { datos, cargando, error } = useData();
  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;
  return <p>Indicadores recibidos: {datos.length}</p>;
}