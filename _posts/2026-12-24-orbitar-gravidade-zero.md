---
layout: post
title: "Gravidade Zero: suas ações em órbitas, não em uma pilha"
date: 2026-12-24 15:19:00 -0300
category: Novidades
description: "Uma página visual, movimento ajustável e cores de status para enxergar prioridades sem alterar os registros."
tags: [orbitar, v1.19, gravidade-zero]
image: /assets/images/v019/19-gravidade-zero.png
image_alt: "Planeta anelado, do acervo cósmico do Orbitar"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/19-gravidade-zero.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/19-gravidade-zero.png' | relative_url }}" alt="Planeta anelado, do acervo cósmico do Orbitar" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Uma lista organiza pelo princípio da sequência: um item depois de outro. Essa estrutura é eficiente para leitura, mas pode tornar difícil enxergar muitas pendências sem rolar a página. E se fosse possível representar cada atividade como um pequeno corpo que ocupa uma região do espaço? A proposta Gravidade Zero surgiu como uma maneira visual de consultar as ações, sem substituir suas fichas.

Depois de protótipos entre as versões 1.19.65 e 1.19.69, a v1.19.70 consolidou a ideia: uma experiência em página inteira, sem cartões grandes ou próxima página. Cada ação aparece como uma pequena bolinha colorida, com legenda curta.

## As três regiões de prioridade

A posição não é escolhida aleatoriamente. O centro recebe atividades atrasadas ou urgentes. A órbita intermediária recebe atividades em execução, pausadas, em descanso, em destaque ou que possuem vencimento para hoje ou amanhã. A órbita externa reúne as outras ações ainda não concluídas, como tarefas sem prazo próximo e ideias inativas. Estados inativos permanecem na região externa. As concluídas são excluídas da experiência.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/gravidade.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/gravidade.png' | relative_url }}" alt="Diagrama orbital com centro urgente, órbita intermediária e órbita externa; cores representam o status" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

Essa disposição permite perceber de forma espacial o que merece atenção, mas não substitui o julgamento pessoal. Um item urgente pode exigir uma ação concreta, enquanto uma atividade em andamento talvez precise apenas ser concluída. A cor da bolinha indica o **estado** real da ação, conforme o semáforo existente: não necessariamente o grau de urgência. A região e a cor comunicam dimensões distintas.

## Como utilizar

1. Abra a ação **Orbitar** e escolha os filtros de etiqueta, ação, período e status desejados.
2. Clique em **Gravidade Zero**. O botão possui contorno escuro do tema e fundo pastel correspondente à paleta ativa.
3. Observe as regiões orbitais. Clique em uma bolinha para abrir a ficha associada.
4. Ajuste **Velocidade** de 0% a 100%. O padrão inicial é 5% quando ainda não há preferência salva. Pausar interrompe o movimento de todas as órbitas; passar o ponteiro sobre uma bolinha interrompe temporariamente sua trajetória.
5. Clique em Voltar ou pressione Esc para retornar à lista.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/gravidade-faq.jpg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/gravidade-faq.jpg' | relative_url }}" alt="FAQ pública sobre os controles de Gravidade Zero" loading="lazy"></a><figcaption>Captura real da FAQ pública do Orbitar v1.19.71 (24/12/2026), sem dados de usuários.</figcaption></figure>

## Todas em uma página

O espaço disponível é distribuído entre as órbitas. Conforme a quantidade de ações aumenta, o visual se compacta; em densidade extrema, a legenda pode ficar abreviada. O título completo permanece acessível ao apontar ou navegar pelo teclado. Não existe paginação para mudar de uma parte da órbita para outra. Para consultar mais facilmente um contexto muito carregado, use os filtros da lista antes de abrir a experiência.

## Uma visualização, não uma nova ação

Gravidade Zero é uma projeção somente de leitura da lista orbital. A navegação não altera históricos, cronômetros ou XP. Selecione uma bolinha para ir à ficha de origem, e só nela efetue as intervenções desejadas. Esse princípio permite experimentar a visualização sem medo de que um clique de navegação conclua uma tarefa.

O movimento lento e a distribuição espacial oferecem uma alternativa à lista tradicional, especialmente para explorar prioridades em um monitor amplo. Algumas pessoas preferem totalmente estático; outras podem achar o movimento agradável. A velocidade é ajustável justamente porque a visualização deve servir ao usuário, não exigir que ele se adapte a um ritmo escolhido por outra pessoa.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
