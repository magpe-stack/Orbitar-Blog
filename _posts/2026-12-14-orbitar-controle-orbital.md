---
layout: post
title: "Orbitar: do mapa temporal ao painel de controle"
date: 2026-12-14 10:05:00 -0300
category: Novidades
description: "Cartões clicáveis, semáforo de estados e acesso às atividades."
tags: [orbitar, novidades, controle-orbital]
image: "/assets/images/capas-editoriais/orbitar-controle-orbital.png"
image_alt: "Navegação celeste — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

A representação orbital deixou de ser apenas uma forma de consultar o passado e o futuro. Nas versões 1.18.29 a 1.18.44, os cartões passaram a funcionar como atalhos para os controles das atividades. A intenção é reduzir a distância entre observar uma tarefa e agir sobre ela.

<figure class="editorial-figure media-landscape"><a href="{{ '/assets/images/v017/traffic.svg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v017/traffic.svg' | relative_url }}" alt="Cartões clicáveis, semáforo de estados e acesso às atividades." loading="lazy" width="900" height="480"></a><figcaption>Ilustração editorial conceitual; não é captura de tela.</figcaption></figure>

## A linguagem do semáforo

Azul representa execução; roxo, pausa; amarelo, pendência; verde, conclusão; vermelho, atraso. O cinza representa inatividade. A legenda reúne os significados abaixo dos filtros. A cor não é o único sinal: o texto do estado acompanha o indicador. O azul pode pulsar suavemente, respeitando a preferência de movimento reduzido.

## Pausar não é voltar ao início

Uma atividade interrompida conserva o tempo já acumulado. A nova luz roxa distingue essa situação de uma atividade ainda não iniciada. Retomar deve devolver o indicador ao azul, enquanto concluir deve sinalizar o cumprimento. As sessões de Focar em andamento receberam uma correção específica na versão 1.18.43.

## Do cartão ao controle

O clique deve levar à área de execução, não diretamente ao editor. A sincronização dos estados e o progresso dos hábitos programados ajudam a entender o que está acontecendo. A restauração de pausas antigas e a presença de todos os tipos de sessões pausadas ainda precisam de validação prática; não é adequado prometer que toda situação legada já foi migrada.

[Abrir o Orbitar](https://magpe-stack.github.io/Orbitar/)
