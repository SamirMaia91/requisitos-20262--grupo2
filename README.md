# Espaço de estudo ENADE

**Praticar, compreender e acompanhar a aprendizagem.**

Plataforma acadêmica que reúne banco de questões, simulados, materiais de estudo e acompanhamento de dúvidas em duas áreas: **Aluno** e **Gestor Acadêmico**. Este repositório reúne a documentação de requisitos, a modelagem UML, o código do protótipo e a apresentação final do projeto.

**UNIFOR · Análise e Desenvolvimento de Sistemas · Requisitos e Modelagem de Sistemas · Grupo 2 · 2026.2**

[![Capa do Espaço de estudo ENADE — clique para abrir o protótipo](images/capa-enade.png)](https://enade-grupo2-previa.netlify.app/)

**[Acessar protótipo](https://enade-grupo2-previa.netlify.app/)** · **[Criar uma conta](https://enade-grupo2-previa.netlify.app/#cadastro)** · **[Guia de uso](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/README.md)**

## Pitch final

**[Apresentação HTML](https://enade-grupo2-previa.netlify.app/pitch/)** · **[Apresentação em PDF](https://enade-grupo2-previa.netlify.app/pitch/Pitch-ENADE.pdf)**

## Documentação do projeto

Os artefatos conectam as necessidades do projeto aos requisitos, às regras de negócio e aos fluxos demonstrados na interface.

| Documento | O que você encontra |
| --- | --- |
| [Índice da documentação](Requisitos/Artefatos/SistemaApoioENADE/README.md) | Visão completa dos artefatos e caminhos de leitura. |
| [Documento de Visão](Requisitos/Artefatos/SistemaApoioENADE/DocumentoDeVisao.md) | Problema, público, objetivos e escopo da solução. |
| [Requisitos funcionais](Requisitos/Artefatos/SistemaApoioENADE/RequisitosFuncionais.md) | Funcionalidades e critérios de aceitação. |
| [Requisitos não funcionais](Requisitos/Artefatos/SistemaApoioENADE/RequisitosNaoFuncionais.md) | Critérios de qualidade, segurança e usabilidade. |
| [Regras de negócio](Requisitos/Artefatos/SistemaApoioENADE/RegrasDeNegocio.md) | Condições para acesso, publicação, realização e correção das atividades. |
| [Especificação — SRS](Requisitos/Artefatos/SistemaApoioENADE/SRS.md) | Interfaces, dados, restrições e limites da solução. |
| [Casos de uso](Requisitos/Artefatos/SistemaApoioENADE/CasosDeUso.md) | Fluxos do Aluno e do Gestor Acadêmico, incluindo alternativas e validações. |
| [Diagramas UML](Requisitos/Artefatos/SistemaApoioENADE/UML/README.md) | Diagramas em SVG e respectivos arquivos editáveis. |
| [Rastreabilidade](Requisitos/Artefatos/SistemaApoioENADE/Rastreabilidade.md) | Relações entre necessidades, requisitos, regras e telas. |
| [Guia do protótipo](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/README.md) | Orientações de uso, estrutura técnica e funcionalidades implementadas. |

## Funcionalidades por perfil

O **Aluno** utiliza os recursos de estudo e acompanha sua evolução. O **Gestor Acadêmico** organiza os conteúdos, responde às dúvidas e consulta os indicadores da aprendizagem.

| Área | Aluno | Gestor Acadêmico |
| --- | --- | --- |
| **Banco de questões** | Aplicar filtros, responder às questões e consultar a correção comentada. | Cadastrar questões autorais ou com origem identificada, editar e arquivar. |
| **Simulados** | Realizar simulados publicados ou montar uma prática por filtros. | Criar simulados manualmente, selecionar questões do banco ou anexar prova e gabarito em PDF; publicar, editar e excluir. |
| **Desempenho** | Consultar acertos, erros e aproveitamento por tema. | Acompanhar indicadores no Painel acadêmico e exportar relatório Excel. |
| **Materiais de estudo** | Filtrar por tema e acessar os materiais publicados. | Publicar, atualizar e arquivar materiais de estudo. |
| **Dúvidas** | Enviar perguntas gerais ou vinculadas a uma questão e acompanhar as respostas. | Consultar o enunciado, as alternativas, o gabarito e a resposta do Aluno; responder e exportar relatório Excel. |
| **Minha conta** | Consultar nome, e-mail, perfil e curso; alterar senha, sair e excluir a própria conta. | Consultar nome, e-mail e perfil; alterar senha, sair e excluir a própria conta. |

A navegação inclui **breadcrumb clicável** e indicadores de novidades atualizados após a leitura. Na correção, a alternativa incorreta marcada pelo Aluno aparece em **vermelho**, e o gabarito, em **azul**.

## Cadastro e acesso

O cadastro ocorre em duas etapas:

1. **Escolha do perfil:** ao clicar em Criar uma conta, aparecem somente as opções **Sou Aluno** e **Sou Gestor Acadêmico**.
2. **Preenchimento dos dados:** o formulário correspondente é aberto após a escolha. Ambos informam nome, e-mail, senha e confirmação; somente o Aluno informa **Curso**, em um campo de texto livre logo abaixo de **Seu nome**. A opção **Alterar perfil** retorna à etapa anterior.

A confirmação de e-mail é simulada por um aviso com o botão **OK**. Após confirmar, a conta é liberada e o usuário acessa a área do perfil escolhido.

### Alteração de senha

Em **Minha conta**, os dois perfis podem definir uma nova senha mediante a senha atual. A nova senha deve ser **diferente da atual** e coincidir com o campo de confirmação.

Após salvar, o sistema exibe a confirmação **“Senha alterada com sucesso!”**, encerra a sessão e apresenta a tela de login. Ao clicar em **OK**, o usuário pode entrar com a nova senha. Erros de validação ou de gravação preservam a senha e a sessão anteriores.

## Como explorar a demonstração

1. **Crie uma conta de Aluno.** No Banco de questões, aplique um filtro, responda a uma questão e consulte a correção. Use **Discutir** para enviar uma dúvida com o contexto da resposta.
2. **Acesse uma conta de Gestor Acadêmico.** Consulte **Dúvidas dos alunos**, envie uma resposta e publique uma questão, um material ou um simulado.
3. **Retorne à conta de Aluno.** Confira os conteúdos publicados e acompanhe a resposta em **Minhas dúvidas**.
4. **Explore os resultados.** Consulte o desempenho do Aluno e os indicadores do Painel acadêmico, incluindo a exportação para Excel.

Para demonstrar a interação entre os perfis, utilize o **mesmo navegador e endereço do site** e alterne as contas por **Minha conta → Sair da conta**.

### Escopo do protótipo

- **Confirmação de e-mail:** é uma simulação; nenhum e-mail é enviado.
- **Persistência:** contas, atividades e anexos ficam no navegador, sem sincronização entre dispositivos. A demonstração começa sem contas ou resultados pessoais cadastrados.
- **Simulados em PDF:** permitem consultar a prova e o gabarito. Não há extração automática das questões nem cálculo de nota para simulados compostos apenas por PDFs.

## Organização do repositório

| Local | Finalidade |
| --- | --- |
| [Requisitos/Artefatos/SistemaApoioENADE](Requisitos/Artefatos/SistemaApoioENADE/README.md) | Documentação vigente, modelagem UML e código do protótipo. |
| [Requisitos/Guias](Requisitos/Guias/README.md) | Guias de apoio da disciplina. |
| [Requisitos/Artefatos/Templates](Requisitos/Artefatos/Templates/README.md) | Modelos de documentos utilizados no projeto. |
| [GestaoConfiguracao](GestaoConfiguracao/README.md) | Referências de configuração e materiais das turmas. |
| [Pitch](Pitch/README.md) | Apresentação final em HTML e PDF. |
| [scripts](scripts/README.md) | Verificação do projeto e preparação da distribuição. |
| [images](images/) | Capa e imagens de apoio. |

## Execução e publicação

### Abrir a versão local

Baixe o repositório, mantenha a estrutura de pastas e abra [index.html](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/index.html) no navegador:

```text
Requisitos/Artefatos/SistemaApoioENADE/Prototipos/index.html
```

A [versão pública em HTTPS](https://enade-grupo2-previa.netlify.app/) é a referência para a demonstração. O protótipo utiliza **HTML, CSS e JavaScript** e pode ser aberto sem executar um servidor da aplicação.

### Verificar e preparar a distribuição

Com **Node.js** disponível, execute na raiz do repositório:

```sh
node scripts/check.mjs
node scripts/build-netlify.mjs
```

O primeiro comando verifica referências, vínculos entre os artefatos e regras da lógica do protótipo. O segundo gera **dist/** com o protótipo na raiz e o pitch em **pitch/**. A pasta de distribuição é gerada e não deve ser versionada.

Consulte o [guia de publicação](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/Publicacao.md) para publicar o pacote completo e preservar os acessos ao protótipo, à apresentação HTML e ao PDF.

## Equipe

**UNIFOR · Grupo 2**

Mário Gonçalves<br>
Ana Gabriella<br>
Samir Figueiredo<br>
Maria Fabielen
