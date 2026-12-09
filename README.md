# 🌿 InfoPlants - Cuidado de plantas (Vue)

Web hecha con **Vue 3 + Vite** para el trabajo por parejas de Desarrollo Web en Entorno Cliente.

## Pareja

- Raúl Canto Peno
- Antonio Jesús Cejudo Valero

## Tema

Una web para llevar el cuidado y el riego de las plantas de casa.

## Qué hace

- Añadir plantas indicando nombre, tipo y cada cuántos días hay que regarlas (el nombre es obligatorio).
- Marcar una planta como regada (se guarda la fecha de hoy).
- Avisar de qué plantas necesitan agua y mostrar cuántas son.
- Eliminar plantas.
- Guardar las plantas en `localStorage` para que no se pierdan al recargar.

## Componentes

| Componente | Qué hace |
| --- | --- |
| `Header.vue` | Cabecera de la web |
| `PlantForm.vue` | Formulario para registrar plantas |
| `PlantList.vue` | Recorre el array de plantas con `v-for` |
| `PlantCard.vue` | Información de cada planta y botones de regar / eliminar |
| `WateringStats.vue` | Estadísticas de riego |

## Cómo arrancarla

```bash
npm install
npm run dev
```

Y abrir la dirección que sale en la terminal (normalmente http://localhost:5173).

## Captura de pantalla

_(Añadir aquí la captura: guardarla como `captura.png` en la raíz y poner `![Captura](captura.png)`)_
