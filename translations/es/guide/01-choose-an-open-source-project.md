<!-- nav:start -->

[English](../../../guide/01-choose-an-open-source-project.md) · [Português](../../pt-BR/guide/01-choose-an-open-source-project.md) · **Español** · [日本語](../../ja/guide/01-choose-an-open-source-project.md) · [简体中文](../../zh-CN/guide/01-choose-an-open-source-project.md)

<!-- nav:end -->

# Cómo elegir un proyecto open source para contribuir

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-01-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-01-light.svg">
  <img src="../../../assets/art/chapter-01-light.svg" alt="Una lupa sobre un campo de pequeños repositorios, con uno de ellos brillando" width="100%">
</picture>

<!-- art:end -->

Elige un proyecto que ya uses, que haya aceptado pull requests de gente de fuera en el último mes y que puedas compilar y probar en tu propia máquina. Si falta una de estas tres cosas, tu primer pull request probablemente esperará o fallará por motivos que no tienen nada que ver con tu código.

## Empieza por lo que ya usas

Abre el archivo de lock de algo en lo que trabajes. Cada nombre que aparece es un proyecto que te tiene entre sus usuarios, y ya sabes lo que debería hacer.

```bash
npm ls --depth=0        # JavaScript
pip list                # Python
cargo tree --depth 1    # Rust
```

Mira también las herramientas que rodean tu código: el linter, el ejecutor de tests, la web de documentación que abriste esta mañana. Quien usa algo nota problemas que un visitante nunca verá.

## Comprueba que el proyecto está vivo

Un repositorio tranquilo puede estar terminado o puede estar abandonado. Tres comprobaciones llevan dos minutos:

1. **Merges recientes.** Abre los pull requests cerrados y filtra con `is:pr is:merged sort:updated-desc`. Mira las fechas.
2. **Merges de gente de fuera.** Abre cinco pull requests aceptados. Si los cinco son de las mismas dos personas, puede que el trabajo externo no sea bienvenido o que nadie lo vea.
3. **Respuestas.** Abre tres pull requests recientes de personas nuevas. ¿Respondió alguien?

Con la CLI de GitHub:

```bash
gh pr list -R owner/repo --state merged --limit 20 \
  --json number,title,author,mergedAt
```

## Lee las reglas antes que el código

Busca `CONTRIBUTING.md`, la plantilla de pull request y la sección sobre tests. Te cuentan cosas que no puedes adivinar:

- si tiene que existir una issue antes del pull request
- qué formato llevan los commits y los títulos
- si debes firmar un CLA o añadir una línea de sign off
- si se acepta el trabajo hecho con ayuda de IA y cómo avisarlo

Algunos proyectos cierran cualquier pull request sin una issue enlazada, aunque sea correcto. Está en las reglas, así que te toca saberlo. Más sobre esto en [por qué se rechazan los pull requests](09-why-was-my-pull-request-rejected.md).

## Demuestra que puedes ejecutarlo

Antes de buscar algo que cambiar, haz que el proyecto funcione sin cambios.

```bash
git clone https://github.com/you/repo && cd repo
git remote add upstream https://github.com/owner/repo
# después, los comandos de instalación y tests de CONTRIBUTING.md
```

Si los tests pasan en una copia limpia, tienes un punto de partida. Si fallan, apunta cuáles. Necesitarás esa lista para demostrar que tu cambio no los rompió. Y si las instrucciones de instalación están mal, acabas de encontrar tu primera contribución.

## ¿Proyecto grande o proyecto pequeño?

| | Proyecto grande | Proyecto pequeño |
| --- | --- | --- |
| Revisión | Más gente, más reglas, más espera | Una persona, rápido o nunca |
| Instalación | A menudo pesada | Normalmente ligera |
| Tests | Estrictos, y eso te protege | A veces ninguno |
| Bueno para | Un arreglo pequeño y preciso | Aprender el ciclo completo |

No hay una respuesta incorrecta. Los pull requests aceptados que hay detrás de esta guía están en 121 repositorios, desde los muy grandes hasta los que mantiene una sola persona.

> Contribuye primero donde ya eres usuario. Ya sabes cómo se ve lo correcto.

<!-- next:start -->

Anterior: [Inicio](../README.md) · Siguiente: [Encontrar trabajo real](02-find-issues-to-work-on.md)

<!-- next:end -->
