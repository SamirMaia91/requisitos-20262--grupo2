# Regras de negócio

> Versão 3.0 · 30/11/2026 · Grupo 2

## RN-01 — Perfis e autorização

Existem somente Aluno e Gestor Acadêmico. O Aluno estuda e acessa seus resultados e dúvidas; o Gestor Acadêmico publica conteúdo, responde dúvidas e acompanha indicadores agregados. O protótipo permite escolher o perfil no cadastro; autenticação e atribuição institucional de permissões dependeriam de um serviço de produção. Curso é obrigatório apenas no cadastro do Aluno e aparece somente para consulta em Minha conta.

## RN-02 — Identificação e proveniência

Toda questão possui título, tema, enunciado e identificação interna. A questão manual é autoral; a questão de origem identificada também registra ano, curso e links HTTPS da prova e do gabarito. Componente e número original não são campos do formulário. Metadados históricos das questões de referência são preservados. Material possui título, tema, descrição, situação e anexo ou referência HTTPS já cadastrada.

## RN-03 — Publicação de questões

Questões objetivas publicadas têm cinco alternativas distintas, um gabarito e comentário revisado. Origem externa exige links HTTPS da prova e do gabarito. Questões autorais não exigem esses links. Anexar um PDF não converte suas páginas em questões corrigidas automaticamente.

## RN-04 — Respostas

Uma tentativa mantém no máximo uma alternativa por questão; em simulado aberto ela pode ser alterada. Questão sem resposta é omissão.

## RN-05 — Prazo do simulado

Duração inteira de 1 a 240 minutos definida antes de iniciar. O prazo absoluto não se reinicia ao atualizar a página. Em produção, o relógio do servidor é a autoridade.

## RN-06 — Encerramento

Encerramento manual confirmado ou expiração tornam a tentativa imutável e liberam o gabarito. A operação é idempotente.

## RN-07 — Cálculo do desempenho

Cada acerto vale 1; erro e omissão valem 0. Percentual = 100 × acertos / quantidade de questões elegíveis da tentativa, arredondado para uma casa decimal. Sem denominador, exibir ausência de dados. Não equivale à nota oficial do ENADE.

## RN-08 — Histórico e privacidade

Somente tentativas concluídas compõem estatísticas. O Aluno consulta seu histórico e suas dúvidas. O Gestor Acadêmico consulta indicadores agregados e o contexto anexado às dúvidas recebidas. Edições de questões e simulados preservam as fotografias de tentativas anteriores.

## RN-09 — Dúvidas e respostas

Mensagens têm de 1 a 2000 caracteres e são exibidas como texto. Uma dúvida específica preserva questão, alternativas, gabarito, comentário e resposta marcada, quando disponível na tentativa. Novas publicações e respostas geram indicadores nas áreas pertinentes; a leitura remove a indicação para aquele perfil. Exportar dúvidas gera Excel; a limpeza posterior exige confirmação e preserva o histórico do Aluno.

## RN-10 — Materiais e arquivamento

O catálogo mostra apenas materiais publicados. Novos materiais são cadastrados por anexo e as referências externas existentes usam HTTPS. O protótipo mantém os anexos no navegador. Arquivar uma questão preserva o histórico de tentativas. Arquivar um material retira-o da biblioteca e mantém no histórico da gestão de materiais o cadastro, a origem e a data do arquivamento. O grupo deve usar arquivos próprios ou autorizados para o uso pretendido. A exclusão de material exige confirmação e remove o registro e o arquivo associado.

## RN-11 — Senha e exclusão da conta

A mudança de senha exige senha atual válida e uma nova senha diferente da atual, com confirmação coincidente. Após gravar a nova credencial, o sistema encerra a sessão e exibe o login com um aviso de sucesso e botão OK. A senha anterior deixa de autenticar. Erros de validação ou gravação preservam a senha e a sessão anteriores. Essas regras se aplicam ao Aluno e ao Gestor Acadêmico. A exclusão da própria conta exige confirmação e encerra sua sessão; o cancelamento mantém os dados. Os efeitos são restritos ao armazenamento do protótipo no navegador. Não existe ação pública de apagar todas as contas.
