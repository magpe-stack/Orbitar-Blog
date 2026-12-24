---
layout: post
title: "Quando o Wi-Fi cai: abrir o Orbitar sem depender do splash"
date: 2026-12-24 15:10:00 -0300
category: Tutoriais
description: "Como a v1.19.51 melhora a abertura offline e o que ainda depende de uma conexão."
tags: [orbitar, v1.19, pwa-offline]
image: /assets/images/v019/10-pwa-offline.png
image_alt: "Mundo glacial, pôster da Galeria"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/10-pwa-offline.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/10-pwa-offline.png' | relative_url }}" alt="Mundo glacial, pôster da Galeria" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Uma PWA — aplicação web progressiva — pode ser instalada no navegador e funcionar com determinados recursos locais. Mas estar instalada não é o mesmo que ter todos os arquivos necessários preparados para uma abertura offline. Quando a conexão cai e o aplicativo fica parado na imagem de abertura, a sensação é de que todos os registros ficaram inacessíveis.

A v1.19.51 revisou a preparação dos recursos essenciais do Orbitar e o tratamento da tela de entrada, para que uma falha de rede não mantenha indefinidamente o splash na frente dos controles.

## O que acontece quando o aplicativo carrega

O service worker organiza uma cópia local dos recursos necessários à aplicação. O núcleo é preparado antes de considerar o aplicativo disponível para abertura offline. Imagens maiores do acervo, especialmente da gamificação, são tratadas separadamente, evitando fazer a abertura depender da conclusão de todo esse download.

Quando o computador já informa ausência de rede, o splash não precisa ser exibido; um limite de espera também evita ficar indefinidamente preso à animação. Se os recursos locais estiverem incompletos, o sistema apresenta uma orientação de recuperação em vez de prometer que pode abrir a interface sem os arquivos necessários.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/offline-faq.jpg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/offline-faq.jpg' | relative_url }}" alt="FAQ pública sobre funcionamento offline" loading="lazy"></a><figcaption>Captura real da FAQ pública do Orbitar v1.19.71 (24/12/2026), sem dados de usuários.</figcaption></figure>

## Como testar com segurança

1. Abra o Orbitar conectado e aguarde a preparação offline.
2. Salve um backup JSON em Iniciar → Salvar. Guarde a cópia antes de testar condições de rede.
3. Feche a aplicação normalmente, desde que não tenha ações ativas que precise concluir.
4. Em um momento em que não dependa de serviços externos, desconecte a rede e tente abrir o aplicativo instalado.
5. Confira o acesso às funções locais e reconecte-se depois do teste.

Não limpe dados do site, cache ou armazenamento do navegador para simular uma queda: essas ações podem apagar recursos necessários e até registros que só existem localmente.

## Recursos locais e recursos remotos são diferentes

Fazer, Habituar, Lançar, Capturar e outros recursos locais podem operar com os arquivos preparados. A consulta ao NetReviews, a verificação e obtenção de versões novas e as respostas de provedores externos de inteligência artificial precisam de acesso à rede. Não é possível transformar esses serviços remotos em serviços offline apenas instalando a PWA.

O funcionamento depende das permissões e políticas do navegador, além da disponibilidade do armazenamento local. O sistema não garante que um navegador jamais remova dados ou que uma primeira visita sem rede seja bem-sucedida. Backup continua indispensável.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/offline.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/offline.png' | relative_url }}" alt="Fluxo de preparação do núcleo, imagens opcionais e serviços remotos" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

O objetivo é oferecer uma abertura mais confiável sob as condições esperadas de uma PWA. Para o usuário que trabalha no computador, isso significa poder preparar o aplicativo antes de uma viagem, uma interrupção do Wi-Fi ou um período sem conexão e compreender exatamente quais recursos poderão ser utilizados.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
