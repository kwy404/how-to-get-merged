<!-- nav:start -->

[English](../../../guide/02-find-issues-to-work-on.md) · [Português](../../pt-BR/guide/02-find-issues-to-work-on.md) · **Español** · [日本語](../../ja/guide/02-find-issues-to-work-on.md) · [简体中文](../../zh-CN/guide/02-find-issues-to-work-on.md)

<!-- nav:end -->

# Cómo encontrar issues para contribuir

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-02-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-02-light.svg">
  <img src="../../../assets/art/chapter-02-light.svg" alt="Un barrido de radar que encuentra un punto encendido entre muchos" width="100%">
</picture>

<!-- art:end -->

Las mejores issues para contribuir son las que puedes reproducir hoy: un bug que encontraste tú, un informe confirmado sin pull request o una página de documentación equivocada. Etiquetas como `good first issue` ayudan, pero también es donde mira todo el mundo.

## Busca con filtros, no bajando la página

```text
is:issue is:open label:"good first issue" no:assignee -linked:pr
is:issue is:open label:bug -linked:pr sort:updated-desc
is:issue is:open "documentation" in:title -linked:pr
```

`-linked:pr` quita las issues que ya tienen un pull request conectado. Aun así, abre la issue y léela hasta el final: a veces el último comentario dice "estoy en ello".

## Todos los tipos de contribución cuentan

La mayoría de los pull requests que hay detrás de esta guía son arreglos, pero un proyecto necesita más que eso. Aquí tienes dónde buscar cada tipo.

| Tipo | Dónde encontrarlo | Qué lo hace fácil de aceptar |
| --- | --- | --- |
| fix | Comportamiento distinto al de la documentación, la especificación o una función parecida | Un test que falla antes y pasa después |
| feat | Una issue abierta donde alguien del proyecto ya dijo que sí a la idea | Desactivado por defecto, documentado, probado |
| docs | Enlaces rotos, tipos equivocados en tablas, pasos de instalación que faltan | La fuente que demuestra la versión correcta |
| test | Caminos del código sin cobertura, tests que nunca se ejecutan | El bug que el test habría detectado |
| perf | Trabajo hecho dos veces, lecturas o escrituras repetidas | Números de antes y de después |
| refactor | Solo cuando se pide en una issue | Ningún cambio de comportamiento, y la prueba de ello |
| types | Declaraciones que rechazan código válido o aceptan código inválido | Un test de tipos |
| i18n | Claves que faltan, pantallas sin traducir, plurales incorrectos | La revisión de un hablante nativo |

El refactor merece una advertencia. Una limpieza que nadie pidió cuesta tiempo de revisión y no le da al proyecto nada que verificar. Pregunta antes.

## Cuatro lugares donde se esconden los bugs reales

1. **Hermanos.** Si una biblioteca tiene versión en Python y en JavaScript, o para pandas y para Polars, compáralas. [Una función aceptada en google/budoux](../case-studies.md#budoux-separators) llevó a Python lo que la versión de JavaScript ya hacía.
2. **Líneas copiadas.** En `vscode-languageserver-node`, una comprobación miraba `startLine` dos veces y nunca miraba `endLine`. [El arreglo](https://github.com/microsoft/vscode-languageserver-node/pull/1866) cambió una palabra y añadió un test.
3. **Bordes.** Cero, vacío, negativo, justo en el límite, un decimal donde el código espera un entero.
4. **Documentación contra código.** Una opción documentada que nunca se lee es un bug. En `patroni/patroni`, [una variable de entorno estaba en la documentación y el código la ignoraba](https://github.com/patroni/patroni/pull/3831).

## Comprueba que nadie lo hizo ya

```bash
gh pr list -R owner/repo --state all --search "parseInt breakpoint"
gh issue list -R owner/repo --state all --search "breakpoint order"
```

Busca por el nombre de la función, por el mensaje de error y por el nombre del archivo. Después mira la rama principal: puede que el bug esté arreglado y solo falte publicarlo. El trabajo duplicado es el motivo más evitable para que cierren un pull request.

## ¿Hay que preguntar antes de empezar?

- **Bug pequeño y evidente:** abre el pull request, salvo que las reglas pidan antes una issue.
- **Función nueva o cambio de comportamiento:** comenta tu plan en la issue y espera un sí.
- **Alguien se la asignó hace un año:** pregunta con amabilidad si sigue en ello.

Hay un mensaje listo para copiar en las [plantillas](../templates.md#pedir-trabajar-en-una-issue). Cuando tengas un candidato, ve a [reproducirlo](03-reproduce-a-bug.md).

> Una buena issue no es la más fácil. Es la que puedes demostrar.

<!-- next:start -->

Anterior: [Elegir un proyecto](01-choose-an-open-source-project.md) · Siguiente: [Reproducir el problema](03-reproduce-a-bug.md)

<!-- next:end -->
