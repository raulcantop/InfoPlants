// Funciones de ayuda para calcular el riego (las usan varios componentes)

// Devuelve cuántos días han pasado desde una fecha hasta hoy
export function diasDesde(fecha) {
  const milisegundos = new Date() - new Date(fecha)
  return Math.floor(milisegundos / (1000 * 60 * 60 * 24))
}

// Una planta necesita agua si han pasado los días de su frecuencia
export function necesitaAgua(planta) {
  return diasDesde(planta.ultimoRiego) >= planta.frecuencia
}
