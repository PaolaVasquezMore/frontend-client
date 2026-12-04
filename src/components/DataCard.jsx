import { Card, CardHeader, CardContent, CardActions, Chip, Button, Typography } from '@mui/material';

export default function DataCard({ indicador, onVerDetalle }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader title={indicador.nombre} subheader={indicador.fecha} />
      <CardContent>
        <Typography variant="h5">{indicador.formato_valor}</Typography>
        <Chip label={indicador.categoria} size="small" sx={{ mt: 1 }} />
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onVerDetalle(indicador)}>
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}