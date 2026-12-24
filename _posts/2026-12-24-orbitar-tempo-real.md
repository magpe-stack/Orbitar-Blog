---
layout: post
title: "Menos previsões, mais realidade: registrar início e término"
date: 2026-12-24 15:02:00 -0300
category: Novidades
description: "O Orbitar abandona estimativas em minutos em fichas de execução e transforma horários reais em duração."
tags: [orbitar, v1.19, tempo-real]
image: /assets/images/v019/02-tempo-real.png
image_alt: "Pôster Ampulheta cósmica"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/02-tempo-real.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/02-tempo-real.png' | relative_url }}" alt="Pôster Ampulheta cósmica" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Quantos minutos você gastou lendo um texto? A pergunta parece simples quando o trabalho termina, mas frequentemente obriga a interromper a atividade para fazer uma conta. Pior: uma previsão de 40 minutos pode parecer um resultado mesmo quando o trabalho não aconteceu. Entre as versões 1.19.40 e 1.19.41, o Orbitar passou a privilegiar informações que a pessoa consegue observar: **data, hora de início e data, hora de término**.

## O tempo acontece antes de ser calculado

Em Fazer, você pode iniciar o cronômetro, pausar e retomar a tarefa, ou registrar retrospectivamente um intervalo que conhece. O aplicativo calcula a diferença. Se uma atividade começou às 14h10 e terminou às 15h05, o tempo real foi de 55 minutos; não há necessidade de converter isso manualmente.

Lançar é a opção para uma atividade que já ocorreu. Ao criar o lançamento, indique início e término; o total é calculado automaticamente. Quando só souber o término, deixe o início em branco. O lançamento continua válido, mas sem duração conhecida. Depois de salvar, a ficha preserva o horário original: Histórico mostra as sessões existentes, enquanto Complementar permite acrescentar outro intervalo real. Isso evita sobrescrever o que já foi registrado.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/intervalo.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/intervalo.png' | relative_url }}" alt="Linha do tempo indicando 14h10, 15h05 e 55 minutos, com uma sessão de foco sobreposta" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

## Um exemplo atravessando a meia-noite

Imagine uma leitura iniciada às 23h40 de terça-feira e encerrada às 00h10 de quarta. Informe as datas corretas dos dois horários. O intervalo é de 30 minutos, mas a distribuição por dia separa os 20 minutos de terça e os 10 de quarta. Não é necessário dividir a atividade à mão.

Em Agendar, há uma diferença importante: o horário marcado é planejamento, não prova de comparecimento. Registre o início e término reais quando souber; na versão 1.19.71, a opção Concluir com o cronômetro parado permite confirmar presença **sem duração**. Um compromisso não realizado não deve ser marcado como cumprido.

## O que continua sendo contado em minutos

Algumas durações ainda têm função própria. Um ciclo de Focar, por exemplo, precisa de uma duração escolhida para definir concentração e pausa. Isso é diferente de exigir que você converta manualmente horários já observados. O aplicativo registra os intervalos reais do ciclo para os relatórios.

O motor de tempo também evita somar duas vezes um período coincidente. Se você focalizou durante parte da execução de uma tarefa, Meu Dia diferencia os registros e consolida o intervalo sobreposto. A gamificação conserva os pesos temporais previstos para cada ação; pontos por conclusão sem duração constituem uma recompensa separada.

A ideia não é registrar cada segundo da vida. Use a precisão que realmente possui. Se não conhece o começo de uma atividade, uma ocorrência sem duração é mais honesta do que um número inventado. Os dados ficam mais úteis justamente porque representam o que foi observado.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
