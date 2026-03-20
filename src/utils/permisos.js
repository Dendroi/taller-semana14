export const validarPermiso = (estado) => {
  if (estado === 'granted') return true;
  if (estado === 'denied') return false;
  return null;
};