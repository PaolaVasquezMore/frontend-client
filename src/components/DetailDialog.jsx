import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

export default function DetailDialog({ indicador, onCerrar }) {
  return (
    <Dialog open={Boolean(indicador)} onClose={onCerrar} fullWidth maxWidth="xs">
      {indicador && (
        <>
          <DialogTitle>{indicador.nombre}</DialogTitle>
          <DialogContent>
            <Typography>Código: {indicador.codigo}</Typography>
            <Typography>Categoría: {indicador.categoria}</Typography>
            <Typography>Unidad: {indicador.unidad}</Typography>
            <Typography>Valor: {indicador.formato_valor}</Typography>
            <Typography>Fecha: {indicador.fecha}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={onCerrar}>Cerrar</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}