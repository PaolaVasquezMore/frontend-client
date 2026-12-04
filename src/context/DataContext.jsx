import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { obtenerIndicadores } from '../services/bffClient';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [degradado, setDegradado] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [actualizadoEn, setActualizadoEn] = useState(null);

  const refrescar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const respuesta = await obtenerIndicadores();
      setDatos(respuesta.datos);
      setDegradado(respuesta.degradado);
      setMensaje(respuesta.mensaje ?? '');
      setActualizadoEn(respuesta.actualizadoEn);
    } catch (e) {
      setError('No se pudo conectar con el BFF.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    refrescar();
  }, [refrescar]);

  return (
    <DataContext.Provider
      value={{ datos, cargando, error, degradado, mensaje, actualizadoEn, refrescar }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}