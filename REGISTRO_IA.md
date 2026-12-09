# Registro de uso de IA - InfoPlants (Vue)

## 1. Herramienta utilizada
- **Claude:** usada como apoyo constante para aprender Vue por nuestra cuenta (no lo hemos dado en clase) y para ir resolviendo dudas sobre cada parte del proyecto, además de añadir comentarios claros con los que estudiar el código.

---

## 2. Para qué la hemos usado
En general, fuimos consultando a Claude para entender y construir **cada función y apartado que necesitábamos crear** en la web:
- **Estructura y componentes:** aprender a dividir la aplicación en componentes `.vue` propios (`Header`, `PlantForm`, `PlantList`, `PlantCard`, `WateringStats`) y comunicarlos de padre a hijo con `defineProps` y de hijo a padre con `defineEmits`.
- **Estado reactivo:** entender `ref` y `computed` para guardar la lista de plantas y calcular los días sin regar y si una planta necesita agua.
- **Formulario con `v-model`:** crear un formulario para registrar plantas (nombre, tipo y cada cuántos días se riegan) que no deja guardar si el nombre está vacío o la frecuencia es menor de 1.
- **Listas y contenido condicional:** pintar las plantas con `v-for` y `:key`, y usar `v-if` / `v-else` para avisar de las plantas que necesitan agua o mostrar un mensaje cuando no hay ninguna.
- **Estadísticas de riego:** contar cuántas plantas hay, cuántas necesitan agua y cuántas están bien regadas.
- **Persistencia en `localStorage`:** guardar las plantas con `watch` para que no se pierdan al recargar, con un aviso si falla.
- **Comentarios y guía de estudio:** pedir explicaciones sencillas dentro de cada archivo para comprender el código y prepararnos la defensa en clase.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo
- **Cálculo del riego repetido:** la fórmula para saber si una planta necesita agua estaba copiada en `PlantCard` y la necesitábamos también en `WateringStats`. La pasamos a un archivo aparte (`riego.js`) con las funciones `diasDesde()` y `necesitaAgua()`, y la importamos en los dos componentes.
- **Guardar al regar:** al marcar una planta como regada solo cambia una propiedad dentro del array, y el `watch` normal no lo detecta. Tuvimos que añadir `{ deep: true }` para que también se guarde en `localStorage`.
- **Frecuencia como número:** el campo de días llegaba como texto, así que usamos `v-model.number` y `Number()` para que los cálculos funcionen bien.
- **Arranque en el ordenador del centro:** Vite 8 no arrancaba en los ordenadores del instituto porque el Control de aplicaciones de Windows bloquea uno de sus archivos. No tocamos nada del sistema y lo probamos en otro equipo.
