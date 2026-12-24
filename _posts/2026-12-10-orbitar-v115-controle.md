---
layout: post
title: 'A autonomia dos dados: lembretes, armazenamento e privacidade'
date: 2026-12-10 21:20:00 -0300
category: Novidades
description: Notificações, backups e acessibilidade passam a oferecer controles mais explícitos ao usuário.
tags: [orbitar, privacidade, armazenamento, notificações, acessibilidade]
featured: true
image: "/assets/images/capas-editoriais/orbitar-v115-controle.png"
image_alt: "Equilíbrio — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

Organizar a vida envolve informações que podem ser íntimas: compromissos, projetos, avaliações e planos. Uma ferramenta pessoal precisa oferecer não apenas meios de registrar essas informações, mas também escolhas sobre quando elas aparecem e como são transportadas.

<figure class="editorial-figure media-landscape">{% include illustrations/v115/controle-1.svg %}<figcaption>A autonomia dos dados: lembretes, armazenamento e privacidade — ilustração conceitual, não captura de tela.</figcaption></figure>

## Lembrar sem expor

A v1.15.6 introduz configurações de notificações para os lembretes de Agendar. É possível controlar a ativação geral, os avisos internos, as notificações do sistema e a apresentação do nome do acontecimento. A janela oferece solicitação de permissão e teste dos canais disponíveis.

Um aviso interno pertence ao ambiente do aplicativo; uma notificação do sistema pode aparecer fora dele. Essa diferença importa quando a tela está sendo compartilhada ou quando outras pessoas podem ver uma mensagem. A permissão depende do navegador e não é transferida pelo backup. Os lembretes dependem do aplicativo em execução; não se deve contar com alertas garantidos quando ele está fechado.

## Guardar não é sincronizar

<figure class="editorial-figure media-landscape">{% include illustrations/v115/controle-2.svg %}<figcaption>Proteção e transporte dos dados — ilustração conceitual, não captura de tela.</figcaption></figure>

Na v1.15.7, Armazenamento permite escolher pasta ou downloads como destino do backup, consultar o uso local e a capacidade estimada pelo navegador e exportar o JSON geral. A estimativa pode abranger outros dados da mesma origem. A preferência de destino acompanha o arquivo, mas a autorização de acesso e a localização física da pasta não.

Um backup é uma cópia transportável, não uma sincronização automática entre dispositivos. Antes de abrir um backup antigo, é prudente salvar uma cópia atual: a restauração não mescla automaticamente as duas histórias.

## Privacidade e acessibilidade

A v1.15.8 oferece confirmação opcional antes da exportação e ocultação prioritária dos nomes nos lembretes. Também permite acessar os controles de análise pessoal, que continuam em Dados > Privacidade. São dimensões distintas: controlar a apresentação de um lembrete não é o mesmo que controlar a coleta de eventos analíticos.

O JSON geral continua em texto simples, sem criptografia. Portanto, a confirmação de exportação não protege um arquivo depois de salvo; cabe escolher um destino confiável e controlar quem tem acesso à cópia.

Na v1.15.9, a acessibilidade ganha foco de teclado reforçado, links sublinhados e redução de movimento na interface principal. A preferência de movimento reduzido do sistema é respeitada. Essas opções ajudam a tornar a interação mais confortável, mas não representam uma certificação completa de acessibilidade.

Em conjunto, as quatro versões tornam mais explícitas as fronteiras entre o que o aplicativo controla, o que depende do navegador e o que permanece sob responsabilidade da pessoa. Autonomia não é ausência de limites: é compreender esses limites e ter escolhas úteis dentro deles.
