# Casos de uso

> Versão 3.0 · 30/11/2026 · Grupo 2

Os perfis do sistema são **Aluno** e **Gestor Acadêmico**.

## UC-01 — Gerenciar acesso e dados da conta

**Ator:** Aluno; Gestor Acadêmico

**Pré-condições:** Sem sessão para cadastro e entrada; sessão válida para Minha conta.

### Fluxo principal

1. Usuário abre Criar uma conta e visualiza somente a escolha entre Sou Aluno e Sou Gestor Acadêmico.
2. Após selecionar o perfil, sistema abre seu formulário. Usuário informa nome, e-mail, senha e confirmação. Somente Aluno digita também o curso em texto livre logo abaixo de Seu nome, sem lista de opções.
3. Sistema valida os dados e apresenta o aviso de confirmação de e-mail simulada.
4. Usuário confirma com OK; sistema libera a conta e abre a área correspondente.
5. Em Minha conta, usuário consulta seus dados, altera a senha mediante a atual, sai ou solicita excluir a conta. A nova senha deve ser diferente da atual; ao salvar, sistema encerra a sessão, abre o login e apresenta um aviso de sucesso com OK. Usuário entra novamente com a nova senha.
6. Em Minha conta do Aluno, sistema exibe Curso logo abaixo de Perfil; o restante das ações é mantido.

### Alternativas

- Alterar perfil: retornar à escolha inicial e abrir o formulário do novo perfil, sem criar uma conta.
- E-mail já cadastrado ou senha inválida: informar erro sem duplicar conta.
- Senha atual incorreta, nova senha igual à atual, confirmação divergente ou falha na gravação: informar o erro e manter a senha e a sessão anteriores, sem exibir sucesso.
- Exclusão cancelada: manter conta e sessão. Exclusão confirmada: remover os dados associados à conta e encerrar a sessão.

**Pós-condição:** Conta e sessão refletem a operação confirmada.

**Requisitos:** RF-01, RF-12 · **Regras:** RN-01, RN-11

## UC-02 — Consultar banco de questões

**Ator:** Aluno

**Pré-condições:** Banco acessível. A consulta pode retornar uma lista vazia.

### Fluxo principal

1. Aluno abre o Banco de questões.
2. Sistema apresenta os filtros de ano, curso e tema.
3. Aluno pode combinar os filtros. Ao selecionar Aplicar filtros, inicia a consulta.
4. Sistema lista as questões publicadas correspondentes e mostra as referências na questão selecionada.

### Alternativas

- Sem correspondência, apresentar estado vazio e permitir limpar os filtros.

**Pós-condição:** Questão localizada com referências identificadas.

**Requisitos:** RF-02 · **Regras:** RN-02, RN-03

## UC-03 — Praticar questão

**Ator:** Aluno

**Pré-condições:** Sessão válida e questão publicada.

### Fluxo principal

1. Aluno abre uma questão.
2. Sistema apresenta enunciado e cinco alternativas sem gabarito.
3. Aluno seleciona uma alternativa e confirma envio.
4. Sistema registra tentativa concluída e oferece correção (UC-05).

### Alternativas

- Sem alternativa: impedir envio e indicar campo.
- Questão arquivada antes do início: informar indisponibilidade e voltar à busca.

**Pós-condição:** Resposta associada à tentativa concluída.

**Requisitos:** RF-03 · **Regras:** RN-03, RN-04, RN-07

## UC-04 — Realizar simulado cronometrado

**Ator:** Aluno

**Pré-condições:** Sessão válida, questões publicadas e nenhuma tentativa aberta concorrente.

### Fluxo principal

1. Aluno escolhe um simulado publicado ou aplica filtros e define quantidade e duração para uma prática cronometrada.
2. Sistema valida configuração e cria fotografia das questões e do gabarito.
3. Sistema registra início e prazo absoluto, mostrando tempo restante.
4. Aluno navega e registra ou altera alternativas.
5. Aluno pede encerramento e confirma; no vencimento, sistema encerra automaticamente.
6. Sistema persiste resultado único e libera UC-05.

### Alternativas

- Quantidade insuficiente: não iniciar; solicitar ajuste.
- Cancelamento da confirmação: continuar tentativa enquanto houver prazo.
- Atualização ou retorno à página: retomar tentativa e prazo originais.
- Prazo expirado durante ausência: encerrar na primeira verificação, sem aceitar respostas tardias.
- Reenvio de encerramento: devolver resultado já registrado.
- Simulado apenas em PDF: permitir consultar a prova e concluir a atividade para acessar o gabarito, sem gerar nota automática.

**Pós-condição:** Tentativa imutável e corrigida.

**Requisitos:** RF-04, RF-05 · **Regras:** RN-03, RN-04, RN-05, RN-06, RN-08

## UC-05 — Consultar correção comentada

**Ator:** Aluno

**Pré-condições:** Tentativa concluída pertencente ao Aluno.

### Fluxo principal

1. Aluno abre resultado.
2. Sistema apresenta acertos, erros, omissões e percentual.
3. Aluno seleciona uma questão da tentativa.
4. Sistema destaca gabarito em azul e erro marcado em vermelho, apresenta comentário e mantém links oficiais somente quando houver origem identificada.

### Alternativas

- Tentativa aberta: não revelar gabarito.
- Tentativa de outra conta: negar acesso.

**Pós-condição:** Correção consultada sem alterar a tentativa.

**Requisitos:** RF-06 · **Regras:** RN-03, RN-06, RN-07, RN-08

## UC-06 — Consultar desempenho

**Ator:** Aluno

**Pré-condições:** Sessão válida.

### Fluxo principal

1. Aluno abre Meu desempenho.
2. Sistema recupera as tentativas objetivas concluídas do Aluno.
3. Sistema mostra estatísticas de práticas e simulados e o aproveitamento por tema.

### Alternativas

- Sem tentativas concluídas: informar ausência de dados, sem resultados fictícios.

**Pós-condição:** Indicadores pessoais consultados com denominadores visíveis.

**Requisitos:** RF-07 · **Regras:** RN-07, RN-08

## UC-07 — Enviar e acompanhar dúvidas

**Ator:** Aluno

**Pré-condições:** Sessão válida; tentativa identificada para dúvida sobre uma questão.

### Fluxo principal

1. Aluno abre Minhas dúvidas para uma pergunta geral ou Discutir na correção de uma questão.
2. Sistema apresenta o campo de mensagem e, quando aplicável, enunciado, alternativas, resposta marcada, gabarito e comentário.
3. Aluno envia a dúvida; sistema registra autor, data e contexto.
4. Aluno acompanha a resposta do Gestor Acadêmico em Minhas dúvidas; a visualização atualiza a indicação de novidade.

### Alternativas

- Mensagem vazia ou acima do limite: não enviar e indicar o ajuste.
- Dúvida de outro Aluno: não permitir consulta no perfil do Aluno.
- Tentativa antiga sem resposta recuperável: informar indisponibilidade, sem inventar alternativa.

**Pós-condição:** Dúvida registrada e disponível ao Gestor Acadêmico.

**Requisitos:** RF-08 · **Regras:** RN-09

## UC-08 — Gerenciar questões

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico.

### Fluxo principal

1. Gestor Acadêmico abre Banco de questões e aciona Nova questão.
2. Escolhe Questão manual ou questão com origem identificada.
3. Preenche título, tema, enunciado, cinco alternativas, gabarito e observações sobre o gabarito; para origem identificada, informa também ano, curso e links da prova e do gabarito.
4. Confere o conteúdo e publica, ou salva como rascunho.
5. Pode editar ou arquivar a questão; as tentativas já realizadas mantêm sua fotografia.

### Alternativas

- Perfil sem permissão: negar alteração.
- Dados incompletos, alternativas repetidas ou links inválidos: impedir publicação e apontar os ajustes.

**Pós-condição:** Banco atualizado; questões publicadas ficam disponíveis na consulta do Aluno.

**Requisitos:** RF-09 · **Regras:** RN-01, RN-02, RN-03, RN-08

## UC-09 — Responder dúvidas e exportar relatório

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico.

### Fluxo principal

1. Gestor Acadêmico abre Dúvidas dos alunos.
2. Sistema apresenta perguntas e, nas específicas, identificação do simulado, questão, alternativas, gabarito e resposta do Aluno.
3. Gestor Acadêmico envia a resposta; sistema registra data e sinaliza a atualização para o Aluno.
4. Gestor Acadêmico pode acionar Limpar e gerar relatório para baixar a planilha Excel.
5. Após gerar o relatório, sistema solicita confirmação antes de limpar as dúvidas do painel desse Gestor Acadêmico.

### Alternativas

- Sem dúvidas: apresentar estado vazio.
- Resposta vazia ou extensa: impedir envio.
- Limpeza cancelada: conservar painel. Limpeza confirmada: preservar o histórico do Aluno.

**Pós-condição:** Respostas e relatório disponíveis; limpeza depende de confirmação.

**Requisitos:** RF-10 · **Regras:** RN-01, RN-09

## UC-10 — Cadastrar material de estudo

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico.

### Fluxo principal

1. Gestor Acadêmico abre Materiais de estudo e escolhe Novo material.
2. Gestor Acadêmico preenche título, tema e descrição, seleciona o arquivo e a situação e solicita o salvamento.
3. Sistema valida os campos e o anexo, registra a origem do tipo arquivo e salva o material.
4. Se publicado, o item passa a aparecer na biblioteca para o Aluno filtrar por tema e baixar o arquivo.

### Alternativas

- Arquivo ausente, tamanho acima do limite ou formato incompatível, manter o formulário e indicar o ajuste.
- Falha de armazenamento, informar o erro e conservar o formulário para nova tentativa.

**Pós-condição:** Material registrado. A situação publicada disponibiliza o item para UC-11.

**Requisitos:** RF-09 · **Regras:** RN-01, RN-02, RN-10

## UC-11 — Consultar materiais de estudo

**Ator:** Aluno

**Pré-condições:** Biblioteca acessível. A consulta pode retornar uma lista vazia.

### Fluxo principal

1. Aluno abre Materiais de estudo.
2. Sistema apresenta um campo de tema com sugestões extraídas dos materiais publicados.
3. Aluno digita ou escolhe um tema, aplica o filtro e seleciona um material entre os resultados.
4. Aluno baixa o anexo ou abre o endereço externo identificado na ficha.

### Alternativas

- Sem correspondência: mostrar estado vazio e permitir ajustar ou limpar o filtro.
- Se a fonte externa estiver indisponível ou o arquivo não puder ser lido, manter a ficha e permitir voltar à biblioteca.

**Pós-condição:** Material consultado, com sua origem identificada.

**Requisitos:** RF-11 · **Regras:** RN-02, RN-10

## UC-12 — Atualizar e arquivar material de estudo

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico e material existente.

### Fluxo principal

1. Gestor Acadêmico abre a lista de materiais em Materiais de estudo.
2. Gestor Acadêmico edita os metadados, troca o anexo quando necessário ou solicita o arquivamento.
3. Sistema valida e persiste a mudança. Ao arquivar, registra a data e conserva o cadastro e o anexo no histórico da gestão de materiais. O material deixa de aparecer na biblioteca.

### Alternativas

- Na edição sem novo arquivo, preservar o anexo atual ou a referência externa existente.
- Arquivo inválido ou falha de armazenamento, manter o material anterior.

**Pós-condição:** Catálogo atualizado. Materiais arquivados ficam no histórico da gestão de materiais e a consulta mostra somente os publicados.

**Requisitos:** RF-09 · **Regras:** RN-01, RN-02, RN-10

## UC-13 — Excluir material de estudo

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico e material existente.

### Fluxo principal

1. Gestor Acadêmico abre Materiais de estudo e aciona Excluir no item.
2. Sistema explica o efeito da exclusão e solicita confirmação.
3. Gestor Acadêmico confirma.
4. Sistema remove o material e seu anexo, quando houver, e atualiza a lista.

### Alternativas

- Cancelamento mantém o material e o arquivo.
- Falha ao salvar a alteração mantém o material na lista e informa o erro.

**Pós-condição:** Material removido da gestão de materiais e da biblioteca. Outros materiais e tentativas são preservados.

**Requisitos:** RF-09 · **Regras:** RN-01, RN-10

## UC-14 — Gerenciar simulados publicados

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico.

### Fluxo principal

1. Gestor Acadêmico abre Gestão de simulados.
2. Pode selecionar questões do banco ou anexar PDFs de prova e gabarito no formulário de publicação.
3. Para questões autorais, aciona Criar novo simulado e informa primeiro quantidade de questões e duração.
4. Sistema abre os campos de título do simulado e das questões, temas, enunciados, alternativas, gabaritos e comentários.
5. Gestor Acadêmico confere e publica. A lista registra data e hora e disponibiliza o simulado ao Aluno.
6. Gestor Acadêmico pode editar ou excluir um simulado publicado; exclusão exige confirmação.

### Alternativas

- Configuração ou questão inválida: manter formulário e indicar o ajuste.
- PDF inválido ou acima de 15 MB: rejeitar o arquivo. PDFs não exigem questões selecionadas no banco.
- Ao editar, manter a data de publicação e as fotografias de tentativas anteriores.
- Cancelar exclusão: manter simulado.

**Pós-condição:** Simulado publicado, atualizado ou excluído conforme a ação confirmada.

**Requisitos:** RF-13 · **Regras:** RN-01, RN-03, RN-05, RN-08

## UC-15 — Consultar painel acadêmico

**Ator:** Gestor Acadêmico

**Pré-condições:** Sessão válida de Gestor Acadêmico.

### Fluxo principal

1. Gestor Acadêmico abre Painel acadêmico.
2. Sistema agrega tentativas objetivas concluídas das contas de Aluno.
3. Sistema apresenta Alunos participantes, atividades concluídas, aproveitamento geral e por tema.
4. Gestor Acadêmico aciona Exportar Excel e recebe a planilha com Resumo e Por tema, sem modificar os dados.

### Alternativas

- Sem dados: informar ausência de atividades concluídas.
- Sem tentativas: relatório mostra contagens zero e aproveitamento sem dados, sem percentual fictício.

**Pós-condição:** Indicadores consultados sem alterar as tentativas.

**Requisitos:** RF-14 · **Regras:** RN-01, RN-07, RN-08
