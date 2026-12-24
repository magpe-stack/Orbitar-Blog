---
layout: post
title: 'Orbitar 1.5.6 — Números, datas e decisões'
date: 2026-12-09 17:30:00 -0300
category: Novidades
description: A evolução das ferramentas Calculadora e Datacalc, da versão 1.4.0 à 1.5.6.
tags: [orbitar, calculadora, datacalc, planejamento, datas]
featured: false
image: "/assets/images/capas-editoriais/orbitar-v1-5-6-ferramentas.png"
image_alt: "Fractal de Mandelbrot — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

Organizar a vida envolve mais do que registrar compromissos. Frequentemente precisamos fazer pequenas contas, descobrir quando termina um período, comparar datas ou transformar um prazo em uma tarefa. Desde a publicação sobre a versão 1.3.9, o Orbitar passou a reunir duas ferramentas destinadas a essas necessidades: a Calculadora e a Datacalc.

<figure class="editorial-figure media-landscape" role="img" aria-label="Calculadora e Datacalc">{% include illustrations/v156/capa.svg %}</figure>

## Uma calculadora dentro do ambiente de trabalho

A série 1.4 introduziu uma calculadora convencional no menu Ferramentas. A janela flutuante permite realizar operações aritméticas sem abandonar a atividade em andamento. Além das quatro operações básicas, há porcentagem, raiz quadrada, quadrado, inverso e controles de memória.

<figure class="editorial-figure media-landscape" role="img" aria-label="Operações e histórico">{% include illustrations/v156/calculadora.svg %}</figure>

O histórico permite recuperar resultados anteriores. A memória e as preferências de geometria ficam armazenadas no navegador. O teclado também pode ser utilizado quando a calculadora está em foco. A partir da versão 1.4.3, o histórico passou a ser paginado, com uma apresentação lateral quando há espaço ou uma apresentação alternativa ao teclado. A intenção é evitar barras de rolagem dentro de uma ferramenta que precisa permanecer compacta.

## Datacalc: quando a pergunta envolve o calendário

A série 1.5 trouxe uma ferramenta especializada em datas. Uma questão de usabilidade orientou sua construção: como informar o nascimento de alguém em 1939 sem navegar por centenas de meses? A resposta é oferecer digitação direta, com um calendário opcional que permite editar o ano.

<figure class="editorial-figure media-landscape" role="img" aria-label="Entrada direta de datas e deslocamento">{% include illustrations/v156/datas.svg %}</figure>

O motor usa datas civis no calendário gregoriano, de 0001 a 9999, inclusive para períodos anteriores à adoção histórica desse calendário. Isso evita que diferenças de fuso horário alterem a contagem de dias. Datas inexistentes são rejeitadas, e o deslocamento de meses respeita a duração real de cada mês. Por exemplo, adicionar um mês a 31 de janeiro de 2024 resulta em 29 de fevereiro de 2024.

## Seis maneiras de consultar o tempo

A modalidade Intervalo compara duas datas, apresentando dias decorridos e a decomposição em anos, meses e dias. A contagem inclusiva permite contar também a data final, sem confundir esse total com a duração decorrida.

Deslocamento combina anos, meses, semanas e dias. A operação pode avançar ou retroceder no calendário; anos e meses são aplicados primeiro, seguidos de semanas e dias. Essa ordem é importante porque meses não têm duração uniforme.

Idade calcula o período entre o nascimento e uma referência escolhida. Uma pessoa nascida em 15 de junho de 1939 tem, em 9 de dezembro de 2026, 87 anos, 5 meses e 24 dias. A ferramenta também informa o próximo aniversário. Para nascidos em 29 de fevereiro, é possível optar pela regra de 1º de março nos anos não bissextos, em vez do último dia de fevereiro. Trata-se de uma convenção de cálculo, não de uma determinação jurídica.

Consultar data apresenta o dia da semana, a posição no ano, a semana ISO e seu ano correspondente, trimestre, semestre e outras informações. Contagem regressiva indica quanto falta ou quanto passou em relação à data de referência. Quando o início de um período válido é informado, a versão 1.5.6 acrescenta uma barra gráfica de progresso.

## Dias úteis não são iguais para todos

<figure class="editorial-figure media-landscape" role="img" aria-label="Jornada e prazo">{% include illustrations/v156/trabalho.svg %}</figure>

A sexta modalidade permite contar, adicionar e subtrair dias úteis. Em vez de impor uma jornada de segunda a sexta-feira, o Orbitar permite selecionar os dias da semana que compõem a rotina de trabalho. Feriados são cadastrados manualmente, por data e abrangência. Datas duplicadas não são descontadas duas vezes; pontos facultativos não são descontados. Não há sincronização automática com calendários oficiais nem garantia de validade de prazos jurídicos.

## Reaproveitar um cálculo

A Datacalc possui histórico local de até cinquenta registros, organizado em páginas. O botão Registrar permite escolher quais cálculos guardar, em vez de gravar cada mudança de campo. É possível recuperar ou excluir registros e desativar o histórico. A cópia simples transfere o resultado; a cópia detalhada, introduzida na revisão 1.5.6, inclui os parâmetros apresentados pela ferramenta.

<figure class="editorial-figure media-landscape" role="img" aria-label="Integração com Fazer e Agendar">{% include illustrations/v156/integracao.svg %}</figure>

Quando o resultado representa uma data, os atalhos Fazer e Agendar encaminham essa informação aos formulários correspondentes. Por exemplo, noventa dias depois de 9 de dezembro de 2026 é 9 de março de 2027. Essa data pode ser usada em um compromisso ou tarefa, sem redigitá-la. O registro só é criado após a confirmação do usuário.

## Uma evolução incremental

| Versão | Principal evolução |
|---|---|
| 1.4.0–1.4.3 | Calculadora, memória, histórico, geometria e paginação |
| 1.5.0 | Fundação da Datacalc e entrada direta de datas |
| 1.5.1 | Intervalos, deslocamento, idade e consulta |
| 1.5.2 | Dias úteis e feriados |
| 1.5.3–1.5.3.1 | Histórico, contagem regressiva e estabilização |
| 1.5.4 | Integração com Fazer e Agendar |
| 1.5.5–1.5.6 | Máscara de datas, aniversário, progresso e ergonomia |

A revisão 1.5.6 passou pelos 70 testes automatizados do pacote. Isso não substitui a validação visual e de interação em diferentes resoluções, níveis de zoom e temas, que permanece pendente. As imagens deste artigo são ilustrações conceituais, não capturas de tela.

## Menos interrupções, mais continuidade

A Calculadora e a Datacalc compartilham a mesma proposta: permitir que uma pequena necessidade de cálculo seja resolvida dentro do ambiente de organização pessoal. As ferramentas funcionam localmente, sem depender de serviços externos para realizar as operações matemáticas. O objetivo não é acumular recursos, mas reduzir a distância entre uma pergunta, uma resposta e uma decisão.

[Acesse o Orbitar](https://magpe-stack.github.io/Orbitar/) ou consulte o [repositório do projeto](https://github.com/magpe-stack/Orbitar).
