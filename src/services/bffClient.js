import axios from 'axios';

const cliente = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 20000,
});

export async function obtenerIndicadores() {
  const { data } = await cliente.get('/api/indicators');
  return data;
}