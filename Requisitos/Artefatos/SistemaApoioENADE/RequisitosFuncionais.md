# Requisitos funcionais

> Versão 3.0 · 30/11/2026 · Grupo 2

## RF-01 — Cadastrar e autenticar usuários

Apresentar primeiro a escolha entre Aluno e Gestor Acadêmico, sem exibir campos de cadastro. Após a seleção, abrir o formulário correspondente para informar nome, e-mail e senha e confirmar a senha. Permitir retornar à escolha pela opção Alterar perfil. No protótipo, a confirmação de e-mail é simulada por um aviso com botão OK; nenhum e-mail é enviado. Ao confirmar, liberar a conta e a área do perfil selecionado. Somente Aluno deve informar seu curso; o campo não aparece para Gestor Acadêmico.

**Origem:** NEC-05 · **Casos de uso:** UC-01 · **Regras:** RN-01 · **Prioridade:** Alta

**Aceitação:** Os dois perfis possuem cadastro e login. A primeira etapa contém apenas as duas opções de perfil; o formulário aparece somente após a escolha. Alterar perfil permite voltar e escolher novamente. O formulário do Aluno apresenta Curso em texto livre logo abaixo de Seu nome; o do Gestor Acadêmico não apresenta esse campo. O menu aparece somente após autenticação. Mostrar/ocultar funciona nos campos de senha e confirmação. A primeira entrada usa saudação diferente do retorno. O curso é obrigatório e fica visível abaixo do perfil em Minha conta, sem formulário de edição.

## RF-02 — Consultar banco de questões

Listar as questões publicadas ao aplicar os filtros de ano, curso e tema.

**Origem:** NEC-01 · **Casos de uso:** UC-02 · **Regras:** RN-02, RN-03 · **Prioridade:** Alta

**Aceitação:** A lista aparece apenas ao aplicar os filtros. Sem correspondências, mostrar estado vazio e permitir limpar os filtros.

## RF-03 — Responder questões em prática

Abrir questão objetiva, registrar uma alternativa por questão e confirmar o envio para correção.

**Origem:** NEC-02 · **Casos de uso:** UC-03 · **Regras:** RN-04 · **Prioridade:** Alta

**Aceitação:** Envio sem alternativa é impedido; uma resposta enviada mantém vínculo com usuário, questão e versão do gabarito.

## RF-04 — Configurar e iniciar simulado

Selecionar filtros, quantidade de questões e duração entre 1 e 240 minutos; criar tentativa com uma fotografia das questões e do gabarito vigente.

**Origem:** NEC-02 · **Casos de uso:** UC-04 · **Regras:** RN-03, RN-05 · **Prioridade:** Alta

**Aceitação:** Impedir início com quantidade superior às questões elegíveis ou sem questões; registrar início e prazo de encerramento.

## RF-05 — Executar e encerrar simulado

Permitir navegar entre questões, alterar respostas enquanto a tentativa estiver aberta e finalizar manualmente com confirmação ou automaticamente ao vencer o prazo.

**Origem:** NEC-02 · **Casos de uso:** UC-04 · **Regras:** RN-04, RN-05, RN-06 · **Prioridade:** Alta

**Aceitação:** Encerramento único preserva respostas até o prazo; reenvio não cria outro resultado; tentativa encerrada não permite alteração.

## RF-06 — Consultar correção e gabarito comentado

Após a conclusão, mostrar a alternativa marcada, a correta em azul, a incorreta marcada em vermelho e o comentário do gabarito. Questões de origem externa conservam links da prova e do gabarito; questões autorais mostram sua identificação sem fontes fictícias.

**Origem:** NEC-03 · **Casos de uso:** UC-05 · **Regras:** RN-03, RN-06, RN-07 · **Prioridade:** Alta

**Aceitação:** Não revelar gabarito de simulado em andamento. Preservar a versão respondida e oferecer Discutir com o contexto da tentativa.

## RF-07 — Acompanhar desempenho

Exibir estatísticas pessoais das práticas e dos simulados objetivos concluídos, com acertos, erros, omissões e aproveitamento por tema.

**Origem:** NEC-03 · **Casos de uso:** UC-06 · **Regras:** RN-07, RN-08 · **Prioridade:** Alta

**Aceitação:** Usar somente tentativas concluídas do Aluno. Sem resultados, exibir ausência de dados. Simulados apenas em PDF não recebem pontuação automática.

## RF-08 — Enviar e acompanhar dúvidas

Permitir ao Aluno enviar uma dúvida geral em Minhas dúvidas ou usar Discutir após uma questão. Associar a dúvida específica à fotografia do enunciado, alternativas, gabarito, comentário e resposta marcada.

**Origem:** NEC-04 · **Casos de uso:** UC-07 · **Regras:** RN-09 · **Prioridade:** Média

**Aceitação:** Preservar autoria, data e contexto. O Aluno consulta suas próprias dúvidas e respostas do Gestor Acadêmico. Indicadores de novidade são atualizados ao visualizar o conteúdo.

## RF-09 — Gerenciar questões e materiais

Oferecer áreas separadas de Banco de questões e Materiais de estudo ao Gestor Acadêmico. No banco, escolher criação manual ou questão com origem identificada. Nos materiais, cadastrar título, tema, descrição, arquivo e situação; permitir editar, arquivar e excluir com confirmação.

**Origem:** NEC-07, NEC-08 · **Casos de uso:** UC-08, UC-10, UC-12, UC-13 · **Regras:** RN-01, RN-02, RN-03, RN-10 · **Prioridade:** Alta

**Aceitação:** Os formulários de questão não pedem componente nem número original. Fontes são exigidas somente para questão com origem identificada. Questões incompletas podem ficar em rascunho; conteúdo publicado aparece ao Aluno. Excluir material remove o anexo correspondente.

## RF-10 — Responder dúvidas e exportar relatório

Permitir ao Gestor Acadêmico consultar dúvidas gerais e específicas, visualizar o contexto da tentativa e responder. Limpar e gerar relatório exporta um arquivo Excel (.xlsx) e depois oferece confirmar a limpeza do painel.

**Origem:** NEC-04 · **Casos de uso:** UC-09 · **Regras:** RN-01, RN-09 · **Prioridade:** Média

**Aceitação:** O relatório inclui perguntas, respostas e contexto das questões. Cancelar a limpeza mantém os itens; confirmar arquiva as dúvidas apenas no painel daquele Gestor Acadêmico, preservando o histórico do Aluno.

## RF-11 — Consultar materiais de estudo

Listar materiais publicados por tema com título e descrição. Oferecer o download do anexo ou o acesso à referência externa com o domínio de origem identificado.

**Origem:** NEC-07 · **Casos de uso:** UC-11 · **Regras:** RN-02, RN-10 · **Prioridade:** Média

**Aceitação:** O filtro mostra apenas materiais publicados do tema selecionado. O Aluno pode baixar o anexo ou abrir a fonte externa identificada. O catálogo informa quando não há resultados.

## RF-12 — Gerenciar a própria conta

Exibir nome, e-mail e perfil; permitir alterar a senha mediante a senha atual, sair da conta e excluir a própria conta com confirmação.

**Origem:** NEC-05 · **Casos de uso:** UC-01 · **Regras:** RN-11 · **Prioridade:** Média

**Aceitação:** Os dois perfis possuem as mesmas ações. A nova senha deve ser diferente da atual, requer confirmação e pode ser exibida ou ocultada. Após salvar, exibir um aviso de sucesso com OK, encerrar a sessão e abrir o login. A senha anterior deixa de autenticar após a alteração. Erros de validação ou gravação mantêm a senha e a sessão anteriores. Cancelar a exclusão preserva a conta.

## RF-13 — Criar e gerenciar simulados publicados

Permitir ao Gestor Acadêmico publicar simulados com questões do banco, questões autorais escritas no próprio formulário ou arquivos PDF de prova e gabarito. Permitir editar e excluir os simulados publicados.

**Origem:** NEC-08 · **Casos de uso:** UC-14 · **Regras:** RN-01, RN-03, RN-05, RN-08 · **Prioridade:** Alta

**Aceitação:** Criar novo simulado abre um formulário manual: primeiro quantidade e duração, depois título e questões com tema, alternativas, gabarito e comentário. A publicação por PDF não exige selecionar questões do banco. A lista mostra publicação por data e hora, com os mais recentes primeiro.

## RF-14 — Consultar painel acadêmico

Apresentar ao Gestor Acadêmico quantidade de Alunos participantes, atividades concluídas, aproveitamento geral e desempenho por tema. Permitir exportação Excel com as abas Resumo e Por tema, refletindo os mesmos dados do painel.

**Origem:** NEC-03 · **Casos de uso:** UC-15 · **Regras:** RN-01, RN-07, RN-08 · **Prioridade:** Alta

**Aceitação:** Calcular indicadores a partir das tentativas objetivas concluídas; ausência de atividade não gera resultados fictícios. Exportar não modifica nem limpa os dados; valores e percentuais são células numéricas.
