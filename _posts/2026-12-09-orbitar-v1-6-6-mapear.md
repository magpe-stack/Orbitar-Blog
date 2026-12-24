---
layout: post
title: 'Orbitar 1.6.6 — Da ideia ao mapa mental'
date: 2026-12-09 21:40:00 -0300
category: Novidades
description: Mapear, janelas recolhíveis, salvamento integrado e compartilhamento em PDF.
tags: [orbitar, mapear, mapas mentais, pdf, planejamento]
featured: false
image: "/assets/images/capas-editoriais/orbitar-v1-6-6-mapear.png"
image_alt: "Conexões neurais — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

Uma ideia nem sempre nasce como uma tarefa. Às vezes surge como uma pergunta, um conjunto de possibilidades ou uma relação entre assuntos que ainda não conseguimos explicar em palavras. A série 1.6 do Orbitar acrescenta uma ferramenta para esse momento: **Mapear**.

<figure class="editorial-figure media-landscape" role="img" aria-label="Janela do Mapear com um mapa de planejamento semanal">{% include illustrations/v166/mapear.svg %}</figure>

As imagens deste artigo são reconstruções ilustrativas das interfaces, baseadas no código da versão 1.6.6, com exemplos fictícios de utilização. Elas acompanham a paleta e o modo de aparência do blog; não são capturas de tela do aplicativo em execução.

## Três ferramentas, três maneiras de pensar

<figure class="editorial-figure media-landscape" role="img" aria-label="Miniaturas da Calculadora e da Datacalc com resultados de exemplo">{% include illustrations/v166/calculadoras.svg %}</figure>

A Calculadora resolve questões numéricas. A Datacalc ajuda a investigar intervalos, idades, prazos e dias úteis. O Mapear acrescenta uma dimensão visual: permite relacionar conceitos antes de decidir o que fazer com eles. As três ferramentas ficam disponíveis no menu Ferramentas, sem exigir que o usuário abandone sua atividade principal.

Imagine a organização de uma semana. Uma conta rápida ajuda a distribuir recursos; um cálculo de datas indica quando termina um prazo; um mapa mental permite reunir prioridades, hábitos, projetos e compromissos. Não é necessário transformar imediatamente cada ideia em um registro formal.

## Mapear: um espaço para rascunhar

A integração aproveita o editor Mapear, distribuído sob licença MIT. Sua área de desenho permite criar caixas de texto, estabelecer conexões, deslocar elementos e alterar a escala de visualização. O usuário pode selecionar vários nós, duplicar conjuntos e desfazer ou refazer alterações.

A versão 1.6.1 revisou a edição e os atalhos. As setas permitem deslocar a seleção em passos pequenos; com Shift, o movimento é maior. Tab cria um nó ou filho quando a área de desenho está em foco, enquanto Enter permite editar o texto. A intenção é reduzir a distância entre pensar e registrar uma ideia.

A janela ganhou redimensionamento e maximização na versão 1.6.2. A posição e as dimensões normais podem ser recuperadas, e a área de desenho é explorada por deslocamento e zoom, em vez de depender de barras de rolagem para navegar pelo mapa.

## Janelas que não precisam disputar espaço

<figure class="editorial-figure media-landscape" role="img" aria-label="Janela do Mapear e miniaturas dos botões de restauração na barra inferior">{% include illustrations/v166/janelas.svg %}</figure>

Uma ferramenta aberta não precisa permanecer visível o tempo todo. A versão 1.6.0.1 introduziu o recolhimento compartilhado das janelas. O botão de menos retira a janela da área de trabalho sem equivaler ao fechamento. A barra inferior oferece acesso às ferramentas recolhidas, ao lado do acesso à órbita quando esta está disponível.

Isso é particularmente útil quando um mapa ainda está sendo elaborado e o usuário precisa consultar uma data ou fazer uma conta. A proposta é restaurar a janela preservando o contexto da sessão, sem recomeçar o trabalho.

## Vários mapas, um único arquivo

<figure class="editorial-figure media-landscape" role="img" aria-label="Gerenciador de mapas com três rascunhos e representação do salvamento geral">{% include illustrations/v166/salvar.svg %}</figure>

Na versão 1.6.3, o gerenciamento de mapas passou a seguir a lógica de armazenamento do Orbitar. O botão Novo permite criar rascunhos com nomes diferentes. A lista permite renomear, duplicar e excluir mapas, com paginação para organizar o espaço disponível.

Os comandos independentes de importação e exportação JSON e Markdown foram retirados da interface. Em seu lugar, Arquivo → Salvar reúne os mapas e os demais dados no arquivo geral do Orbitar. Arquivo → Abrir é o caminho para restaurar esse conjunto. O armazenamento local automático continua apoiando o trabalho cotidiano.

Essa distinção importa: o arquivo geral preserva os dados editáveis, enquanto o PDF é destinado à leitura e ao compartilhamento. A migração dos mapas existentes foi prevista para evitar que a mudança de arquitetura obrigue o usuário a recriar seus rascunhos.

## Um mapa que pode sair do Orbitar

<figure class="editorial-figure media-landscape" role="img" aria-label="Janela de geração de PDF com opções de papel e prévia de um mapa">{% include illustrations/v166/pdf.svg %}</figure>

A versão 1.6.4 introduziu o botão Gerar PDF. O documento considera o mapa inteiro, inclusive elementos que estejam fora da área visível. Há opções de papel A3, A4, A5, Carta e tamanho ajustado ao mapa, além de orientação automática, retrato ou paisagem. O fundo pode ser branco ou acompanhar o tema; título e data de exportação são opcionais.

A versão 1.6.5 acrescentou uma pré-visualização gráfica. A revisão 1.6.6 reduziu margens excessivas, incluiu pontos de controle das curvas no cálculo dos limites e diferenciou a resolução da prévia da resolução de exportação. O PDF utiliza uma imagem rasterizada de alta resolução, não uma representação integralmente vetorial. Mapas extensos podem exigir um papel maior para preservar a legibilidade.

O objetivo é gerar um arquivo independente, adequado para anexar a documentos, mensagens ou outros aplicativos, sem exigir que o destinatário tenha o Orbitar instalado.

## Uma evolução incremental

A série 1.6 percorreu a integração estrutural, o recolhimento universal, a revisão do editor, a ergonomia, o salvamento centralizado e a geração de PDF. A validação visual completa em navegador, incluindo diferentes paletas, dimensões e o ciclo real de exportação e restauração, permanece pendente. A exportação vetorial também não integra esta versão.

O Mapear não pretende substituir todas as ferramentas especializadas em mapas mentais. Seu papel é oferecer um espaço próximo das atividades cotidianas para organizar pensamentos, testar relações e compartilhar rascunhos. Uma ideia pode permanecer como mapa até que esteja madura o suficiente para se transformar em ação.

[Conheça o Orbitar](https://magpe-stack.github.io/Orbitar/).
