---
layout: post
title: "Fechar o Orbitar com atividades em curso? Agora existe uma proteção"
date: 2026-12-24 15:12:00 -0300
category: Tutoriais
description: "Como consultar ações ativas e evitar encerrar o aplicativo sem perceber um cronômetro em andamento."
tags: [orbitar, v1.19, protecao-saida]
image: /assets/images/v019/12-protecao-saida.png
image_alt: "Bússola, imagem original da Galeria"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/12-protecao-saida.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/12-protecao-saida.png' | relative_url }}" alt="Bússola, imagem original da Galeria" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Você inicia uma tarefa, trabalha durante algum tempo, alterna para outro programa e, ao terminar o expediente, fecha a janela. Só depois percebe que o cronômetro do Orbitar ainda estava em andamento. O registro de uma atividade é especialmente importante quando o tempo influencia relatórios e a gamificação.

A v1.19.53 acrescentou uma proteção de saída para reconhecer sessões abertas ou pausadas. A proposta é oferecer a chance de resolver as atividades conscientemente, sem interrompê-las ou concluí-las de forma automática.

## O que o Orbitar considera ativo

A proteção consulta cronômetros em Fazer, Habituar, Agendar e sessões de Lançar que ainda estejam abertas ou pausadas. Também considera os ciclos de Focar quando estão em execução, pausa ou descanso. Um hábito pendente sem cronômetro, uma captura ainda não desenvolvida ou uma tarefa planejada para amanhã não são, por si sós, sessões ativas.

No rodapé, o controle **Ativas** permite consultar o conjunto de execuções e abrir a ficha correspondente. Isso facilita encontrar ações que ficaram fora da lista atualmente visível ou que estão em outra página.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/saida-faq.jpg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/saida-faq.jpg' | relative_url }}" alt="FAQ pública sobre ações ativas e confirmação de saída" loading="lazy"></a><figcaption>Captura real da FAQ pública do Orbitar v1.19.71 (24/12/2026), sem dados de usuários.</figcaption></figure>

## Três decisões possíveis

Imagine que está com um cronômetro de tarefa em funcionamento e pretende fechar o programa.

- Se já terminou o trabalho, volte à ficha de Fazer e pressione Concluir; confirme o tempo efetivamente dedicado quando solicitado.
- Se precisa interromper temporariamente a atividade, utilize Pausar. Você pode conservar o estado e retomar depois, de acordo com o fluxo da ficha.
- Se o trabalho não aconteceu e o cronômetro foi iniciado por engano, descarte a sessão conforme os controles existentes.

A proteção utiliza a confirmação de saída do navegador. Se o aviso surgir ao fechar ou recarregar, cancele a saída para examinar as sessões. Se decidir sair mesmo assim, o Orbitar não cria uma conclusão fictícia: preserva seus estados salvos.

## Limites técnicos que merecem atenção

Os navegadores controlam a mensagem de saída; o Orbitar não consegue personalizá-la da mesma maneira que uma janela interna. Determinados encerramentos forçados, falhas do processo, falta de interação prévia com a página ou políticas do navegador podem impedir a exibição do aviso. A proteção reduz erros comuns, mas não constitui garantia contra qualquer perda de energia ou encerramento abrupto.

Faça o fechamento como parte de uma rotina de revisão: confira Ativas, resolva os cronômetros, examine Meu Dia e faça um backup quando necessário. Uma sessão que continua aberta por esquecimento pode produzir um registro difícil de interpretar depois. Nada substitui uma confirmação baseada no que efetivamente foi feito.

O objetivo do recurso não é tornar impossível sair do aplicativo. É oferecer uma oportunidade adicional de escolha antes de uma ação que pode interromper o fluxo de trabalho.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
