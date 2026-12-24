---
layout: post
title: "O mesmo dia em todas as telas: a revisão das datas e horários"
date: 2026-12-24 15:04:00 -0300
category: Tutoriais
description: "Por que o formato regional deve acompanhar registros, relatórios, calendários e ferramentas."
tags: [orbitar, v1.19, datas-regionais]
image: /assets/images/v019/04-datas-regionais.png
image_alt: "Pôster Relógio solar"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/04-datas-regionais.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/04-datas-regionais.png' | relative_url }}" alt="Pôster Relógio solar" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

O formato 2026-12-24 é inequívoco para armazenamento computacional, mas muitos brasileiros preferem visualizar 24/12/2026. Quando uma ferramenta respeita a preferência e outra continua exibindo uma sequência diferente, a inconsistência gera atrito. A v1.19.44 revisou o tratamento regional para ampliar o uso da preferência de data e horário em diferentes áreas.

## Apresentação não é armazenamento

O Orbitar pode conservar internamente uma data em formato padronizado sem exigir que o usuário veja esse mesmo formato. As conversões da interface são feitas por funções regionais compartilhadas. Quando uma data aparece num relatório com dia, mês e ano, deve corresponder à data originalmente registrada. Alterar o formato não significa deslocar uma atividade para outra data, alterar o prazo de um compromisso ou criar outro registro.

Há ainda dois conceitos importantes. Uma data como 24/12/2026 identifica um dia civil; um horário com data completa identifica um instante. Em atividades que atravessam a meia-noite, ambos os elementos importam. O aplicativo utiliza as datas locais para a organização diária e calcula as diferenças a partir dos horários reais.

## Como personalizar

Abra **Configurações → Preferências**. Escolha a apresentação de data brasileira (DD/MM/AAAA), internacional (AAAA-MM-DD) ou americana (MM/DD/AAAA), conforme suas necessidades. O formato horário pode ser de 24 ou 12 horas. Há também preferências de números, moeda e início de semana.

Depois, faça um teste com um relatório e uma ferramenta: abra Dados → Meu Dia, consulte um período de acompanhamento e examine uma atividade na Periodizadora ou na Cronografadora. Esta é uma forma prática de conferir a apresentação. Os campos nativos de data podem ser influenciados pelo navegador e pelas configurações regionais do sistema; por isso, nem todo seletor gráfico externo ao aplicativo está sob controle absoluto do Orbitar.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/datas.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/datas.png' | relative_url }}" alt="A mesma data exibida nos três formatos regionais oferecidos pelo Orbitar" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

## Datas úteis para decisões

Em um relatório de 21/12/2026 a 22/12/2026, você precisa saber imediatamente quais dias foram incluídos. Em uma grade recorrente, a convenção do início da semana deve ser igualmente compreensível. E em um histórico, o horário de registro ajuda a distinguir uma marcação pela manhã de outra à noite.

A revisão regional não cria novos indicadores: torna os já existentes mais coerentes. Seu benefício aparece em detalhes cotidianos, como comparar uma ficha com um relatório impresso ou reconhecer rapidamente qual dia está selecionado. Se detectar uma tela que ainda apresenta o formato indevido, anote a versão e a área específica antes de comunicar o problema. Isso facilita testar correções e preservar os registros existentes.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
