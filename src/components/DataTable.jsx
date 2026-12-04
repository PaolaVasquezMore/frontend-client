import {
  TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper, Chip,
} from '@mui/material';

export default function DataTable({ datos, onSeleccionar }) {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Indicador</TableCell>
            <TableCell>Categoría</TableCell>
            <TableCell align="right">Valor</TableCell>
            <TableCell>Fecha</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {datos.map((ind) => (
            <TableRow
              key={ind.codigo}
              hover
              sx={{ cursor: 'pointer' }}
              onClick={() => onSeleccionar(ind)}
            >
              <TableCell>{ind.nombre}</TableCell>
              <TableCell>
                <Chip label={ind.categoria} size="small" />
              </TableCell>
              <TableCell align="right">{ind.formato_valor}</TableCell>
              <TableCell>{ind.fecha}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}