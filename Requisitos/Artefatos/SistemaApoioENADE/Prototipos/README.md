# Protótipo navegável

**[Abrir Espaço de estudo ENADE](https://enade-grupo2-previa.netlify.app/)** · [Pitch final](https://enade-grupo2-previa.netlify.app/pitch/)

## Começar

Ao escolher **Criar uma conta**, a primeira etapa apresenta somente as opções **Sou Aluno** e **Sou Gestor Acadêmico**. Após selecionar uma delas, a segunda etapa abre o formulário do perfil escolhido; **Alterar perfil** permite voltar à escolha. Logo abaixo de **Seu nome**, somente o Aluno informa **Curso**, digitando o nome em um campo de texto livre, sem lista de opções. Confirme o aviso de e-mail simulado com OK. O menu e o cabeçalho aparecem após a entrada, conforme o perfil.

Para alterar a senha nos dois perfis, informe a senha atual, uma nova senha diferente e sua confirmação em **Minha conta**. Após salvar, um aviso confirma a alteração, a sessão é encerrada e a tela de login é exibida. Clique em **OK** e entre com a nova senha. Senha atual incorreta, confirmação divergente ou repetição da senha atual não alteram a conta.

Para alternar, use Minha conta → Sair da conta. Os perfis compartilham conteúdo no mesmo navegador e endereço do site. Não há envio de e-mails nem sincronização entre dispositivos. Não existem contas ou resultados pessoais pré-cadastrados.

## Área do Aluno

| Área | Fluxo |
| --- | --- |
| Banco de questões | Escolher filtros, aplicar, responder e abrir a correção comentada. |
| Simulados | Iniciar um publicado ou montar uma prática cronometrada por filtros. Encerrar para consultar o resultado. |
| Meu desempenho | Consultar estatísticas das tentativas objetivas concluídas. |
| Materiais de estudo | Digitar ou escolher um tema, aplicar o filtro e baixar o material. O catálogo oficial do Inep permanece disponível. |
| Minhas dúvidas | Escrever uma pergunta geral ou acompanhar a dúvida enviada por Discutir, com o contexto da questão. |
| Minha conta | Consultar perfil e curso cadastrado, alterar senha, sair ou excluir a própria conta. |

## Área do Gestor Acadêmico

| Área | Fluxo |
| --- | --- |
| Painel acadêmico | Consultar indicadores gerais e por tema; exportar Excel com as abas Resumo e Por tema. |
| Gestão de simulados | Publicar questões do banco ou prova e gabarito em PDF. Criar novo simulado abre o formulário manual: quantidade, duração, título e questões. Editar ou excluir pela lista de publicados. |
| Banco de questões | Escolher questão manual ou com origem identificada; preencher conteúdo, gabarito e comentário. Editar ou arquivar. |
| Materiais de estudo | Cadastrar arquivo com título, tema e descrição; editar, arquivar ou excluir com confirmação. |
| Dúvidas dos alunos | Consultar enunciado, alternativas, gabarito e resposta marcada; responder e exportar Excel. A limpeza do painel é confirmada após a exportação. |
| Minha conta | Consultar perfil, alterar senha, sair ou excluir a própria conta. Não possui campo Curso. |

O breadcrumb é clicável nas etapas anteriores à página atual. Indicadores de novidade são atualizados ao visualizar os conteúdos.

## Conteúdo e correção

Questões objetivas têm cinco alternativas e um gabarito. Erros marcados aparecem em vermelho e a resposta correta em azul, com comentário para revisão. Questões de prova real preservam os links da prova e do gabarito; questões autorais não recebem fontes fictícias.

Simulados anexados apenas como PDF permitem consultar a prova e liberar o gabarito ao concluir a atividade. Não há extração automática de alternativas ou nota. O relatório acadêmico considera apenas tentativas objetivas concluídas.

A seleção inicial contém oito adaptações de questões reais. Consulte [Conteúdo e fontes](ConteudoEFontes.md).

## Arquivos e execução

| Arquivo | Responsabilidade |
| --- | --- |
| index.html | Entrada da aplicação e estrutura base. |
| app.js | Telas, eventos, navegação e persistência. |
| core.js | Validação de conteúdo, cálculo e regras de tentativas. |
| styles.css | Identidade visual e layout responsivo. |
| content.json / content.js | Conteúdo inicial e versão utilizável sem servidor. |
| doubts-xlsx.js | Exportação Excel das dúvidas e do Painel acadêmico. |
| assets | Fontes e recursos visuais. |
| capturas | Referências visuais históricas descritas em Wireframes.md. |

Para execução local, abra [index.html](index.html) mantendo toda a pasta. A versão HTTPS pública é a referência para avaliação. Alterar o endereço ou navegador não transfere as contas existentes.

[Publicação](Publicacao.md) · [Scripts](../../../../scripts/README.md) · [Documentação](../README.md)
