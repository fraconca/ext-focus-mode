# Guia de Submissão — Chrome Web Store

Material pronto para copiar e colar no formulário de publicação da extensão na Chrome Web Store.

---

## 🎯 Categoria Recomendada

- **Acessibilidade** (Accessibility) ou **Produtividade** (Productivity)

---

## 📝 Descrição Sugerida (Português)

> O **Focus Mode for News** transforma portais de notícias poluídos em um ambiente de leitura limpo, silencioso e sem distrações com apenas um clique.
>
> Projetado especialmente para ajudar pessoas com **TDAH, neurodivergência, deficiências ocultas ou dificuldade de concentração**, o modo foco reduz a sobrecarga visual ocultando menus, barras laterais, banners, vídeos, comentários e recomendações.
>
> **Principais recursos:**
> - **Modo Foco Instantâneo:** Oculta elementos visuais que competem pela sua atenção.
> - **Janela Isolada:** Move a matéria para uma janela limpa (sem abas ou barra de endereços) e restaura tudo ao desativar.
> - **Dark Mode Refinado:** Fundo escuro suave (`#121212`) que preserva imagens e destaques de texto.
> - **Marca-Texto Integrado:** Destaque trechos importantes diretamente na página.
> - **100% Local e Privado:** Nenhum dado de navegação é coletado ou enviado para servidores externos.
>
> *Nota: Esta extensão não é um adblocker e não bloqueia requisições de rede; ela atua apenas na camada visual (CSS) para melhorar o foco na leitura.*

---

## 🔐 Justificativas de Permissões (Privacy / Permissions)

### `activeTab`
Necessária para acessar a aba ativa apenas quando o usuário interage com a extensão, permitindo aplicar ou remover o modo foco, o Dark Mode e o marca-texto na página atual.

### `scripting`
Necessária para injetar e remover dinamicamente as regras de CSS de foco que ocultam elementos de distração visual (menus, banners, vídeos, comentários) nos portais suportados.

### `tabs`
Necessária para identificar o domínio da aba ativa (aplicando a configuração correspondente do portal) e para gerenciar a movimentação da aba ao ativar ou desativar o modo de janela isolada.

### `windows`
Necessária para o modo de janela isolada: cria uma janela limpa (tipo `popup`, sem abas ou barra de endereços) para leitura focada e restaura a aba à janela original quando o usuário desativa o modo foco.

### `storage`
Necessária para salvar localmente (`chrome.storage`) as preferências do usuário — como o estado do Modo Foco por site, ativação do Dark Mode e cor do marca-texto — sem coleta ou envio de dados para servidores externos.

---

## 🛡️ Declaração de Privacidade (Data Usage)

- **Coleta de dados:** Nenhum dado pessoal, histórico de navegação ou conteúdo lido é coletado, rastreado ou transmitido para terceiros. Todas as preferências ficam armazenadas exclusivamente no navegador do usuário.
