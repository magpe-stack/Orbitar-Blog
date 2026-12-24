---
layout: post
title: "Periodizadora: grades semanais inteligentes para estudo e trabalho"
date: 2026-12-24 15:18:00 -0300
category: Tutoriais
description: "Crie um modelo recorrente, visualize a semana, identifique conflitos e gere compromissos sem duplicações."
tags: [orbitar, v1.19, periodizadora]
image: /assets/images/v019/18-periodizadora.png
image_alt: "Esfera armilar, obra da sala Tempo"
image_width: 600
image_height: 800
---

<figure class="editorial-figure article-cover"><a href="{{ '/assets/images/v019/18-periodizadora.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/18-periodizadora.png' | relative_url }}" alt="Esfera armilar, obra da sala Tempo" loading="lazy"></a><figcaption>Imagem artística ou recurso visual do acervo original do Orbitar. Não é uma captura da interface.</figcaption></figure>

Quem frequenta uma escola, uma universidade, uma oficina ou participa de reuniões recorrentes costuma lidar com horários que se repetem em determinados dias. Cadastrar uma aula de português manualmente para cada segunda-feira é trabalhoso. Copiar várias atividades para o calendário também pode gerar duplicações e esquecer intervalos. Na v1.19.64, o Orbitar recebeu uma nova ferramenta: **Periodizadora**.

## Grade e Semana são duas perspectivas

A grade é o **modelo recorrente**. Ela contém atividades definidas por dia da semana, início, término e período de vigência. Mesmo que a segunda-feira desta semana tenha passado ou a vigência comece em outra data, a aba Grade exibe o modelo cadastrado. A apresentação Semana, por sua vez, mostra as ocorrências datadas, respeitando a vigência, dias suspensos e exceções.

Essa distinção foi aperfeiçoada depois de um problema observado ao salvar atividades para dias anteriores à data de início da grade. A atividade podia estar corretamente cadastrada no modelo e não aparecer na semana corrente. Agora é possível consultar a Grade independentemente daquela ocorrência.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/periodizadora-faq.jpg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/periodizadora-faq.jpg' | relative_url }}" alt="FAQ pública explicando Grade, Semana e integração com Agendar" loading="lazy"></a><figcaption>Captura real da FAQ pública do Orbitar v1.19.71 (24/12/2026), sem dados de usuários.</figcaption></figure>

## Cadastre uma grade escolar de exemplo

1. Abra **Ferramentas → Periodizadora**.
2. Clique em Nova grade, dê um nome como “Estudos noturnos” e defina a vigência.
3. Use Adicionar para cadastrar Português às segundas e quartas, das 19h às 19h40.
4. Acrescente um Intervalo das 19h40 às 19h50 nos mesmos dias. Intervalos são momentos reservados, não atividades que geram uma ficha de Agendar.
5. Cadastre Matemática das 19h50 às 20h30 e configure os dias desejados.
6. Confira a Grade e alterne para Semana para ver as ocorrências com datas. Use as setas de navegação para consultar outra semana e Hoje para retornar.

<figure class="editorial-figure"><a href="{{ '/assets/images/v019/periodizadora.png' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v019/periodizadora.png' | relative_url }}" alt="Exemplo de grade escolar com Português, intervalo e Matemática organizados por dia e horário" loading="lazy"></a><figcaption>Infográfico editorial com dados fictícios, elaborado para explicar o funcionamento; não representa uma tela do aplicativo.</figcaption></figure>

O sistema identifica horários sobrepostos. Um conflito sinaliza que duas atividades compartilham parte do mesmo período, permitindo revisar o planejamento. É possível editar, duplicar ou suspender grades e copiar dias de acordo com os controles disponíveis. Isso é útil para semestres e ciclos de trabalho que mudam ao longo do ano.

## Integrada a Agendar

As atividades da Periodizadora preparam ocorrências reais de Agendar para hoje e os seis dias seguintes, ao salvar a grade e durante a abertura ou mudança de dia enquanto o aplicativo está em uso. A geração evita duplicar a mesma ocorrência. O modelo não prova presença: para contabilizar o realizado, abra a ficha de Agendar e use o cronômetro, Registrar com horários reais ou, desde a v1.19.71, Concluir sem duração.

Se uma ocorrência foi cumprida, o histórico é preservado mesmo quando o modelo da grade é alterado. Exceções podem impedir a recriação de uma atividade excluída diretamente. A ferramenta não realiza geração indefinida em segundo plano com a PWA fechada.

## Dados, impressão e backup

Em Dados → Ferramentas, consulte a contribuição da Periodizadora quando a análise pessoal estiver ativa. O tempo programado é distinto do realizado; o aplicativo consolida intervalos efetivos sem duplicação. A grade pode ser impressa, e os modelos e exceções integram o backup geral.

A Periodizadora serve tanto à escola quanto à rotina profissional: encontros recorrentes, horários de estudo, turnos e blocos de atividades. A aprendizagem começa com uma grade simples. Ajuste-a com base na vida real, em vez de tentar preencher cada espaço livre da semana.

## Explore o Orbitar

[Abrir o aplicativo](https://magpe-stack.github.io/Orbitar/) · [Manual Oficial do Orbitar](https://github.com/magpe-stack/Orbitar/blob/main/README.md) · [Perguntas Frequentes sobre o Orbitar](https://magpe-stack.github.io/Orbitar/faq.html)
