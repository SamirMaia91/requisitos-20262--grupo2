# Espaço de estudo ENADE

[![Espaço de estudo ENADE](images/capa-enade.png)](https://enade-grupo2-previa.netlify.app/)

Uma plataforma para **praticar questões, realizar simulados e acompanhar a aprendizagem**, com apoio do **Gestor Acadêmico**.

Projeto acadêmico de Requisitos e Modelagem de Sistemas · Análise e Desenvolvimento de Sistemas · **UNIFOR — Grupo 2 — 2026.2**.

**[Abrir protótipo](https://enade-grupo2-previa.netlify.app/)**

## Pitch final

**[Apresentação HTML](https://enade-grupo2-previa.netlify.app/pitch/)** · **[Slides em PDF](https://enade-grupo2-previa.netlify.app/pitch/Pitch-ENADE.pdf)**

## Documentação do projeto

| Documento | Conteúdo |
| --- | --- |
| [Índice dos artefatos](Requisitos/Artefatos/SistemaApoioENADE/README.md) | Entregas e caminhos de leitura. |
| [Documento de Visão](Requisitos/Artefatos/SistemaApoioENADE/DocumentoDeVisao.md) | Problema, público, necessidades e escopo. |
| [Especificação — SRS](Requisitos/Artefatos/SistemaApoioENADE/SRS.md) | Interfaces, dados, regras e limites da solução. |
| [Casos de uso](Requisitos/Artefatos/SistemaApoioENADE/CasosDeUso.md) | Fluxos do Aluno e do Gestor Acadêmico. |
| [Diagramas UML](Requisitos/Artefatos/SistemaApoioENADE/UML/README.md) | Diagramas em SVG e fontes editáveis. |
| [Rastreabilidade](Requisitos/Artefatos/SistemaApoioENADE/Rastreabilidade.md) | Necessidades, requisitos, regras e telas. |
| [Guia do protótipo](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/README.md) | Execução, código e funcionalidades. |

## Dois perfis, áreas próprias

| Aluno | Gestor Acadêmico |
| --- | --- |
| Consultar o banco por filtros e responder às questões. | Criar questões manualmente ou com origem identificada. |
| Realizar simulados e revisar o gabarito comentado. | Criar, publicar, editar e excluir simulados; anexar prova e gabarito em PDF. |
| Acompanhar acertos, erros e desempenho por tema. | Consultar indicadores acadêmicos e exportar relatório Excel. |
| Encontrar materiais de estudo por tema. | Publicar, atualizar e arquivar materiais de estudo. |
| Enviar dúvidas gerais ou vinculadas à questão respondida. | Responder às dúvidas com o contexto da questão e gerar relatório Excel. |

Ambos possuem **Minha conta**, com alteração de senha, saída e exclusão da própria conta. O Aluno digita o nome do seu **curso no cadastro**, em um campo de texto livre abaixo de Seu nome, e consulta essa informação abaixo do perfil. As áreas sinalizam novidades e atualizam os indicadores após a leitura.

## Experimente o protótipo

1. Abra o protótipo e escolha **Criar uma conta**. A primeira etapa mostra somente a escolha entre **Aluno** e **Gestor Acadêmico**.
2. Selecione o perfil para abrir seu formulário. Preencha os dados — incluindo o curso abaixo de Seu nome, somente para Aluno — e confirme o aviso de verificação simulada de e-mail com **OK**. A opção **Alterar perfil** retorna à primeira etapa.
3. Como **Aluno**, aplique os filtros no **Banco de questões**, responda e confira a correção. Use **Discutir** para enviar uma dúvida com sua resposta e o gabarito.
4. Como **Gestor Acadêmico**, publique uma questão, um material ou um simulado. Consulte **Dúvidas dos alunos** para responder e **Painel acadêmico** para acompanhar os indicadores.
5. Alterne entre as contas no **mesmo navegador e endereço do site** para demonstrar as publicações e respostas.

A confirmação de e-mail é uma simulação: nenhum e-mail é enviado. Contas, atividades e anexos ficam no navegador, sem sincronização entre dispositivos. Simulados compostos apenas por PDFs oferecem consulta da prova e do gabarito, sem extração automática das questões ou cálculo de nota.

## Organização do repositório

| Pasta | Finalidade |
| --- | --- |
| [Requisitos/Artefatos/SistemaApoioENADE](Requisitos/Artefatos/SistemaApoioENADE/README.md) | Documentação preenchida, UML e protótipo. |
| [Requisitos/Guias](Requisitos/Guias/README.md) | Guias da disciplina, separados das entregas. |
| [Requisitos/Artefatos/Templates](Requisitos/Artefatos/Templates/README.md) | Modelos de documentos. |
| [GestaoConfiguracao](GestaoConfiguracao/README.md) | Referências de configuração e materiais das turmas. |
| [Pitch](Pitch/README.md) | Apresentação final em HTML e PDF. |
| [scripts](scripts/README.md) | Verificação e preparação da publicação. |
| [images](images/) | Capa e imagens de apoio. |

## Executar e preparar a publicação

Para a versão local, baixe o repositório e abra `Requisitos/Artefatos/SistemaApoioENADE/Prototipos/index.html`, mantendo a pasta completa. A versão HTTPS pública é a referência para avaliação.

Com Node.js disponível, execute na raiz:

```sh
node scripts/check.mjs
node scripts/build-netlify.mjs
```

O segundo comando prepara `dist/` com **protótipo e pitch**. A distribuição é gerada e não deve ser versionada. Consulte as [instruções de publicação](Requisitos/Artefatos/SistemaApoioENADE/Prototipos/Publicacao.md).

## Equipe

Mário Gonçalves<br>
Ana Gabriella<br>
Samir Figueiredo<br>
Maria Fabielen
