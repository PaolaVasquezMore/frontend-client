import { Card, CardContent, Avatar, Chip, Typography } from '@mui/material';

export default function HomeContainer() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12 col-md-7 mb-3">
          <Typography variant="h4" gutterBottom>
            Taller Frontend + BFF
          </Typography>
          <Typography paragraph>
            Esta aplicación muestra indicadores económicos de Chile (UF, dólar, euro,
            UTM, entre otros) obtenidos de la API pública mindicador.cl.
          </Typography>
          <Typography paragraph>
            El frontend (React + MUI) nunca consulta la API externa directamente: pide los
            datos a un BFF desarrollado en NestJS, que los transforma con un mapper y
            responde con datos de respaldo si la API externa falla.
          </Typography>
        </div>
        <div className="col-12 col-md-5 mb-3">
          <Card>
            <CardContent>
              <Avatar sx={{ mb: 2 }}>P</Avatar>
              <Typography variant="h6">[Paola Vasquez Moreno]</Typography>
              <Typography color="text.secondary">[paola.vasquez@usm.cl]</Typography>
              <Chip label="Rol USM: [202073119-5]" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}