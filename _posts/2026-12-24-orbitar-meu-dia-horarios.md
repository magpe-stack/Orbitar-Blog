---
layout: post
title: "Meu Dia em ordem cronológica: toda realização tem seu contexto"
date: 2026-12-24 15:13:00 -0300
category: Tutoriais
description: "Marcações sem cronômetro passam a guardar o horário real, sem transformar uma ocorrência em duração."
tags: [orbitar, v1.19, meu-dia-horarios]
image: /assets/images/v019/13-meu-dia-horarios.png
image_alt: "Tempo fragmentado, pôster da sala Tempo"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/13-meu-dia-horarios.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/13-meu-dia-horarios.png' | relative_url }}" alt="Tempo fragmentado, pôster da sala Tempo" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Uma lista de atividades concluídas informa o que ocorreu. Uma lista cronológica acrescenta outra dimensão: quando ocorreu. Essa informação permite compreender sequências, identificar o contexto de determinadas tarefas e perceber como o dia se desenvolveu. No Orbitar, Dados → Meu Dia já reunia registros e totais de tempo, mas algumas ações sem cronômetro apareciam sem horário.

A v1.19.54 melhorou o registro de marcações. Concluir uma tarefa sem duração, confirmar um hábito, salvar uma avaliação e outras operações que representam acontecimentos podem registrar o instante real em que ocorreram, quando esse dado está disponível. Não é necessário inventar um horário apenas para preencher uma célula.

## Duas perguntas diferentes

**Quando aconteceu?** Essa pergunta pode ser respondida por um horário de marcação. **Quanto tempo durou?** Essa pergunta exige um início e um término, ou uma sessão efetivamente cronometrada. Os dois tipos de informação não são equivalentes.

Se alguém concluiu uma tarefa às 10h15 sem ter anotado quando começou, o relatório pode apresentar 10h15 como o horário da conclusão, sem adicionar minutos ao total. Quando uma atividade foi cronometrada, o horário de início e o intervalo real são utilizados no registro temporal. A v1.19.71 adota a mesma distinção para presença confirmada em Agendar sem duração.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/meu-dia.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/meu-dia.png' | relative_url }}" alt="Linha cronológica do exemplo com marcações pontuais e intervalos de 25 e 20 minutos" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

## Um exemplo de registro diário

Considere o seguinte dia fictício:

| Horário | Atividade | Duração conhecida |
| --- | --- | --- |
| 08:10 | Habituar — organizar materiais | Sem duração |
| 09:00 | Focar — estudar uma lição | 25 min |
| 10:15 | Fazer — enviar exercício | Sem duração |
| 11:40 | Lançar — leitura complementar | 20 min |
| 13:00 | Avaliar — revisão do estudo | Sem duração |

O total consolidado é 45 minutos, se não houver outras sessões sobrepostas ou registros, embora as cinco atividades tenham horários. O número de registros mostra o que aconteceu; o total de tempo mostra apenas os intervalos conhecidos.

## Onde consultar

Abra Dados → Meu Dia, escolha a data, examine Registro cronológico e o total consolidado. Use as etiquetas para restringir o contexto quando necessário. Ao registrar um hábito referente a um dia anterior, o dia de referência e o instante real da marcação podem ser diferentes; isso ajuda a distinguir registro retrospectivo de execução no momento atual.

Registros antigos que não armazenaram um horário verdadeiro podem continuar aparecendo sem hora conhecida. A atualização não tenta adivinhar instantes históricos que nunca foram registrados. Também não deduz que alguém não trabalhou quando um horário não existe.

Meu Dia oferece uma oportunidade de revisão: não apenas calcular a quantidade de tempo, mas observar a ordem das experiências. Use o relatório como auxílio para reconhecer padrões, planejar ajustes e preservar o contexto de uma jornada real.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
