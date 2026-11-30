# Scripts do projeto

Execute na raiz do repositório com Node.js disponível.

| Comando | Função |
| --- | --- |
| `node scripts/check.mjs` | Verifica referências, vínculos do catálogo, diagramas e regras da lógica do protótipo. |
| `node scripts/build-content.mjs` | Gera content.js a partir de content.json para abertura local sem servidor. |
| `node scripts/build-netlify.mjs` | Verifica o projeto e prepara dist/ para publicação, incluindo o pitch. |
| `node scripts/package-prototype.mjs <destino>` | Copia os arquivos públicos para um diretório separado. |

Edite as fontes em Requisitos/Artefatos/SistemaApoioENADE/Prototipos e Pitch. A pasta dist é gerada e não deve ser versionada. O protótipo fica na raiz da distribuição e o pitch em /pitch/.

O verificador não substitui a execução dos fluxos no navegador. Antes de publicar, confira cadastro, login, criação e execução de simulados, filtros, dúvidas, downloads, relatórios Excel e navegação em diferentes larguras.

[Início](../README.md) · [Publicação](../Requisitos/Artefatos/SistemaApoioENADE/Prototipos/Publicacao.md)
