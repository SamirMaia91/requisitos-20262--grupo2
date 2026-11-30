# Documento de Visão

> Versão 3.0 · 30/11/2026 · Grupo 2

## 1. Propósito

Concentrar questões, simulados, materiais de estudo e esclarecimento de dúvidas em um espaço de preparação para o ENADE. O projeto aplica requisitos e modelagem à construção de um protótipo acadêmico navegável.

## 2. Problema e valor esperado

Conteúdos dispersos e a dificuldade de compreender os próprios erros atrapalham a organização do estudo. A proposta reúne prática, correção comentada e acompanhamento por tema, com apoio do Gestor Acadêmico. O benefício de aprendizagem é uma hipótese a validar, não um resultado medido.

## 3. Público e perfis

| Perfil | Responsabilidade |
| --- | --- |
| Aluno (AT-01) | Praticar, realizar simulados, consultar materiais e desempenho, enviar e acompanhar suas dúvidas. |
| Gestor Acadêmico (AT-02) | Manter questões, materiais e simulados, responder dúvidas e consultar indicadores acadêmicos. |

Professores, coordenação, equipe do projeto e professor da disciplina são partes interessadas. Não constituem um terceiro perfil do sistema.

## 4. Necessidades

| ID | Necessidade | Fontes |
| --- | --- | --- |
| NEC-01 | Encontrar questões por edição, curso e tema | FON-01, FON-05 |
| NEC-02 | Praticar com tempo definido e encerramento previsível | FON-01 |
| NEC-03 | Compreender respostas e acompanhar desempenho por tema | FON-01 |
| NEC-04 | Enviar dúvidas e acompanhar as respostas do Gestor Acadêmico | FON-01 |
| NEC-05 | Acessar a própria conta e controlar os dados pessoais | FON-01 |
| NEC-06 | Usar interfaces acessíveis em computador e celular | FON-01, FON-02, FON-03 |
| NEC-07 | Encontrar materiais de estudo por tema e acessar o conteúdo de origem | FON-01, FON-04, FON-05 |
| NEC-08 | Publicar e manter questões, simulados e materiais de estudo | FON-01, FON-04 |

## 5. Funcionalidades

### 5.1 Aluno e acesso à conta

- RF-01 — Cadastrar e autenticar usuários.
- RF-02 — Consultar banco de questões.
- RF-03 — Responder questões em prática.
- RF-04 — Configurar e iniciar simulado.
- RF-05 — Executar e encerrar simulado.
- RF-06 — Consultar correção e gabarito comentado.
- RF-07 — Acompanhar desempenho.
- RF-08 — Enviar e acompanhar dúvidas.
- RF-11 — Consultar materiais de estudo.
- RF-12 — Gerenciar a própria conta.

### 5.2 Gestor Acadêmico

- RF-09 — Gerenciar questões e materiais.
- RF-10 — Responder dúvidas e exportar relatório.
- RF-13 — Criar e gerenciar simulados publicados.
- RF-14 — Consultar painel acadêmico.

Os dois perfis acessam Minha conta para trocar a senha, sair e excluir a conta. Novidades aparecem nos respectivos campos e deixam de ser indicadas após visualização.

### 5.3 Navegação e conteúdo

Menu lateral e cabeçalho aparecem após login. O breadcrumb permite voltar à área e à seção anteriores. Banco de questões e materiais consultam conteúdo ao aplicar os filtros. Gestão de simulados separa publicação com banco/PDF e criação manual.

## 6. Limites do protótipo

Contas, resultados e arquivos são armazenados no navegador. A confirmação de e-mail é simulada; não há envio real, recuperação por e-mail ou sincronização entre dispositivos. Para demonstrar a interação entre perfis, usar o mesmo navegador e origem do site.

Questões objetivas têm correção automática; simulados anexados apenas em PDF permitem consultar prova e gabarito, sem extração automática de alternativas ou nota. Os resultados são indicadores de estudo, não a nota oficial do ENADE.

## 7. Evolução proposta

Uma versão de produção exigiria autenticação e permissões verificadas no servidor, armazenamento compartilhado, validação institucional e testes com usuários. Metas de qualidade ainda não comprovadas estão nos [requisitos não funcionais](RequisitosNaoFuncionais.md).

[Fontes](Fontes.md) · [Requisitos](RequisitosFuncionais.md) · [SRS](SRS.md) · [Rastreabilidade](Rastreabilidade.md)
