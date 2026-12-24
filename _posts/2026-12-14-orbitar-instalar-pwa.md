---
layout: post
title: "Orbitar fora da aba: instale seu espaço de trabalho"
date: 2026-12-14 20:16:00 -0300
category: Novidades
description: "O novo botão Instalar e as possibilidades de uma PWA."
tags: [orbitar, novidades, instalar-pwa]
image: "/assets/images/capas-editoriais/orbitar-instalar-pwa.png"
image_alt: "Explorador — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

Abrir o navegador, localizar uma aba e encontrar um aplicativo entre várias páginas pode parecer uma pequena tarefa. Repetida diariamente, ela se torna um atrito. A versão 1.19.38 acrescentou ao menu Sistema a opção Instalar, oferecendo um caminho direto para a instalação do Orbitar como aplicativo web progressivo.

<figure class="editorial-figure media-landscape"><a href="{{ '/assets/images/v018/pwa.svg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v018/pwa.svg' | relative_url }}" alt="O novo botão Instalar e as possibilidades de uma PWA." loading="lazy" width="960" height="540"></a><figcaption>Ilustração editorial conceitual; não é captura de tela.</figcaption></figure>

## O que é uma PWA?

Uma PWA é uma aplicação web que pode utilizar recursos do navegador para oferecer uma experiência semelhante à de um aplicativo instalado. Dependendo da plataforma, pode ganhar um ícone próprio e abrir em uma janela independente. O Orbitar utiliza um manifesto e um service worker para apoiar essa experiência e armazenar recursos necessários à utilização offline.

## Como experimentar

Abra o Orbitar em um navegador compatível e escolha Sistema > Instalar. Quando o navegador disponibilizar a solicitação nativa, confirme a instalação. Se ela não estiver disponível, siga as orientações alternativas apresentadas pelo aplicativo. No Edge, por exemplo, a opção de instalar sites como aplicativos pode estar disponível no menu do navegador. No Safari, os procedimentos variam conforme o dispositivo.

A ausência de uma solicitação não significa necessariamente um defeito: o navegador pode considerar a aplicação já instalada, não oferecer a API correspondente ou aplicar outros critérios. A detecção de instalação não é universal em abas comuns.

## O que muda na prática

Um acesso dedicado pode ajudar a criar um ritual de início de trabalho. Abra o Orbitar, consulte os compromissos e escolha a primeira tarefa. A instalação não torna os dados automaticamente sincronizados entre dispositivos nem elimina a necessidade de backup.

A FAQ e os recursos locais podem funcionar offline após o armazenamento bem-sucedido do cache. Serviços remotos, como provedores de IA e medições de conexão, continuam dependendo de internet. Os testes de instalação em diferentes navegadores devem ser confirmados no ambiente de publicação.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
