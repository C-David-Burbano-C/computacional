# Proyecto Final - Momento 3

## 1. Portada

**Proyecto:** Analisis de rendimiento y arquitectura computacional del videojuego educativo 3D GameMemoriaVirtual  
**Asignatura:** Arquitectura Computacional  
**Estudiante:** [Completar nombre]  
**Docente:** [Completar docente]  
**Institucion:** Universidad Cooperativa de Colombia  
**Fecha:** [Completar fecha]  

## 2. Introduccion

Este informe presenta el analisis tecnico del videojuego educativo 3D GameMemoriaVirtual, desarrollado con React, Three.js y Vite. El objetivo del laboratorio es relacionar el comportamiento observable del aplicativo con conceptos de arquitectura computacional como rendimiento, memoria, paralelismo, jerarquia de memoria, carga del sistema y monitoreo.

El estudio se realiza mediante mediciones internas del navegador, pruebas de carga con Apache JMeter y monitoreo externo con Prometheus, Node Exporter y Grafana. No se registran datos inventados; los valores de las tablas deben completarse con las mediciones reales tomadas durante la ejecucion del laboratorio.

## 3. Objetivos

**Objetivo general:** Analizar el rendimiento del videojuego GameMemoriaVirtual desde la perspectiva de arquitectura computacional, memoria, paralelismo y monitoreo del sistema.

**Objetivos especificos:**

- Ejecutar correctamente el proyecto React + Three.js + Vite en Windows.
- Medir FPS, Heap Memory y RAM JS durante diferentes escenarios de uso.
- Comparar el modo Normal con el modo Paralelo basado en Web Workers.
- Ejecutar pruebas de carga con JMeter para 20, 40 y 60 usuarios.
- Implementar monitoreo con Prometheus, Node Exporter y Grafana.
- Relacionar los resultados con conceptos de RISC, CISC, memoria, CPU y concurrencia.

## 4. Arquitectura del Sistema y Herramientas

El repositorio tiene la siguiente estructura principal:

| Ruta | Funcion |
|---|---|
| `package.json` | Define dependencias y scripts de ejecucion. |
| `index.html` | Punto de entrada HTML usado por Vite. |
| `src/main.jsx` | Punto de entrada de React. |
| `src/App.jsx` | Crea el canvas principal del videojuego. |
| `src/Experience/Experience.js` | Clase central que inicializa escena, camara, renderer, fisica, mundo, VR, menu y monitoreo. |
| `src/Experience/World` | Contiene objetos del mundo 3D como robot, piso, ambiente, premios y bloques. |
| `src/Experience/Utils` | Utilidades de rendimiento, fisica, controles, raycaster y seguimiento de partida. |
| `src/workers/rotacionWorker.js` | Web Worker usado para simular procesamiento paralelo. |
| `public/models`, `public/textures`, `public/sounds` | Recursos graficos y de audio del juego. |
| `docker-compose.yml` | Laboratorio de Prometheus, Grafana y Node Exporter. |
| `prometheus.yml` | Configuracion de scraping para Prometheus. |
| `jmeter/` | Planes de prueba JMeter para 20, 40 y 60 usuarios. |

Herramientas usadas:

| Herramienta | Uso en el laboratorio |
|---|---|
| React | Integracion del canvas y aplicacion web. |
| Three.js | Renderizado 3D del videojuego. |
| Vite | Servidor de desarrollo y build del proyecto. |
| Cannon-es | Simulacion fisica de cuerpos. |
| Stats.js | Medicion visual de FPS. |
| lil-gui | Panel de control para rendimiento, bloques y modo de ejecucion. |
| Apache JMeter | Pruebas de carga HTTP al servidor Vite. |
| Prometheus | Recoleccion de metricas. |
| Node Exporter | Exposicion de metricas de CPU, memoria, red y carga. |
| Grafana | Visualizacion de metricas y dashboards. |
| Docker Compose | Orquestacion del laboratorio de monitoreo. |

## 5. Metodologia

### Instalacion y ejecucion en Windows PowerShell

Ubicarse en el proyecto:

```powershell
cd "C:\UCC\UCC 5\ArqComputacional"
```

Instalar dependencias:

```powershell
npm.cmd install
```

Ejecutar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

Abrir el aplicativo:

```powershell
Start-Process "http://localhost:5173"
```

Si PowerShell bloquea `npm` por politicas de ejecucion, usar `npm.cmd`, como se muestra en los comandos anteriores. No es necesario cambiar la politica del sistema.

Verificaciones realizadas en este proyecto:

| Verificacion | Resultado |
|---|---|
| `npm.cmd install` | Dependencias instaladas correctamente. |
| `npm.cmd run lint` | Correcto despues de ajustar ESLint y errores menores. |
| `npm.cmd run build` | Correcto. Queda una advertencia de bundle grande por recursos 3D. |
| `http://localhost:5173` | Responde HTTP 200 con Vite en ejecucion. |

### Correcciones realizadas

| Archivo | Cambio |
|---|---|
| `eslint.config.js` | Se ignoran `public`, `dist` y `node_modules` para no analizar archivos generados. |
| `src/Experience/Renderer.js` | Se cambio `outputEncoding` por `outputColorSpace`, API actual de Three.js. |
| `src/loaders/ToyCarLoader.js` | Se cambio `texture.encoding` por `texture.colorSpace`. |
| `src/Experience/Utils/MonitorRendimiento.js` | Se mejoro el calculo de FPS y Heap JS con datos mas estables. |
| `src/Experience/Utils/Raycaster.js` | Se limpiaron imports no usados y se agrego selector de cantidad de bloques: 500, 1000, 1500 y 2000. |
| `src/Experience/Utils/PhysicsShapeFactory.js` | Se elimino parametro no usado y se dejo codigo mas limpio. |
| `src/integrations/VRIntegration.js` | Se importo `Howler`, requerido para reanudar audio en VR. |
| `src/controls/MobileControls.js` | Se limpiaron parametros no usados. |
| `src/workers/rotacionWorker.js` | Se evito variable no usada manteniendo la simulacion de carga del worker. |

## 6. Resultados de Medicion

### Como medir FPS, Heap Memory y RAM JS dentro del juego

1. Abrir `http://localhost:5173`.
2. Esperar a que cargue la escena 3D.
3. Observar el panel `Rendimiento`:
   - `FPS`: cuadros por segundo.
   - `Heap JS (MB)`: memoria usada por objetos JavaScript.
   - `Modo ejecucion`: Normal o Paralelo.
   - `Tiempo bloques (ms)`: tiempo que tarda la carga de bloques.
4. Observar el panel `Bloques`:
   - `Cantidad`: 500, 1000, 1500 o 2000.
   - `Agregar bloques`: crea bloques en la escena.
   - `Eliminar todos`: libera bloques.
   - `RAM JS (MB)`: memoria JavaScript asociada al navegador.

En Chrome tambien se puede abrir DevTools con `F12`, entrar a la pestana **Performance** o **Memory**, y observar `JS Heap`, FPS y eventos de Garbage Collection.

### Procedimiento de medicion

**Estado inicial:** cargar el juego, esperar entre 30 y 60 segundos, no agregar bloques y registrar FPS, Heap JS, RAM JS, CPU y RAM del sistema.

**Agregar bloques:** seleccionar la cantidad en el panel `Bloques`, presionar `Agregar bloques`, esperar a que termine la carga y registrar los datos.

**Eliminar bloques y observar Garbage Collection:** presionar `Eliminar todos`, esperar 10 a 30 segundos y observar si baja Heap JS. En DevTools se puede tomar una captura de Memory antes y despues.

**Cancelar partida:** iniciar una partida, presionar el boton de cancelar, confirmar la cancelacion y registrar si el reinicio libera recursos.

**Modo Normal vs Paralelo:** cambiar `Modo ejecucion` entre `Normal` y `Paralelo`, repetir las pruebas con 500, 1000, 1500 y 2000 bloques, y comparar FPS, Heap JS, tiempo de carga y estabilidad.

### Tablas para copiar en Word

**Tabla 1. Estado inicial**

| Escenario | FPS promedio | Heap JS (MB) | RAM JS (MB) | CPU sistema (%) | RAM sistema usada (MB) | Observaciones |
|---|---:|---:|---:|---:|---:|---|
| Estado inicial | [Completar con medicion real] | [Completar con medicion real] | [Completar con medicion real] | [Completar con medicion real] | [Completar con medicion real] | [Completar] |

**Tabla 2. Agregar 1000 bloques**

| Escenario | FPS antes | FPS despues | Heap JS antes (MB) | Heap JS despues (MB) | Tiempo carga (ms) | Observaciones |
|---|---:|---:|---:|---:|---:|---|
| Agregar 1000 bloques | [Completar] | [Completar] | [Completar] | [Completar] | [Completar] | [Completar] |

**Tabla 3. Eliminar bloques**

| Escenario | Heap JS antes (MB) | Heap JS despues (MB) | RAM JS antes (MB) | RAM JS despues (MB) | Se observo GC | Observaciones |
|---|---:|---:|---:|---:|---|---|
| Eliminar bloques | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |

**Tabla 4. Cancelar partida**

| Escenario | FPS antes | FPS despues | Heap JS antes (MB) | Heap JS despues (MB) | CPU antes (%) | CPU despues (%) | Observaciones |
|---|---:|---:|---:|---:|---:|---:|---|
| Cancelar partida | [Completar] | [Completar] | [Completar] | [Completar] | [Completar] | [Completar] | [Completar] |

**Tabla 5. Modo Normal**

| Modo | Bloques | FPS promedio | Heap JS (MB) | RAM JS (MB) | Tiempo carga (ms) | Micro-lags observados | Observaciones |
|---|---:|---:|---:|---:|---:|---|---|
| Normal | 500 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Normal | 1000 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Normal | 1500 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Normal | 2000 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |

**Tabla 6. Modo Paralelo**

| Modo | Bloques | FPS promedio | Heap JS (MB) | RAM JS (MB) | Tiempo carga (ms) | Micro-lags observados | Observaciones |
|---|---:|---:|---:|---:|---:|---|---|
| Paralelo | 500 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Paralelo | 1000 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Paralelo | 1500 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |
| Paralelo | 2000 | [Completar] | [Completar] | [Completar] | [Completar] | Si / No | [Completar] |

## 7. Analisis de Resultados

### Comparativa entre RISC y CISC

La arquitectura RISC se basa en instrucciones simples, generalmente de longitud fija, que buscan ejecutarse rapidamente y facilitar el paralelismo interno del procesador. La arquitectura CISC utiliza instrucciones mas complejas, que pueden realizar mas trabajo por instruccion, pero requieren decodificacion mas elaborada. En el laboratorio, esta comparacion se usa como referencia teorica para entender que el rendimiento final del videojuego no depende solo del codigo JavaScript, sino tambien de la forma en que el procesador ejecuta instrucciones, administra cache y distribuye carga.

En computadores personales modernos, especialmente con procesadores x86, predomina una arquitectura CISC con mecanismos internos avanzados que traducen instrucciones complejas a microoperaciones. En moviles es comun encontrar procesadores ARM, asociados historicamente con RISC, donde se prioriza eficiencia energetica. Por eso, un mismo juego 3D puede comportarse diferente en PC y movil.

### Diferencias entre PCs y moviles

En PC suele existir mayor capacidad de CPU, GPU dedicada o integrada mas potente, mas RAM, mejor disipacion termica y mayor margen energetico. En moviles, el rendimiento puede estar limitado por temperatura, bateria, memoria disponible y GPU integrada. Esto afecta directamente a FPS, carga de texturas, fisica y cantidad de objetos 3D.

En este laboratorio, agregar 1000, 1500 o 2000 bloques puede evidenciar estas diferencias: el PC puede mantener mas FPS, mientras que un movil puede reducir frecuencia, generar micro-lags o cerrar procesos por presion de memoria.

### Impacto de FPS, Heap Memory y RAM JS

Los FPS indican la fluidez visual. Un valor cercano a 60 FPS representa una experiencia estable; si baja de forma sostenida, el usuario percibe lentitud. El Heap Memory muestra la memoria usada por objetos JavaScript, como arreglos, instancias, controles, referencias y datos del juego. La RAM JS permite observar como crece la memoria asociada al navegador al crear bloques, modelos, materiales y geometria.

Cuando aumentan los bloques, tambien aumenta la carga sobre CPU, GPU, memoria y recolector de basura. Si el Heap JS sube demasiado o no baja despues de eliminar bloques, puede existir retencion de referencias o falta de liberacion de recursos.

### Garbage Collection

Garbage Collection es el proceso automatico mediante el cual el motor JavaScript libera memoria que ya no tiene referencias activas. En el laboratorio se observa al eliminar bloques y esperar algunos segundos. Si la memoria baja, significa que parte de los objetos fueron liberados. Si no baja, puede deberse a referencias aun activas, texturas o geometria no liberadas, o a que el navegador decide posponer la recoleccion.

### Tipos de memoria

Los registros son la memoria mas rapida y pequena dentro de la CPU. La cache almacena datos usados frecuentemente para evitar acceder constantemente a RAM. La RAM guarda instrucciones y datos en ejecucion. El almacenamiento secundario conserva archivos del proyecto, modelos, texturas y dependencias, pero es mucho mas lento que la RAM.

### Piramide de memoria aplicada al laboratorio

La piramide de memoria se evidencia cuando el juego carga archivos desde almacenamiento, los pasa a RAM, el navegador crea objetos en Heap JS, la CPU procesa logica y fisica, y la GPU procesa vertices, texturas y renderizado. Mientras mas bloques se agregan, mayor es el movimiento de datos entre niveles de memoria, lo que puede reducir FPS y aumentar latencia.

### Modo Normal vs Modo Paralelo

El modo Normal ejecuta la mayor parte del trabajo en el hilo principal del navegador. Esto puede generar bloqueos si la carga aumenta. El modo Paralelo usa Web Workers para mover parte del procesamiento a un hilo separado. Esto puede mejorar la respuesta del hilo principal, aunque no elimina el costo de renderizar, sincronizar datos ni mantener objetos en memoria.

### Uso de Web Workers

Los Web Workers permiten ejecutar JavaScript en segundo plano, separado del hilo principal que maneja la interfaz y el render. En este proyecto, `src/workers/rotacionWorker.js` recibe datos de objetos y calcula resultados de rotacion. Su aporte principal es demostrar computacion paralela en el navegador y reducir la carga directa sobre el hilo principal cuando se activa el modo Paralelo.

### Relacion entre JMeter y consumo de CPU/RAM

JMeter genera multiples solicitudes HTTP hacia `http://localhost:5173`. Aunque el juego se ejecuta en el navegador, el servidor Vite debe responder a los usuarios simulados. Al aumentar de 20 a 40 y 60 usuarios, puede aumentar el uso de CPU, memoria y red. Si el throughput baja o la latencia sube, puede indicar saturacion del servidor local, limitaciones de red o carga excesiva del equipo.

### Relacion entre Grafana y metricas internas del juego

Las metricas internas del juego explican lo que ocurre dentro del navegador: FPS, Heap JS y RAM JS. Grafana muestra metricas externas del sistema: CPU, RAM, red y carga. Al unir ambos puntos de vista se puede determinar si una caida de FPS coincide con aumento de CPU, memoria o trafico de red.

## 8. Computacion Paralela con Web Workers

El proyecto incluye un worker en `src/workers/rotacionWorker.js`. Este worker recibe un arreglo de objetos, ejecuta una carga matematica simulada y devuelve rotaciones calculadas. En arquitectura computacional, esto representa una separacion de responsabilidades: el hilo principal mantiene la escena y la interfaz, mientras otro hilo procesa datos.

La ventaja es que el navegador puede mantener mejor la interaccion cuando hay carga de calculo. La limitacion es que los Web Workers no tienen acceso directo al DOM ni a objetos Three.js; por eso se deben enviar datos serializables y luego aplicar los resultados en el hilo principal.

## 9. Monitoreo con Prometheus y Grafana

### Levantar Docker Compose

Abrir Docker Desktop y esperar a que el motor este iniciado. Luego ejecutar:

```powershell
cd "C:\UCC\UCC 5\ArqComputacional"
docker compose up -d
```

Verificar contenedores:

```powershell
docker compose ps
```

Rutas:

| Servicio | URL |
|---|---|
| Prometheus | `http://localhost:9090` |
| Node Exporter | `http://localhost:9100/metrics` |
| Grafana | `http://localhost:3000` |

Credenciales de Grafana:

| Usuario | Contrasena |
|---|---|
| `admin` | `admin` |

Nota tecnica: en Docker Desktop para Windows, Node Exporter ejecutado en contenedor Linux mide principalmente el entorno Linux usado por Docker. Para medir el host Windows directamente se puede complementar con Windows Exporter, pero para este laboratorio se deja Node Exporter porque fue el requisito solicitado.

### Agregar Prometheus como Data Source en Grafana

1. Entrar a `http://localhost:3000`.
2. Iniciar sesion con `admin` / `admin`.
3. Ir a **Connections** o **Data sources**.
4. Seleccionar **Prometheus**.
5. En URL escribir:

```text
http://prometheus:9090
```

6. Guardar con **Save & test**.

### Dashboards recomendados

Crear un dashboard con paneles:

| Panel | Consulta PromQL |
|---|---|
| CPU usada | `100 - (avg(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)` |
| RAM usada | `(node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes) / 1024 / 1024` |
| Memoria disponible | `node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes * 100` |
| Red recibida | `rate(node_network_receive_bytes_total[5m]) / 1024` |
| Carga del sistema | `node_load1` |

## 10. Pruebas de Carga con JMeter

### Instalacion de JMeter en Windows

1. Instalar Java JDK.
2. Descargar Apache JMeter desde el sitio oficial de Apache.
3. Descomprimir el archivo `.zip`, por ejemplo en `C:\apache-jmeter`.
4. Abrir PowerShell:

```powershell
cd "C:\apache-jmeter\bin"
.\jmeter.bat
```

### Crear un Thread Group manualmente

1. Abrir JMeter.
2. Clic derecho en **Test Plan**.
3. Seleccionar **Add > Threads (Users) > Thread Group**.
4. Configurar:

| Prueba | Number of Threads | Ramp-up Period | Loop Count |
|---|---:|---:|---:|
| 20 usuarios | 20 | 10 | 10 |
| 40 usuarios | 40 | 20 | 10 |
| 60 usuarios | 60 | 30 | 10 |

5. Agregar un HTTP Request:
   - Server Name: `localhost`
   - Port Number: `5173`
   - Protocol: `http`
   - Path: `/`
   - Method: `GET`

Tambien se dejaron planes listos en:

| Archivo | Usuarios |
|---|---:|
| `jmeter/gamememoriavirtual-20.jmx` | 20 |
| `jmeter/gamememoriavirtual-40.jmx` | 40 |
| `jmeter/gamememoriavirtual-60.jmx` | 60 |

### Capturas requeridas

| Captura | Que debe mostrar |
|---|---|
| Thread Group | Numero de usuarios, ramp-up y loops. |
| Summary Report | Samples, Average, Min, Max, Error %, Throughput. |
| Aggregate Report | Percentiles, promedio, mediana, throughput y errores. |
| Grafico de latencia vs tiempo | Variacion de latencia durante la prueba. |

### Interpretacion

La tasa de error muestra el porcentaje de solicitudes fallidas. Lo ideal es 0 %. El tiempo de respuesta indica cuanto tarda el servidor en responder cada solicitud. El throughput muestra cuantas solicitudes por segundo puede atender el servidor. La latencia mide el tiempo hasta recibir la primera respuesta; si aumenta, puede indicar saturacion o espera por recursos.

## 11. Propuestas de Mejora

**1. Optimizar Three.js con instancing, LOD y frustum culling.**  
Actualmente, cada bloque puede implicar una malla, geometria y material. Con `InstancedMesh` se podrian dibujar muchos bloques iguales en una sola llamada de render, reduciendo carga de CPU y GPU. El LOD permitiria usar modelos menos detallados cuando estan lejos de la camara. El frustum culling evita procesar objetos que no son visibles.

**2. Mejor gestion de memoria y liberacion de objetos.**  
Se debe asegurar que al eliminar bloques tambien se liberen geometria, materiales, texturas y cuerpos fisicos. Ademas, conviene limpiar listeners, intervalos y referencias a arreglos para facilitar el Garbage Collection. Esto reduce crecimiento del Heap JS y evita fugas de memoria.

**3. Mejoras para soportar mayor concurrencia.**  
Para pruebas con muchos usuarios, conviene servir el build de produccion en lugar del servidor de desarrollo Vite. Tambien se podria usar cache HTTP, compresion, CDN para assets pesados y separacion de recursos estaticos. Esto mejora throughput y reduce latencia.

**4. Alertas en Grafana para alto consumo de CPU/RAM.**  
Se pueden crear alertas cuando la CPU supere 80 % durante varios minutos o cuando la memoria disponible sea menor a 20 %. Estas alertas permiten detectar degradacion antes de que el usuario experimente caidas fuertes de FPS o bloqueos.

## 12. Conclusiones

La arquitectura computacional se relaciona directamente con los resultados del laboratorio porque el rendimiento del juego depende de CPU, GPU, memoria, cache, procesos del navegador y capacidad de paralelismo. Al aumentar la cantidad de bloques, se incrementa la carga de renderizado, fisica y memoria, lo que puede reducir FPS y generar micro-lags.

Las limitaciones de hardware se evidencian cuando el equipo no mantiene FPS estables, cuando el Heap JS crece demasiado o cuando la CPU/RAM del sistema aumenta durante JMeter y la ejecucion del juego. Estas limitaciones muestran que el software 3D no depende solo del codigo, sino tambien de la capacidad real del computador.

Grafana y Prometheus ayudan porque permiten observar el sistema desde fuera del navegador. Mientras el juego muestra FPS y memoria interna, Grafana muestra CPU, RAM, red y carga. La combinacion de ambos enfoques permite un analisis mas completo.

El laboratorio evidencia aprendizajes del curso como jerarquia de memoria, paralelismo, diferencias entre arquitecturas, rendimiento de CPU, consumo de RAM, concurrencia y monitoreo. Tambien muestra la importancia de medir antes de proponer optimizaciones.

## 13. Evidencias

Agregar en esta seccion las capturas:

| Evidencia | Descripcion |
|---|---|
| Captura del juego en estado inicial | [Pegar captura] |
| Captura agregando bloques | [Pegar captura] |
| Captura eliminando bloques | [Pegar captura] |
| Captura modo Normal | [Pegar captura] |
| Captura modo Paralelo | [Pegar captura] |
| Captura JMeter Thread Group | [Pegar captura] |
| Captura JMeter Summary Report | [Pegar captura] |
| Captura JMeter Aggregate Report | [Pegar captura] |
| Captura Grafana CPU/RAM | [Pegar captura] |
| Captura Prometheus Targets | [Pegar captura] |

## 14. Glosario

| Termino | Definicion |
|---|---|
| Heap Memory | Area de memoria donde JavaScript almacena objetos creados dinamicamente durante la ejecucion. |
| FPS | Frames por segundo; mide la cantidad de imagenes renderizadas cada segundo. |
| RAM JS | Memoria usada por el entorno JavaScript del navegador para ejecutar la aplicacion. |
| Throughput | Cantidad de solicitudes procesadas por unidad de tiempo. |
| Latencia | Tiempo de espera hasta recibir respuesta inicial de una solicitud. |
| Micro-lags | Pequenas pausas o saltos perceptibles durante la ejecucion. |
| Tasa de errores | Porcentaje de solicitudes o procesos que fallan durante una prueba. |
| Prometheus | Sistema de monitoreo que recolecta metricas de servicios mediante scraping. |
| Node Exporter | Exportador que expone metricas de CPU, memoria, red y sistema operativo para Prometheus. |
| Grafana | Plataforma para visualizar metricas mediante dashboards. |
| Web Worker | Hilo de ejecucion en segundo plano para JavaScript en el navegador. |
| Garbage Collection | Proceso automatico que libera memoria no referenciada. |
| RISC | Arquitectura con instrucciones simples y orientada a ejecucion eficiente. |
| CISC | Arquitectura con instrucciones complejas y mayor trabajo por instruccion. |
| Scraping | Proceso mediante el cual Prometheus consulta endpoints para recolectar metricas. |
| Three.js | Libreria JavaScript para crear graficos y escenas 3D en el navegador. |
| Series temporales | Datos medidos a lo largo del tiempo, como CPU por segundo o memoria por minuto. |

## Fuentes Oficiales de Consulta

- Apache JMeter: https://jmeter.apache.org/
- Docker Desktop: https://docs.docker.com/desktop/
- Prometheus: https://prometheus.io/docs/
- Grafana: https://grafana.com/docs/
- Node Exporter: https://github.com/prometheus/node_exporter
