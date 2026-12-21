<!-- nav:start -->

[English](../../case-studies.md) · [Português](../pt-BR/case-studies.md) · **Español** · [日本語](../ja/case-studies.md) · [简体中文](../zh-CN/case-studies.md)

<!-- nav:end -->

# Ejemplos de pull request: 18 casos de estudio reales

Todos estos ejemplos de pull request fueron aceptados, y cada uno enlaza al original para que leas el diff y la conversación completa. Cubren arreglos, funciones, documentación, tests, tipos y rendimiento.

Cada afirmación sale del propio pull request. Cuando no hubo discusión en la revisión, el texto lo dice. El tipo indica el efecto del cambio: el que está marcado como perf usó el prefijo fix en su título.

## Todos los casos

| Caso | Tipo | Proyecto | Tamaño |
| --- | --- | --- | --- |
| [Ordenar breakpoints con decimales en Tailwind CSS](#tailwind-decimals) | `fix` | tailwindcss | +76 / -1 |
| [Opciones de inicio asíncronas para clientes de lenguaje](#lsp-async-options) | `feat` | vscode-languageserver-node | +564 / -15 |
| [Siete enlaces rotos en papers-we-love](#papers-links) | `docs` | papers-we-love | +7 / -7 |
| [Enteros grandes alterados de camino a la base de datos](#pandas-int64) | `fix` | aws-sdk-pandas | +24 / -1 |
| [Una opción nueva para una regla de lint de Vue](#vue-script-setup) | `feat` | eslint-plugin-vue | +136 / -4 |
| [Archivos escritos dos veces en disco en Rsbuild](#rsbuild-double-write) | `perf` | rsbuild | +24 / -1 |
| [Quitar un listener añadido con once() en Puppeteer](#puppeteer-off-once) | `fix` | puppeteer | +166 / -9 |
| [Depurar solo el proceso correcto en VS Code](#debugger-smart-attach) | `feat` | vscode-js-debug | +58 / -5 |
| [Un script de tests que escondía sus propios fallos](#meteor-exit) | `test` | meteor-base | +1 / -1 |
| [Una declaración de tipo que faltaba en NVIDIA stdexec](#stdexec-deduction) | `types` | stdexec | +10 / -0 |
| [Ganchos de mensajes para una biblioteca JSON RPC](#lsp-message-hooks) | `feat` | vscode-languageserver-node | +675 / -12 |
| [Una frase que faltaba en el curso de Rust de Google](#rust-course-path) | `docs` | comprehensive-rust | +4 / -1 |
| [Formatear números grandes en Mozilla Rhino](#rhino-bigint-locale) | `fix` | rhino | +144 / -6 |
| [Listar tests con un patrón en Google Mobly](#mobly-regex) | `feat` | mobly | +47 / -2 |
| [Tests que rompían el build en Valve](#fossilize-tests) | `test` | Fossilize | +10 / -8 |
| [Un tipo incorrecto en la documentación de la API de Discord](#discord-team-user) | `docs` | discord-api-docs | +6 / -6 |
| [Poner Python al día con JavaScript en BudouX](#budoux-separators) | `feat` | budoux | +11 / -0 |
| [Un 404 silencioso en nmos-cpp de Sony](#nmos-logging) | `fix` | nmos-cpp | +7 / -0 |

<a id="tailwind-decimals"></a>

## Ordenar breakpoints con decimales en Tailwind CSS

[tailwindlabs/tailwindcss #20512](https://github.com/tailwindlabs/tailwindcss/pull/20512) · `fix` · +76 / -1

- **Problema:** Breakpoints como `40.25rem` y `40.5rem` se comparaban con `parseInt`, así que contaban como iguales. El más pequeño podía escribirse después en la hoja de estilos y ganar.
- **Cambio:** La comparación usa `parseFloat`. Una línea de código.
- **Prueba:** Un test que ordena cuatro breakpoints con decimales. Falla sin el cambio. Se ejecutó la suite completa del paquete y el resultado se escribió en la descripción.
- **Revisión:** Una revisión automática señaló que las container queries se mencionaban en el changelog pero no se probaban. Unos minutos después se envió un segundo test. Un mantenedor aprobó el mismo día.
- **Lección:** Si dices que un cambio cubre dos casos, prueba los dos.

<a id="lsp-async-options"></a>

## Opciones de inicio asíncronas para clientes de lenguaje

[microsoft/vscode-languageserver-node #1958](https://github.com/microsoft/vscode-languageserver-node/pull/1958) · `feat` · +564 / -15

- **Problema:** Una extensión podía calcular sus opciones de inicio con una función, pero si la función devolvía una promesa, el servidor recibía `{}` sin ningún error. La issue llevaba abierta desde 2023 con la etiqueta help wanted.
- **Cambio:** El cliente ahora espera la promesa, tanto en las opciones como en cada función que completa los parámetros de inicio. Cuando nada es asíncrono, funciona exactamente igual que antes.
- **Prueba:** 441 de las 564 líneas añadidas son tests de integración, incluido un servidor que se cierra mientras las opciones siguen pendientes.
- **Revisión:** Una revisión automática encontró una condición de carrera real: un inicio antiguo podía detener el servidor reiniciado. Se arregló con tests. Más tarde, el mantenedor preguntó por qué era necesario el cambio, y la respuesta enumeró API concretas que solo existen de forma asíncrona.
- **Lección:** Prepárate para responder "¿por qué necesitamos esto?" con usos reales, incluso al final de la revisión.

<a id="papers-links"></a>

## Siete enlaces rotos en papers-we-love

[papers-we-love/papers-we-love #905](https://github.com/papers-we-love/papers-we-love/pull/905) · `docs` · +7 / -7

- **Problema:** Siete enlaces a artículos devolvían 404.
- **Cambio:** Cada enlace se sustituyó por una copia del mismo trabajo. Otros dos enlaces rotos no tenían un buen reemplazo y quedaron fuera, y la descripción lo decía.
- **Prueba:** El título y los autores de los artículos se comprobaron en la primera página. En dos libros, la descripción avisó de que solo se había confirmado el comienzo del archivo.
- **Revisión:** La revisión pidió copias vivas, de autores y universidades, en lugar de versiones archivadas, y propuso cuáles. Se aplicaron todas, y el merge llegó el mismo día de la apertura, en menos de 19 horas.
- **Lección:** En documentación, la fuente es el test. Di qué comprobaste y qué no.

<a id="pandas-int64"></a>

## Enteros grandes alterados de camino a la base de datos

[aws/aws-sdk-pandas #3547](https://github.com/aws/aws-sdk-pandas/pull/3547) · `fix` · +24 / -1

- **Problema:** Cuando una tabla solo tenía columnas numéricas, los números enteros se enviaban como decimales. Los ids por encima de 2 elevado a 53 se guardaban con otro valor y sin ningún error.
- **Cambio:** Las filas ahora se convierten sin forzar todas las columnas a un único tipo numérico. Tres líneas más en una función que comparten cinco módulos de escritura.
- **Prueba:** Dos tests que fallan antes y pasan después, además de una reproducción con dos filas en la descripción.
- **Revisión:** Una de las ejecuciones de CI que informó el mantenedor falló durante la revisión, y la siguiente pasó. Otro commit trató las diferencias de tiempo, y llegó la aprobación. Tardó 50 días.
- **Lección:** Busca la función compartida. Un arreglo en la causa reparó cinco módulos.

<a id="vue-script-setup"></a>

## Una opción nueva para una regla de lint de Vue

[vuejs/eslint-plugin-vue #3149](https://github.com/vuejs/eslint-plugin-vue/pull/3149) · `feat` · +136 / -4

- **Problema:** La regla que exige un nombre de componente ignoraba los componentes escritos con `<script setup>`.
- **Cambio:** Una opción nueva, `checkScriptSetup`, desactivada por defecto, como se proponía en la issue.
- **Prueba:** Casos válidos e inválidos para cada forma, documentación y un changeset para las notas de la versión.
- **Revisión:** La revisión encontró un caso con un resultado falso, un componente definido dentro del script, y pidió un ejemplo correcto en la documentación. Ambos se añadieron en un commit, con un test que falla sin el cambio. En una segunda ronda, una función auxiliar había cambiado de nombre en la rama principal y se actualizó el código.
- **Lección:** Una opción nueva desactivada por defecto es fácil de aceptar. No se rompe el proyecto de nadie.

<a id="rsbuild-double-write"></a>

## Archivos escritos dos veces en disco en Rsbuild

[web-infra-dev/rsbuild #8556](https://github.com/web-infra-dev/rsbuild/pull/8556) · `perf` · +24 / -1

- **Problema:** Con `writeToDisk: true`, el compilador escribía cada archivo y después un segundo paso volvía a escribir el mismo contenido.
- **Cambio:** La segunda escritura se omite cuando el compilador ya usa el sistema de archivos real. El título usó el prefijo fix, pero el efecto es menos trabajo en cada build.
- **Prueba:** Un test nuevo que falla antes del cambio y una ejecución del servidor de desarrollo: tres archivos escritos dos veces antes, una vez después.
- **Revisión:** Sin discusión. Se aprobó y aceptó unas cuatro horas después de abrirse.
- **Lección:** El rendimiento no es solo cuestión de benchmarks. Contar cuántas veces ocurre algo también es una prueba.

<a id="puppeteer-off-once"></a>

## Quitar un listener añadido con once() en Puppeteer

[puppeteer/puppeteer #15806](https://github.com/puppeteer/puppeteer/pull/15806) · `fix` · +166 / -9

- **Problema:** `page.once('load', handler)` seguido de `page.off('load', handler)` no quitaba el listener.
- **Cambio:** `once()` ahora recuerda qué función interna corresponde a cada handler, y `off()` acepta cualquiera de las dos.
- **Prueba:** Tests unitarios en dos archivos, incluido el orden en que se quitan los listeners.
- **Revisión:** La revisión pidió cambios dos veces. Primero, por una secuencia que seguía fallando con los listeners de peticiones. Después, por un párrafo desactualizado en la descripción, porque la descripción se convierte en el mensaje del commit. Cada punto se respondió por número, con su commit.
- **Lección:** Mantén la descripción al día durante la revisión. Puede ser lo que quede en el historial.

<a id="debugger-smart-attach"></a>

## Depurar solo el proceso correcto en VS Code

[microsoft/vscode-js-debug #2443](https://github.com/microsoft/vscode-js-debug/pull/2443) · `feat` · +58 / -5

- **Problema:** Cuando un programa se iniciaba con `yarn` o `npm`, el depurador se conectaba a todos los procesos de la cadena. Existía un ajuste para filtrarlos, pero solo para la terminal integrada.
- **Cambio:** El mismo filtro puede usarse en las configuraciones de inicio. Una lista vacía mantiene el comportamiento anterior.
- **Prueba:** Dos tests de integración: un proceso que coincide se depura y otro que no coincide se deja tranquilo. También se actualizaron la documentación de las opciones y el changelog.
- **Revisión:** La implementación siguió las pistas que ya estaban en la issue. La primera aprobación llegó el día de la apertura, y el merge tres días después, sin peticiones de cambios.
- **Lección:** Lee la issue entera. Puede que ya esté escrito cómo quieren que se haga.

<a id="meteor-exit"></a>

## Un script de tests que escondía sus propios fallos

[disney/meteor-base #211](https://github.com/disney/meteor-base/pull/211) · `test` · +1 / -1

- **Problema:** En un script de shell, una función usaba `exit` cuando fallaba un test. Eso terminaba el script entero, así que el resumen de fallos nunca se imprimía y las demás versiones no se probaban.
- **Cambio:** `exit` pasó a ser `return`. Una palabra.
- **Prueba:** El script no tenía tests, así que se ejecutó con versiones falsas y pequeñas de `docker`, `curl`, `npm` y `node`. La salida de antes y la de después están en la descripción.
- **Revisión:** Sin discusión. Se aceptó más o menos un mes después.
- **Lección:** No tener tests no es excusa. Simula las herramientas que rodean al código y muestra las dos salidas.

<a id="stdexec-deduction"></a>

## Una declaración de tipo que faltaba en NVIDIA stdexec

[NVIDIA/stdexec #2289](https://github.com/NVIDIA/stdexec/pull/2289) · `types` · +10 / -0

- **Problema:** El estándar de C++ declara una guía de deducción para `inplace_stop_callback`. La biblioteca no la tenía, así que código válido no compilaba.
- **Cambio:** La guía que faltaba, copiada del estándar, justo después de la clase.
- **Prueba:** Un test en tiempo de compilación que comprueba el tipo deducido. La descripción también dice qué archivo no se pudo compilar localmente, por un error del compilador que también ocurre en main.
- **Revisión:** Un mantenedor tuvo que iniciar el CI a mano por tratarse de alguien nuevo en el proyecto. Después llegaron la aprobación y el merge.
- **Lección:** En los tipos, la especificación es el mejor argumento. Enlaza la sección exacta.

<a id="lsp-message-hooks"></a>

## Ganchos de mensajes para una biblioteca JSON RPC

[microsoft/vscode-languageserver-node #1925](https://github.com/microsoft/vscode-languageserver-node/pull/1925) · `feat` · +675 / -12

- **Problema:** Quienes usaban `vscode-jsonrpc` podían ver los mensajes que recibían, pero no cambiar los que enviaban. La issue lo necesitaba para el rastreo.
- **Cambio:** Dos ganchos nuevos, uno para los mensajes de salida y otro para los de entrada. Las estrategias existentes se comportan como antes.
- **Prueba:** 522 líneas más de tests, sobre orden, cancelación y errores.
- **Revisión:** El mantenedor dejó comentarios detallados, y todos se respondieron en una ronda. Semanas después cuestionó el propio diseño: ¿hacía falta que el gancho de salida fuera asíncrono? Se cambió a síncrono, y se eliminó el código que mantenía el orden de los mensajes pendientes.
- **Lección:** El mejor comentario de la revisión puede ser el que te pide borrar tu parte más ingeniosa.

<a id="rust-course-path"></a>

## Una frase que faltaba en el curso de Rust de Google

[google/comprehensive-rust #3286](https://github.com/google/comprehensive-rust/pull/3286) · `docs` · +4 / -1

- **Problema:** Las diapositivas decían que había que ejecutar `cargo embed`, pero no en qué carpeta.
- **Cambio:** Tres líneas más en las notas de quien presenta, con la ruta.
- **Prueba:** La ruta se comprobó en el repositorio: los archivos de configuración necesarios están ahí.
- **Revisión:** Sin discusión. Esperó más de dos meses y se aprobó y aceptó en el mismo día.
- **Lección:** Una ruta que falta es un problema real. Los cambios pequeños de documentación pueden esperar mucho, y eso no es un no.

<a id="rhino-bigint-locale"></a>

## Formatear números grandes en Mozilla Rhino

[mozilla/rhino #2534](https://github.com/mozilla/rhino/pull/2534) · `fix` · +144 / -6

- **Problema:** `(1234n).toLocaleString('en-US')` fallaba, porque el idioma se leía como base numérica.
- **Cambio:** El método recibió su propia implementación, siguiendo la especificación.
- **Prueba:** Tests basados en los que ya existían para los números normales, y un test de la suite oficial de JavaScript que empezó a pasar.
- **Revisión:** A una persona de la revisión le gustó el arreglo y sugirió aceptar también nombres de idioma, como ya hacían los números normales. El autor movió la parte común a una función auxiliar, y ambos usan el mismo código.
- **Lección:** Si el proyecto resolvió el mismo problema justo al lado, sigue esa solución.

<a id="mobly-regex"></a>

## Listar tests con un patrón en Google Mobly

[google/mobly #1076](https://github.com/google/mobly/pull/1076) · `feat` · +47 / -2

- **Problema:** Los selectores como `re:test_.*` funcionaban al ejecutar tests y fallaban al listarlos. Las dos funciones se habían añadido por separado.
- **Cambio:** El listado ahora expande el patrón con la misma regla que se usa al ejecutar.
- **Prueba:** Dos tests que fallan antes, y un tercero que pasa antes y después y protege el mensaje de error.
- **Revisión:** La aprobación señaló que coincide con el comportamiento existente. El merge llegó cuatro semanas después de la apertura.
- **Lección:** Dos funciones que nunca se cruzaron son un buen lugar para buscar trabajo.

<a id="fossilize-tests"></a>

## Tests que rompían el build en Valve

[ValveSoftware/Fossilize #315](https://github.com/ValveSoftware/Fossilize/pull/315) · `test` · +10 / -8

- **Problema:** Dos tests necesitaban una biblioteca que solo existe cuando una opción está activada. Con la opción desactivada, el proyecto no compilaba.
- **Cambio:** Los dos tests están ahora dentro de una condición para esa opción.
- **Prueba:** El proyecto se compiló en las dos configuraciones y los tests pasaron en cada una.
- **Revisión:** Sin discusión. Se aceptó cinco minutos después de abrirse.
- **Lección:** Prueba las opciones de build que nadie usa. Luego di exactamente cuáles probaste.

<a id="discord-team-user"></a>

## Un tipo incorrecto en la documentación de la API de Discord

[discord/discord-api-docs #8626](https://github.com/discord/discord-api-docs/pull/8626) · `docs` · +6 / -6

- **Problema:** La documentación decía que un miembro de equipo tiene un objeto de usuario parcial. La API devuelve uno completo.
- **Cambio:** Una fila de la tabla. El resto del diff es la tabla realineada, y la descripción lo explica.
- **Prueba:** El esquema oficial de la API, que ya describía el objeto completo.
- **Revisión:** Aprobado con un agradecimiento y aceptado cinco días después de abrirse.
- **Lección:** Si el diff parece más grande que el cambio, explica por qué antes de que alguien pregunte.

<a id="budoux-separators"></a>

## Poner Python al día con JavaScript en BudouX

[google/budoux #1457](https://github.com/google/budoux/pull/1457) · `feat` · +11 / -0

- **Problema:** BudouX decide dónde puede partirse un texto en japonés. La versión de JavaScript respetaba los cortes que ya estaban en el texto. La de Python los añadía otra vez.
- **Cambio:** La versión de Python ahora se salta esas posiciones. Cuatro líneas de código y un test.
- **Prueba:** Un test que falla antes y pasa después, y un ejemplo con las dos salidas en la descripción.
- **Revisión:** Sin discusión. Se aprobó y aceptó en menos de una hora.
- **Lección:** Dos versiones de la misma biblioteca son un mapa del trabajo que falta.

<a id="nmos-logging"></a>

## Un 404 silencioso en nmos-cpp de Sony

[sony/nmos-cpp #524](https://github.com/sony/nmos-cpp/pull/524) · `fix` · +7 / -0

- **Problema:** Cuando no se encontraba un elemento de una petición por lotes, la respuesta lo decía, pero el log no. Era difícil saber qué había fallado.
- **Cambio:** Una línea de log para los elementos que no se encuentran o están en conflicto.
- **Prueba:** El cambio sigue la forma en que se registran los casos vecinos. No hay un test nuevo, solo siete líneas añadidas.
- **Revisión:** Dos personas de la revisión tenían opiniones distintas sobre dónde registrar y con qué nivel. El autor cambió el lugar dos veces, ofreció ambas opciones y esperó una decisión. Una de ellas notó que las comprobaciones nunca se habían ejecutado, porque una primera contribución necesita aprobación.
- **Lección:** Cuando la revisión no se pone de acuerdo, ofrece las dos versiones y deja que elijan.

¿Quieres hacer lo mismo? Empieza por [cómo encontrar issues para contribuir](guide/02-find-issues-to-work-on.md) y ten abierta la [checklist](checklist.md).

> Lee diez pull requests aceptados en un proyecto antes de escribir el primero tuyo.

<!-- next:start -->

Anterior: [Construir reputación](guide/10-build-an-open-source-reputation.md) · Siguiente: [Checklist](checklist.md)

<!-- next:end -->
