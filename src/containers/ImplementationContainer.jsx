import { useState } from 'react';
import { Button, Alert, Snackbar, CircularProgress, Skeleton, Typography } from '@mui/material';
import { useData } from '../context/DataContext';
import DataTable from '../components/DataTable';
import DataCard from '../components/DataCard';
import DetailDialog from '../components/DetailDialog';

export default function ImplementationContainer() {
  const { datos, cargando, error, degradado, mensaje, actualizadoEn, refrescar } = useData();
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <Typography variant="h5">Indicadores económicos</Typography>
          {actualizadoEn && (
            <Typography variant="caption" color="text.secondary">
              Actualizado: {new Date(actualizadoEn).toLocaleString('es-CL')}
            </Typography>
          )}
        </div>
        <Button
          variant="contained"
          onClick={refrescar}
          disabled={cargando}
          startIcon={cargando ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {cargando ? 'Cargando...' : 'Recargar'}
        </Button>
      </div>

      {degradado && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {mensaje || 'Datos no disponibles por ahora.'}
        </Alert>
      )}

      {cargando && datos.length === 0 ? (
        <div className="row">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div className="col-12 col-md-4 mb-3" key={n}>
              <Skeleton variant="rounded" height={140} />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="row mb-4">
            {datos.map((ind) => (
              <div className="col-12 col-sm-6 col-lg-3 mb-3" key={ind.codigo}>
                <DataCard indicador={ind} onVerDetalle={setSeleccionado} />
              </div>
            ))}
          </div>
          {datos.length > 0 && (
            <DataTable datos={datos} onSeleccionar={setSeleccionado} />
          )}
        </>
      )}

      <DetailDialog indicador={seleccionado} onCerrar={() => setSeleccionado(null)} />

      <Snackbar open={Boolean(error)} message={error} />
    </div>
  );
}