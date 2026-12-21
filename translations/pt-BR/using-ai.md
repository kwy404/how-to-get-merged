<!-- nav:start -->

[English](../../using-ai.md) · **Português** · [Español](../es/using-ai.md) · [日本語](../ja/using-ai.md) · [简体中文](../zh-CN/using-ai.md)

<!-- nav:end -->

# Posso usar IA para contribuir com open source?

Depende do projeto: alguns aceitam trabalho feito com ajuda de IA, alguns pedem que você avise e alguns não aceitam de jeito nenhum. Onde é permitido, a regra é a mesma de qualquer código: você entende, você testou e a responsabilidade é sua.

## Veja a política primeiro

Procure no `CONTRIBUTING.md`, no modelo de pull request e no código de conduta:

```bash
grep -rniE "\bAI\b|LLM|copilot|generated" CONTRIBUTING.md .github docs | head
```

- **Não aceita:** respeite. Escreva a mudança você mesmo ou escolha outro projeto.
- **Aceita com aviso:** avise no lugar e no formato que pedirem.
- **Nada escrito:** se uma parte relevante foi gerada, dizer isso é a escolha segura. Se alguém perguntar, responda com a verdade.

## Antes de enviar

1. **Entenda cada linha.** Você deve conseguir explicar cada uma sem abrir a ferramenta de novo.
2. **Rode.** Reproduza o bug você mesmo, veja o teste falhar, aplique a mudança, veja passar.
3. **Confira cada afirmação.** Ferramentas inventam nomes de função, opções, números de issue e links. Abra um por um.
4. **Corte.** Mudanças geradas tendem a ser maiores que o necessário. Tire o que a correção não precisa.
5. **Veja de onde veio.** Se um trecho parece copiado de outro projeto, encontre a licença.

## Nunca cole uma saída que você não revisou

Isso vale para código e também para descrições, relatos de bug e respostas. Um comentário longo, confiante e errado leva minutos para gerar e uma hora para rebater. Essa hora é de outra pessoa.

Quando a revisão fizer uma pergunta, responda com as suas palavras. Querem saber o que você pensa, não o que uma ferramenta pensa.

## Onde pode ajudar

- explicar uma parte desconhecida do código, que você depois confirma lendo
- sugerir casos de borda para um teste
- traduzir ou corrigir o seu inglês em uma descrição
- encontrar quais arquivos olhar

## Um aviso para copiar

```text
I used an AI tool for the first draft of the test. I reviewed and
edited all of it, reproduced the bug on main at abc123, and ran the
full suite locally.
```

Em português: usei uma ferramenta de IA no primeiro rascunho do teste, revisei e editei tudo, reproduzi o bug na main e rodei a suíte completa na minha máquina. Escreva só o que for verdade. Se não rodou a suíte, não diga que rodou.

## A velocidade é o risco de verdade

Uma ferramenta produz dez pull requests em uma hora. Ninguém consegue revisar dez pull requests em uma hora, nem você. Leia [o que não fazer](what-not-to-do.md) antes de aumentar qualquer volume e [como escrever um teste que falha primeiro](guide/04-write-a-failing-test-first.md) para saber se uma mudança funciona.

> A ferramenta pode escrever a linha. Só você pode responder por ela.

<!-- next:start -->

Anterior: [O que não fazer](what-not-to-do.md)

<!-- next:end -->
