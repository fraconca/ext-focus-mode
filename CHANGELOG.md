# Changelog

Todos os marcos importantes e alterações neste projeto serão documentados aqui.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), e este projeto adere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.3.2] - 2026-05-11
### Fixed
- Corrigido o "efeito markdown" (marcador de texto) no Dark Mode. Agora as cores do highlight são preservadas e não invertidas, mantendo a visibilidade e as cores originais escolhidas pelo usuário.

## [2.3.1] - 2026-05-11
### Fixed
- Corrigido problema do botão flutuante "correr" com a página. Agora o botão e os ícones de seleção são anexados ao `html`, garantindo que fiquem 100% fixos na tela mesmo com filtros de Dark Mode ativos.

## [2.3.0] - 2026-05-11
### Changed
- **Dark Mode Premium (Refinado)**: Substituído o método de inversão total por uma técnica de "Inversão Suave" (92%) com fundo sólido `#121212`.
- Melhoria na estabilidade visual: evita o efeito de "filme negativo" e cores neon em sites complexos como NYT e G1.
- Adicionado conforto visual em imagens e vídeos (redução de brilho de 10%).
- Fix: Garantida a imunidade dos componentes da extensão à inversão de cores.

## [2.2.3] - 2026-05-11
### Fixed
- Corrigida falha na renderização do PopUp (tela preta) após a atualização da lógica de persistência.

## [2.2.2] - 2026-05-11
### Changed
- **Persistência por Site**: Agora o estado de **Focus Mode** e **Dark Mode** é salvo individualmente para cada domínio. 
- O Dark Mode carregará automaticamente apenas nos sites onde foi ativado previamente pelo usuário.
- O botão flutuante e o popup sincronizam o estado (ON/OFF) com base no banco de dados local do site atual.

## [2.2.0] - 2026-05-11
### Added
- Funcionalidade **Dark Mode**: Modo noturno inteligente que inverte cores de fundo e texto, preservando a integridade de imagens e vídeos.

## [2.1.1] - 2026-05-11
### Added
- Funcionalidade **Highlighter**: Permite destacar textos em qualquer site com 7 cores diferentes.
- Ícone flutuante inteligente que aparece após a seleção de texto.
- Suporte para remover destaques clicando no ícone do marca-texto.
- Integração com Phosphor Icons para um visual premium.

## [2.0.8] - 2026-05-11
### Added
- Novo modo **Simple Focus (Current Tab)**: Aplica o foco apenas na aba atual, sem alterar o estado da janela (sem fullscreen ou popup).
- Reorganização das opções de preferência no PopUp.

## [2.0.7] - 2026-05-11
### Fixed
- Corrigida falha crítica onde o botão flutuante sumia devido à falta da função `getConfigForHost`.
- Restaurada a lógica de configuração por site no `content.js`.
- Sincronização de versão estável para Manifest V3.

## [2.0.6] - 2026-05-10
### Changed
- Refatoração total para modos de foco mutuamente exclusivos (Fullscreen vs Isolate).
- Botão flutuante restaurado como controle mestre único na página.
- Remoção do botão de toggle no PopUp para evitar conflitos de estado.
- Melhoria na injeção de scripts em domínios dinâmicos.

## [2.0.5] - 2026-05-10
### Changed
- Interface simplificada: agora existem apenas duas opções (**Fullscreen Mode** e **Open in New Window**).
- A opção **Open in New Window** agora engloba automaticamente a ocultação de abas e barra de endereços para um visual mais limpo.
- Refatoração interna para maior leveza e estabilidade.

## [2.0.4] - 2026-05-10
### Added
- Adicionada 4ª opção nas configurações: **"Open in New Window (Isolate)"**.
- Corrigido problema de "janela sem conteúdo" (blank page) ao forçar a atribuição direta da aba na criação da janela.
- Melhorada a detecção de janelas existentes para evitar duplicidade.

## [2.0.3] - 2026-05-10
### Fixed
- Corrigido problema onde a nova janela popup abria muito pequena.
- Agora a janela abre automaticamente com 95% da largura e altura disponível da tela.
- Centralização automática da janela popup.

## [2.0.2] - 2026-05-10
### Fixed
- Corrigido problema onde a aba ativa não era movida para a nova janela popup (janela aberta em branco).
- Implementado método de "Move-after-Create" para garantir que o site atual seja preservado na nova janela.
- Adicionada permissão `host_permissions` para evitar bloqueios de segurança em sites de terceiros.

## [2.0.1] - 2026-05-10
### Added
- Melhoria na robustez do `background.js` para suporte ao Brave Browser no Mac.
- Tratamento de erro na criação de janelas popup.
- Fallback para modo tela cheia caso a manipulação de janelas seja bloqueada pelo navegador.
- Logs internos para depuração (silent).

## [2.0.0] - 2026-05-10

### Added
- Versão inicial estável da extensão Focus Mode.
- Suporte para Manifest V3.
- Injeção de scripts e estilos dinâmicos para portais de notícias brasileiros e internacionais.
- Popup de controle intuitivo.
- Inicialização do repositório Git.
- Documentação inicial (`README.md` e `CHANGELOG.md`).

### Changed
- Agora a extensão oculta a barra de navegação e abas ao entrar no modo Focus (usando o modo Fullscreen do navegador).
- Adicionado `background.js` para gerenciar o estado da janela.
- Atualizado `manifest.json` para incluir permissões de `tabs` e o service worker.
- O botão flutuante agora sincroniza o estado de tela cheia automaticamente.

### Changed
- Refatoração completa da lógica de foco para ser **aditiva** (Checkbox).
- **Hide Tabs / Address Bar**: Agora utiliza a técnica de mover a aba para uma janela tipo `popup`. Isso oculta todas as outras abas do campo de visão e remove a barra de URL/Favoritos sem fechar nenhuma aba.
- **Restauração Inteligente**: Ao desativar o modo foco, a aba retorna automaticamente para sua janela e posição original, restaurando a visualização de todas as outras abas.
- **Sessão Persistente**: Utiliza `chrome.storage.local` para garantir que a aba saiba para onde voltar mesmo se o Service Worker for reiniciado.
- **PopUp UI**: Atualizado para usar Checkboxes e refletir o estado real das configurações.

### Fixed
- Problema onde a aba ativa parecia "fechar" ao ativar o modo foco (melhorada a robustez da criação da janela e movimentação da aba).
- Adicionada permissão `windows` para garantir o controle total das janelas no Mac e Windows.
- Corrigido problema onde a barra de endereços (URL) continuava visível em alguns casos (agora utiliza a criação direta com `tabId` no modo `popup`).
- Corrigido problema onde o botão flutuante não aparecia em sites sem configuração específica de CSS. Agora o controle de janela (Tabs/URL) funciona em todos os sites suportados.

---
[2.0.0]: https://github.com/seu-usuario/ext-focus-mode-2-0-0
