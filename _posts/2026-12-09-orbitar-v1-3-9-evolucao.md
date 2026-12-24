---
layout: post
title: 'Orbitar 1.3.9 — Uma experiência mais fluida, intuitiva e conectada'
date: 2026-12-09 16:00:00 -0300
category: Novidades
description: Da navegação por cores às atualizações integradas, conheça a evolução do Orbitar entre as versões 1.3.3 e 1.3.9.
tags: [orbitar, navegação, interface, atualizações, aparência]
featured: false
image: "/assets/images/capas-editoriais/orbitar-v1-3-9-evolucao.png"
image_alt: "Ascensão — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

Uma ferramenta de organização pessoal não precisa exigir atenção constante à própria interface. Seu papel é oferecer um ambiente em que possamos compreender nossos compromissos, reconhecer nossos hábitos e acompanhar nossa trajetória. É com essa perspectiva que o Orbitar chega à versão 1.3.9.

<figure class="editorial-figure media-landscape" role="img" aria-label="Ilustração editorial do Orbitar 1.3.9">{% include illustrations/v139/capa.svg %}</figure>

Desde a última publicação, dedicada aos atalhos do menu Arquivo na versão 1.3.2, sete incrementos transformaram a maneira de navegar, personalizar e atualizar o aplicativo. São mudanças que procuram reduzir interrupções e dar mais significado aos elementos visuais, sem abandonar a simplicidade da proposta original.

## Uma órbita que comunica informações

A esfera central do navegador orbital deixa de ser apenas uma referência visual. A partir da versão 1.3.3, ela pode representar a cor de uma etiqueta selecionada ou de uma das sete ações operacionais: Fazer, Habituar, Focar, Agendar, Lançar, Capturar e Avaliar.

<figure class="editorial-figure media-landscape" role="img" aria-label="Diagrama das sete cores de ações">{% include illustrations/v139/cores.svg %}</figure>

*Ilustração conceitual das cores e da prioridade dos filtros.*

Quando uma etiqueta específica está selecionada, sua cor tem prioridade. Sem uma etiqueta específica, a seleção de uma única ação determina a tonalidade da esfera. Com várias ações, a cor do tema permanece como referência. A ação Orbitar não integra esse conjunto de sete cores: ela é o espaço que reúne as demais.

Imagine selecionar uma etiqueta dedicada aos estudos para explorar compromissos, hábitos e sessões de concentração. A esfera passa a oferecer uma referência cromática para esse contexto. Ao selecionar apenas Focar, sem uma etiqueta específica, a tonalidade identifica essa ação. Os filtros continuam disponíveis por escrito: a cor complementa a informação, não a substitui.

O navegador orbital também passa a iniciar acoplado à direita quando ainda não existe uma preferência salva. Essa disposição favorece a leitura dos registros ao lado da órbita. Os modos flutuante e recolhido continuam disponíveis, assim como as preferências anteriormente escolhidas.

## Orbitar como ponto de partida

Na versão 1.3.7, a página Orbitar tornou-se a tela inicial do aplicativo. Em vez de começar diretamente na lista de tarefas, o usuário encontra um panorama temporal de seus registros e planejamentos.

Essa mudança expressa uma diferença importante na proposta do software: fazer tarefas é parte da organização pessoal, mas não é sua totalidade. Há também hábitos, concentração, compromissos, registros retroativos, ideias e reflexões. A página Orbitar reúne essas dimensões em um espaço comum.

O logotipo também se tornou um caminho direto para essa página. Basta clicar nele para retornar à visão orbital, independentemente do módulo em uso. E o menu Ajuda ganhou um acesso ao blog oficial, conectando a prática cotidiana às reflexões e novidades publicadas neste espaço.

## Atualizações sem a rotina de limpar o navegador

As versões 1.3.3, 1.3.4 e 1.3.5 introduziram um mecanismo de verificação e instalação de atualizações baseado no Service Worker, componente da tecnologia PWA que também permite ao Orbitar funcionar offline após sua preparação inicial.

Na versão 1.3.6, essa experiência foi reorganizada em uma única janela. O menu Sistema apresenta somente a opção Verificar. Ao acioná-la, o aplicativo informa a versão atual e consulta a existência de uma atualização. Quando uma nova versão está preparada, a janela apresenta o botão Atualizar. Se não houver novidades, informa essa condição; uma falha de conexão ou preparação não deve ser confundida com a ausência de atualizações.

<figure class="editorial-figure media-landscape" role="img" aria-label="Esquema da janela de atualização">{% include illustrations/v139/atualizar.svg %}</figure>

*Representação ilustrativa da janela quando existe uma atualização preparada; não indica que uma versão posterior à 1.3.9 esteja publicada.*

A janela não é modal: enquanto a consulta acontece, é possível continuar utilizando o aplicativo. A ativação solicitada pelo usuário é precedida pela gravação dos dados locais e seguida pelo recarregamento da aba. O mecanismo restringe a limpeza aos caches versionados do próprio Orbitar, sem exigir a exclusão geral dos dados do navegador.

Há cuidados importantes. A primeira migração de versões antigas pode exigir fechar as abas e reabrir o aplicativo. Outras abas podem precisar ser recarregadas, e sons ambientes precisam ser reiniciados. A instalação de uma atualização depende de sua preparação bem-sucedida e das condições do navegador. A validação prática da transição pelo GitHub Pages ainda precisa ser confirmada. Por segurança, é recomendável manter uma cópia JSON dos registros pessoais.

## Aparência: menos controles, mais clareza

Personalizar a interface deve ser uma tarefa simples. A janela Aparência foi revisada na versão 1.3.6 para tornar seus controles mais coerentes com essa ideia.

O antigo ajuste de ampliação da gradação foi removido da interface. Em seu lugar, o aplicativo utiliza uma intensidade fixa para bordas e realces. As oito paletas permanecem disponíveis, assim como os modos claro e escuro.

<figure class="editorial-figure media-landscape" role="img" aria-label="Ilustração da janela Aparência">{% include illustrations/v139/aparencia.svg %}</figure>

*Esquema da organização dos controles, com o interruptor alinhado ao texto.*

O modo escuro ganhou um interruptor horizontal alinhado ao respectivo título, substituindo a caixa de seleção isolada. A mudança visual é aplicada imediatamente e permanece sincronizada com o controle da barra superior. A janela também passou a ser não modal e movimentável, permitindo observar o resultado da personalização sem interromper a navegação.

## Uma interface que respeita o espaço disponível

As duas últimas versões deste ciclo trataram de detalhes estruturais que influenciam a experiência cotidiana. Na 1.3.8, o cabeçalho e o rodapé foram separados da área rolável. A barra do logotipo e os menus permanecem fora da rolagem do conteúdo, enquanto a barra lateral e a área de trabalho possuem rolagem independente.

Na 1.3.9, foi removido o limite de largura de 1.200 pixels da área de trabalho e suas margens externas automáticas. O objetivo é eliminar a faixa inutilizada que aparecia além da barra de rolagem em telas mais largas, preservando o espaçamento interno dos painéis.

<figure class="editorial-figure media-landscape" role="img" aria-label="Esquema da estrutura da interface">{% include illustrations/v139/layout.svg %}</figure>

*Representação esquemática do cabeçalho, da área de trabalho e do navegador orbital acoplado.*

Essas mudanças foram incorporadas ao código; a confirmação visual em diferentes resoluções e níveis de zoom continua sendo uma etapa importante da validação. A intenção não é simplesmente preencher toda a tela, mas utilizar o espaço de maneira coerente, mantendo as ferramentas acessíveis durante a leitura dos registros.

## O que mudou, versão por versão

| Versão | Principal evolução |
| --- | --- |
| 1.3.3 | Cores da esfera, acoplamento padrão, links e verificação de atualizações |
| 1.3.4 | Instalação controlada de atualizações |
| 1.3.5 | Proteções de gravação e limpeza seletiva de cache |
| 1.3.6 | Janelas não modais de atualização e aparência |
| 1.3.7 | Orbitar como página inicial |
| 1.3.8 | Estrutura do cabeçalho e rolagem independente |
| 1.3.9 | Aproveitamento da largura disponível |

## Uma trajetória em construção

O Orbitar continua sendo um projeto em evolução. A prioridade deste ciclo foi melhorar a experiência de uso das ferramentas existentes, e não antecipar funcionalidades futuras. A gamificação e o personagem com inteligência artificial permanecem etapas planejadas, não recursos disponíveis nesta versão.

A organização pessoal é feita de escolhas repetidas, revisões e ajustes. O desenvolvimento do próprio Orbitar segue uma lógica semelhante: observar o que acontece na prática, identificar dificuldades e transformar cada descoberta em uma oportunidade de refinamento.

Convidamos você a explorar a página Orbitar, experimentar os filtros e conhecer a nova janela de atualização. Mais do que acompanhar uma lista de tarefas, a proposta é reconhecer a trajetória que construímos em torno daquilo que importa.

[Acessar o Orbitar](https://magpe-stack.github.io/Orbitar/) · [Consultar o repositório oficial](https://github.com/magpe-stack/Orbitar)
