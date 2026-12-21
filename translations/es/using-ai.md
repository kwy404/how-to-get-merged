<!-- nav:start -->

[English](../../using-ai.md) · [Português](../pt-BR/using-ai.md) · **Español** · [日本語](../ja/using-ai.md) · [简体中文](../zh-CN/using-ai.md)

<!-- nav:end -->

# ¿Puedo usar IA para contribuir a open source?

Depende del proyecto: algunos aceptan trabajo hecho con ayuda de IA, otros piden que lo avises y otros no lo aceptan en absoluto. Donde está permitido, la regla es la misma que para cualquier código: lo entiendes, lo probaste y la responsabilidad es tuya.

## Mira primero la política

Busca en `CONTRIBUTING.md`, en la plantilla de pull request y en el código de conducta:

```bash
grep -rniE "\bAI\b|LLM|copilot|generated" CONTRIBUTING.md .github docs | head
```

- **No se acepta:** respétalo. Escribe el cambio por tu cuenta o elige otro proyecto.
- **Se acepta avisando:** avisa en el lugar y con el formato que pidan.
- **No hay nada escrito:** si se generó una parte relevante, decirlo es la opción segura. Si alguien pregunta, responde con la verdad.

## Antes de enviarlo

1. **Entiende cada línea.** Deberías poder explicar cada una sin volver a abrir la herramienta.
2. **Ejecútalo.** Reproduce el bug por tu cuenta, mira cómo falla el test, aplica el cambio, mira cómo pasa.
3. **Comprueba cada afirmación.** Las herramientas inventan nombres de funciones, opciones, números de issue y enlaces. Abre cada uno.
4. **Recórtalo.** Los cambios generados suelen ser más grandes de lo necesario. Quita lo que el arreglo no necesita.
5. **Mira de dónde salió.** Si un bloque parece copiado de otro proyecto, busca la licencia.

## Nunca pegues una salida que no revisaste

Esto vale para el código y también para las descripciones, los informes de bugs y las respuestas. Un comentario largo, seguro de sí mismo y equivocado se genera en minutos y cuesta una hora refutarlo. Esa hora es de otra persona.

Cuando la revisión te haga una pregunta, responde con tus propias palabras. Quieren saber qué piensas tú, no qué piensa una herramienta.

## Dónde puede ayudar

- explicar una parte desconocida del código, que después confirmas leyéndola
- sugerir casos límite para un test
- traducir o corregir tu inglés en una descripción
- encontrar qué archivos mirar

## Un aviso que puedes copiar

```text
I used an AI tool for the first draft of the test. I reviewed and
edited all of it, reproduced the bug on main at abc123, and ran the
full suite locally.
```

En español: usé una herramienta de IA para el primer borrador del test, revisé y edité todo, reproduje el bug en main y ejecuté la suite completa en mi máquina. Escribe solo lo que sea verdad. Si no ejecutaste la suite, no digas que lo hiciste.

## La velocidad es el riesgo real

Una herramienta puede producir diez pull requests en una hora. Nadie puede revisar diez pull requests en una hora, tú tampoco. Lee [qué no hacer](what-not-to-do.md) antes de aumentar cualquier volumen, y [cómo escribir primero un test que falla](guide/04-write-a-failing-test-first.md) para saber que un cambio funciona.

> La herramienta puede escribir la línea. Solo tú puedes responder por ella.

<!-- next:start -->

Anterior: [Qué no hacer](what-not-to-do.md)

<!-- next:end -->
