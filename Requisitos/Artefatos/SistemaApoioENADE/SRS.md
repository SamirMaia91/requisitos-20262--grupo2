# Especificação de Requisitos de Software — SRS

> Versão 3.0 · 30/11/2026 · Grupo 2

## 1. Introdução

### 1.1 Finalidade

Especificar o Espaço de estudo ENADE para a entrega acadêmica. A organização segue introdução, descrição geral e requisitos específicos, conforme o modelo da disciplina; não constitui certificação de conformidade com uma norma.

### 1.2 Escopo

Ambiente de questões objetivas, simulados, materiais, correção comentada, indicadores e dúvidas. Existem somente **Aluno** e **Gestor Acadêmico**. O contexto está no [Documento de Visão](DocumentoDeVisao.md), e os conceitos e referências em [Glossário](Glossario.md) e [Fontes](Fontes.md).

## 2. Descrição geral

### 2.1 Perfis e funções

O Aluno pratica, realiza simulados, consulta materiais e seus resultados e envia dúvidas. O Gestor Acadêmico publica questões, simulados e materiais, responde dúvidas e consulta o painel agregado. Ambos gerenciam a própria conta.

O cadastro começa com uma etapa exclusiva para escolher Aluno ou Gestor Acadêmico. Somente após a escolha, o sistema abre o formulário com nome, e-mail, senha e confirmação; a opção Alterar perfil retorna à etapa inicial. Somente Aluno informa curso obrigatório, em texto livre logo abaixo de Seu nome; o curso aparece abaixo do perfil em Minha conta, sem edição nessa tela. A confirmação de e-mail é simulada por aviso com OK.

### 2.2 Ambiente e limites

O protótipo executa no navegador e é distribuído como site estático HTTPS. Dados de contas e atividades ficam no armazenamento do navegador; anexos são guardados em IndexedDB. Não há serviço de identidade, envio de e-mail ou sincronização entre dispositivos. A interação entre perfis é demonstrada no mesmo navegador e origem.

Simulados apenas em PDF oferecem leitura da prova e liberação do gabarito ao concluir, sem extração automática de questões ou correção numérica. Indicadores são calculados a partir de tentativas objetivas concluídas.

### 2.3 Dependências e evolução

O Inep é fonte documental externa, acessada por links. Não há integração com Gov.br. Uma implantação de produção exigiria autenticação, autorização, persistência compartilhada e infraestrutura próprias, descritas como proposta nos diagramas.

## 3. Requisitos específicos

### 3.1 Interface e navegação

- Menu e cabeçalho são exibidos somente após login, com uma área ativa por vez.
- Breadcrumb permite retornar à área ou seção anterior e identifica a página atual.
- Banco de questões e materiais consultam resultados ao aplicar filtros.
- Banco do Gestor Acadêmico separa criação manual e origem identificada; não possui campos de componente ou número original.
- Criação manual de simulado começa por quantidade de questões e duração, seguida de título e questões.
- Correção destaca resposta incorreta em vermelho e correta em azul, com comentário. Links da prova e do gabarito são exibidos quando a origem é externa.
- Minha conta permite mostrar/ocultar senhas, alterar senha, sair e excluir a conta. Nos dois perfis, a nova senha deve ser diferente da atual e coincidir com a confirmação. Após salvar, o sistema encerra a sessão, exibe um aviso de sucesso com OK e apresenta o login para entrar com a nova senha. Falhas de validação ou gravação mantêm a senha e a sessão anteriores.
- Relatórios de dúvidas e do Painel acadêmico são baixados como Excel (.xlsx). O painel exporta Resumo e Por tema, sem limpar os indicadores.

### 3.2 Requisitos funcionais

[RF-01 a RF-14](RequisitosFuncionais.md) registram origem, prioridade, casos, regras e aceitação. [UC-01 a UC-15](CasosDeUso.md) detalham os fluxos. [RN-01 a RN-11](RegrasDeNegocio.md) definem autorização, publicação, tempo, correção e privacidade.

### 3.3 Requisitos não funcionais

[RNF-01 a RNF-10](RequisitosNaoFuncionais.md) tratam de acessibilidade, responsividade, compatibilidade, desempenho, segurança, integridade, recuperação, privacidade, manutenção e disponibilidade. Metas de produção não são garantias do protótipo.

### 3.4 Modelo de dados

| Entidade | Dados essenciais | Integridade |
| --- | --- | --- |
| Conta | ID, nome, e-mail, perfil, hash e sal de senha; curso somente para Aluno | E-mail único; credencial derivada, sem senha em texto simples. |
| Questão | ID, título, tema, enunciado, alternativas, gabarito, comentário, origem e situação | Cinco alternativas distintas; dados de prova externa somente quando aplicável. |
| Simulado publicado | ID, título, duração, questões ou PDFs, data e hora de publicação | Edição preserva data de publicação e tentativas anteriores. |
| Tentativa | ID, titular, início, prazo, fim e fotografia das questões | Encerramento único; versão respondida preservada. |
| Resposta | Questão da tentativa e alternativa marcada | Uma alternativa por questão; ausência conta como omissão. |
| Material | Título, tema, descrição, situação e anexo ou referência HTTPS | Apenas publicados entram na consulta do Aluno. |
| Dúvida | Autor, data, texto e contexto opcional da tentativa | Aluno consulta suas próprias dúvidas. |
| Resposta à dúvida | Autor, data e texto | Escrita pelo Gestor Acadêmico; atualiza indicador para o Aluno. |
| Anexo | ID, nome, tipo e tamanho | Formato e limite verificados antes de armazenar. |

### 3.5 Estados

Tentativa aberta torna-se concluída por confirmação ou prazo. Questões podem estar em rascunho, publicadas ou arquivadas. Materiais publicados ficam disponíveis ao Aluno; arquivamento os retira da consulta e exclusão confirmada remove o anexo. Dúvidas podem aguardar resposta ou estar respondidas. A limpeza após exportação afeta apenas o painel do Gestor Acadêmico que a confirmou.

### 3.6 Consistência

A [matriz](Rastreabilidade.md) relaciona necessidades, requisitos, casos, regras e telas. O [catálogo estruturado](catalogo.json) mantém os IDs estáveis. A publicação inclui protótipo, pitch HTML e PDF.

## 4. Modelagem e interface

[Diagramas UML](UML/README.md) · [Guia do protótipo](Prototipos/README.md) · [Referências visuais](Prototipos/Wireframes.md)

## 5. Controle de mudanças

Alterações funcionais devem atualizar o catálogo e os documentos relacionados. A versão 3.0 consolida os dois perfis, dúvidas e relatórios, criação manual e PDF de simulados, curso do Aluno e navegação vigente.
