---
layout: post
title: "Cliquei em Concluir. Foi salvo? A resposta agora é visível"
date: 2026-12-24 15:16:00 -0300
category: Novidades
description: "Confirmações temporárias e mensagens de erro informam o resultado da gravação, sem interromper a atividade."
tags: [orbitar, v1.19, confirmacoes]
image: /assets/images/v019/16-confirmacoes.png
image_alt: "Superação, da sala Consciência na Galeria"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/16-confirmacoes.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/16-confirmacoes.png' | relative_url }}" alt="Superação, da sala Consciência na Galeria" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Uma das frustrações mais comuns em programas é clicar num botão e não saber se a operação realmente aconteceu. Em uma ficha de hábito, por exemplo, a marcação pode aumentar um total na própria interface; mas, se o usuário não notar a diferença, talvez clique novamente e registre duas ocorrências sem intenção. A v1.19.61 introduziu confirmações de ações para reduzir essa ambiguidade.

## Confirmação e ajuda contextual têm finalidades distintas

Um texto alternativo é essencial para descrever imagens a tecnologias assistivas. Já um tooltip, que aparece ao apontar para um controle, ajuda a explicar o que aquele controle faz. Nenhum dos dois é ideal como resposta a uma operação consumada. A pessoa precisa de uma mensagem que informe **o resultado real da gravação**, no momento em que a operação termina.

No Orbitar, as confirmações aparecem temporariamente acima do rodapé, com informação correspondente na barra de status. São feedbacks compactos, não janelas modais que obrigam a clicar em OK antes de continuar. A interface usa uma área de status para comunicar a alteração.

## O que esperar em diferentes ações

Ao concluir uma tarefa, a mensagem pode indicar “Tarefa concluída” seguida do nome. Em Habituar, uma nova sessão pode produzir “Sessão do hábito concluída” ou “Hábito registrado”. Ao iniciar ou pausar um cronômetro, a mensagem identifica a transição. Um lançamento salvo ou uma avaliação registrada também recebe confirmação.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/confirmacoes.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/confirmacoes.png' | relative_url }}" alt="Sequência visual conceitual: clique, gravação validada, confirmação ou mensagem de erro" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

Essas mensagens precisam corresponder à operação que de fato ocorreu. Se a gravação falha por um problema no armazenamento ou por um conflito de outra aba, o aplicativo deve informar a falha, e não apresentar sucesso. O registro e o XP da conclusão são preservados ou revertidos juntos quando a gravação não pode ser confirmada.

## Um teste sem duplicar registros

Crie um hábito livre sem duração. Na ficha, informe uma realização e pressione Registrar uma vez. Observe a confirmação e o total atualizado. Agora recolha e abra novamente a ficha para conferir que a marcação continua presente. Se o sistema indicar falha, não continue clicando indiscriminadamente: confira a mensagem na barra de status e resolva o problema antes de tentar outra vez.

A confirmação de ação é diferente do lembrete de atividades do dia. O primeiro informa algo que acabou de acontecer; o segundo chama a atenção para algo que ainda pode exigir uma decisão. São caixas distintas justamente para que o resultado de um clique não seja confundido com uma obrigação pendente.

## Por que um detalhe tão pequeno importa

O benefício aparece na confiança no fluxo de uso. Você registra uma atividade, recebe retorno, verifica o estado e segue adiante. A confirmação visual não substitui backups ou históricos, mas ajuda a compreender se o comando foi aceito e reduz erros provocados pela repetição involuntária do clique. Um aplicativo de organização deve oferecer clareza sobre a consequência de cada ação, principalmente quando os registros alimentam Dados e Gamificação.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
