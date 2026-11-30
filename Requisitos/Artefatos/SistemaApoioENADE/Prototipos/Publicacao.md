# Publicação do protótipo e do pitch

| Conteúdo | Endereço público |
| --- | --- |
| Protótipo | [Espaço de estudo ENADE](https://enade-grupo2-previa.netlify.app/) |
| Pitch HTML | [Apresentação](https://enade-grupo2-previa.netlify.app/pitch/) |
| Pitch PDF | [Slides](https://enade-grupo2-previa.netlify.app/pitch/Pitch-ENADE.pdf) |

O site chama-se **enade-grupo2-previa**. Apesar do nome do endereço, os arquivos são mantidos no [repositório oficial do grupo](https://github.com/SamirMaia91/requisitos-20262--grupo2).

## Preparar

Na raiz do repositório, execute:

```sh
node scripts/build-netlify.mjs
```

O comando verifica os arquivos e cria **dist/** com o protótipo na raiz e o pitch em **pitch/**. A apresentação utiliza fontes e recursos da própria distribuição. Publicar somente a pasta Prototipos deixaria o caminho /pitch/ indisponível.

## Publicar e conferir

Publique o conteúdo completo de dist/ no site existente. Se usar ZIP, index.html deve ficar na raiz do arquivo, sem uma pasta externa envolvendo a distribuição.

Depois da publicação, confira protótipo, pitch, PDF, cadastro, login, recursos visuais e downloads pelos endereços acima. Quem abre o site não precisa de login no Netlify; somente as contas de Aluno e Gestor Acadêmico pertencem ao fluxo demonstrado.

Credenciais e autorizações de hospedagem não fazem parte do repositório.
