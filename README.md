# Laboratorio 
# Consumo de API's con ionic
# Buscador de Pokémon

Proyecto desarrollado para la asignatura de Desarrollo de aplicaciones moviles, donde se consume la PokéAPI para mostrar detalles de los Pokémon.

## Integrantes
- Emilio Erazo
- Jhosselin Naula

## Funcionalidades
- Búsqueda de Pokémon por nombre.
- Visualización de imagen frontal del Pokémon.
- Detalles de estadisticas: Peso y Altura.
- Etiquetas dinámicas según el tipo de Pokémon.

##  Tecnologías utilizadas
- **Angular 18**
- **Ionic Framework**
- **SCSS** 
- **PokeAPI** como fuente de datos.

## Capturas de Pantalla
![Pantalla Principal](screenshots/inicio.jpg)
![Búsqueda Exitosa](screenshots/resultado.jpg)

## Comandos de inicializacion
- git clone https://github.com/jzaldumbide/pokeapp.git
- cd pokeapp
- npm install --legacy-peer-deps
- npx ng serve --open

## Proceso de Desarrollo
1. **Configuración:** Se creó un proyecto base con Ionic y Angular.
2. **Interfaz:** Se diseñó el componente principal con un contenedor de degradado radial y una tarjeta con desenfoque de fondo.
3. **Lógica:** Se implementó un servicio para conectar con `https://pokeapi.co/api/v2/`.
4. **Depuración:** Se resolvieron conflictos de módulos (`AppModule`) y extensiones de estilos (`.scss`).

## Conclusiones
1. Se utilizó npx ng serve para garantizar la compatibilidad directa con las librerías de Angular instaladas en el proyecto y asegurar una previsualización web limpia, evitando conflictos de versiones con la interfaz global de Ionic.
2. En lugar de generar múltiples páginas y servicios (ionic generate page/service), se centralizó la lógica en el componente principal. Esto permitió eliminar conflictos de enrutamiento que inicialmente causaban que la pantalla se visualizara en negro.
3. La resolución de problemas mediante la limpieza de caché (.angular) y la corrección manual del AppModule demostró que entender la jerarquía de módulos de Angular es más efectivo que forzar instalaciones con comandos como npm install --forcé.
4. En lugar de crear un montón de carpetas y archivos que no necesitábamos (como páginas y servicios aparte), metimos todo en el "corazón" de la app. Eso nos ahorró el lío de las rutas de navegación.
5. Si al hacer un npm install sale un error rojo que dice ERESOLVE unable to resolve dependency tree,npm install --legacy-peer-deps suele ser la solución mágica para que el proyecto por fin descargue las carpetas.