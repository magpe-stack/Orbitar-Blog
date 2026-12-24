---
layout: post
title: "Chaves, senhas e contexto: o controle continua seu"
date: 2026-12-14 10:03:00 -0300
category: Novidades
description: "Cofre de credenciais, consentimento e limites da proteção local."
tags: [orbitar, novidades, privacidade]
image: "/assets/images/capas-editoriais/orbitar-privacidade.png"
image_alt: "Guardião celta — ilustração do acervo original do Orbitar"
image_width: 600
image_height: 800
image_caption: "Ilustração artística do acervo original do Orbitar. Não é uma captura de tela."
---

A evolução do Orbit exigiu uma atenção especial às credenciais e aos dados pessoais. A série 1.18 introduziu um cofre para as chaves dos provedores, com criptografia AES-256-GCM e derivação de chave PBKDF2-SHA256. A senha mestra não é gravada como preferência persistente.

<figure class="editorial-figure media-landscape"><a href="{{ '/assets/images/v017/lock.svg' | relative_url }}" title="Ampliar imagem"><img src="{{ '/assets/images/v017/lock.svg' | relative_url }}" alt="Cofre de credenciais, consentimento e limites da proteção local." loading="lazy" width="900" height="480"></a><figcaption>Ilustração editorial conceitual; não é captura de tela.</figcaption></figure>

## O que o cofre protege

O envelope criptografado pode acompanhar um backup quando essa opção é utilizada. A sessão desbloqueada mantém informações necessárias em memória. Isso não equivale a criptografar todos os registros do aplicativo: tarefas, hábitos e demais dados fora do cofre não recebem automaticamente a mesma proteção. Um PIN opcional oferece conveniência, mas reduz a resistência a tentativas offline.

## Consentimento antes do contexto

O envio de informações pessoais ao provedor de IA deve ser autorizado. A prévia permite entender o conteúdo que será compartilhado. A recusa permite continuar a conversa sem esse contexto. Limpar o histórico local não apaga necessariamente informações já enviadas a um serviço externo.

## Guardar e restaurar

Iniciar > Salvar e Abrir continuam sendo instrumentos importantes de autonomia. Preserve cópias do JSON em local protegido e confira a restauração antes de depender de um único arquivo. O backup não é sincronização automática entre dispositivos. Permissões de navegador, como acesso a pastas e microfone, podem precisar ser concedidas novamente.

[Abrir o Orbitar](https://magpe-stack.github.io/Orbitar/)
