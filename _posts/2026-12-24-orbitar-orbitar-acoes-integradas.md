---
layout: post
title: "A navegação orbital como espelho das ações: ver o status imediatamente"
date: 2026-12-24 15:14:00 -0300
category: Novidades
description: "Por que fichas criadas, atualizadas ou concluídas devem aparecer na visão Orbitar sem reiniciar o PWA."
tags: [orbitar, v1.19, orbitar-acoes-integradas]
image: /assets/images/v019/14-orbitar-acoes-integradas.png
image_alt: "Sistema planetário, pôster original do acervo"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/14-orbitar-acoes-integradas.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/14-orbitar-acoes-integradas.png' | relative_url }}" alt="Sistema planetário, pôster original do acervo" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Orbitar é a ação que reúne as demais em uma perspectiva comum. Fazer possui tarefas, Habituar controla práticas, Focar registra concentração, Agendar organiza compromissos, Lançar acolhe acontecimentos, Capturar guarda ideias e Avaliar reúne revisões. A visão Orbitar permite consultar essas diferentes origens sem abrir cada uma das páginas separadamente.

O problema de uma visão consolidada é que ela deixa de ser confiável se depender de reiniciar o aplicativo para mostrar uma alteração. Nas versões 1.19.43, 1.19.55 e 1.19.56, o projeto reforçou a atualização após gravações e a projeção das fichas e dos estados atuais.

## Uma ação, uma origem, muitas visualizações

Criar uma tarefa em Fazer deve atualizar a lista correspondente. A mesma tarefa também deve integrar Orbitar conforme os filtros selecionados. Quando ela é iniciada, o status passa a representar execução; ao pausar, muda para pausa; ao concluir, torna-se concluída. O Orbitar não precisa criar cópias manuais dessa ficha para cada visão.

Esta arquitetura importa porque dados duplicados podem divergir. Uma ficha independente com um histórico separado poderia indicar que uma tarefa está em andamento enquanto outra cópia a considera concluída. O projeto utiliza os registros existentes e calcula suas projeções a partir deles.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/status.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/status.png' | relative_url }}" alt="Estados de uma tarefa: pendente, executando, pausada e concluída, com seus sinais visuais" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

## Um teste simples de integração

1. Crie “Organizar material de aula” em Fazer.
2. Abra Orbitar em **Todas as ações**, sem filtros restritivos. Confira se a ficha está presente como pendente.
3. Abra a ficha de origem, inicie a atividade e retorne a Orbitar. Observe a luz correspondente à execução.
4. Pause e depois conclua. Confira as mudanças do semáforo sem recarregar a página.
5. Utilize a etiqueta, o período e os filtros de status para verificar se a ficha aparece apenas nas visualizações compatíveis.

Algumas ações são recorrentes: um hábito ou compromisso pode ter um estado diferente em cada ocorrência ou data. O filtro selecionado deve ser interpretado em relação à ocorrência correspondente. Focar tem um painel de sessão atual, além dos registros concluídos; Capturar utiliza o estado manual escolhido na ficha.

## Salvar não é o mesmo que redesenhar

O aplicativo confirma primeiro a gravação local. Em seguida, atualiza as visualizações ligadas aos registros. Há proteção contra gravações conflitantes de abas diferentes: se outra aba modificou o armazenamento, o sistema pode bloquear uma gravação e orientar a recuperação ou recarga. Isso evita sobrescrever silenciosamente conteúdo mais recente.

Uma gravação que falhou não deve ser anunciada como concluída. Se o registro não aparecer, examine primeiro os filtros, o aviso de salvamento e a versão instalada; só depois pense em outras causas. Não é necessário voltar ao backup toda vez que uma atividade comum muda de estado.

A visão orbital torna-se mais útil quando acompanha o estado real das fichas. Em vez de operar duas listas desconectadas, o usuário administra uma atividade e consulta múltiplas perspectivas coerentes.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
