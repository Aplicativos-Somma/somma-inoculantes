# Como adicionar, editar ou remover um inoculante

Toda a base de produtos fica no arquivo `data/produtos.json`.
Você pode editar esse arquivo direto pelo site do GitHub (não precisa
instalar nada nem saber programar) — é só abrir, mudar o texto e salvar.

## Formato de cada produto

Cada produto é um bloco assim:

```json
{
  "nome": "Nome do Produto (Marca)",
  "homofermentativo": {
    "concentracao": 60000000000,
    "composicao": "Lactobacillus plantarum + Enterococcus faecium"
  },
  "heterofermentativo": {
    "concentracao": 40000000000,
    "composicao": "Lactobacillus buchneri"
  }
}
```

- **nome**: aparece no menu suspenso do app, exatamente como está escrito aqui.
- **homofermentativo** e **heterofermentativo**: cada um tem a concentração
  (em UFC/g) e a composição (texto livre). Se o produto só existe numa das
  duas categorias, apague o bloco da categoria que não existe (veja o
  exemplo do SiloVaxx Ultra, mais abaixo, que só tem heterofermentativo).

## ➕ Para ADICIONAR um produto novo

1. No GitHub, abra o arquivo `data/produtos.json` e clique no ícone de lápis (editar).
2. Encontre o **primeiro produto da lista** (logo depois do `[` inicial) e
   copie o bloco inteiro dele, de `{` até `},` (incluindo a vírgula no final).
3. Cole essa cópia logo abaixo, ainda dentro dos colchetes `[ ]`.
4. Troque o nome e os valores pelos do produto novo.
5. Confira se ficou uma vírgula `,` separando cada produto do próximo,
   e que o **último** produto da lista não tem vírgula depois do `}`.
6. Role até o fim da página e clique em "Commit changes...".

## ✏️ Para EDITAR um produto existente

1. Localize o produto pelo nome (Ctrl+F ajuda a achar rápido).
2. Troque só o número da concentração ou o texto da composição.
3. Não mexa nas aspas `"` nem nos dois pontos `:` — só troque o que
   está escrito entre aspas ou o número.
4. Salve com "Commit changes...".

## ➖ Para REMOVER um produto

1. Localize o bloco inteiro do produto (de `{` até `}` correspondente, com a vírgula).
2. Apague o bloco inteiro.
3. Confira se a lista continua com vírgulas certinhas entre os produtos
   que sobraram (o último item da lista não deve ter vírgula no final).
4. Salve com "Commit changes...".

## ⚠️ Erros comuns

- **Vírgula sobrando ou faltando**: é o erro mais comum. Cada produto,
  exceto o último da lista, termina com `},` (chave fechando + vírgula).
  O último produto termina só com `}` (sem vírgula).
- **Aspas esquecidas**: nome e composição sempre ficam entre aspas duplas `" "`.
  Números de concentração NÃO ficam entre aspas.
- **Se o site "quebrar" depois de uma edição**: quase sempre é vírgula ou aspas.
  Pode voltar pro texto de antes usando o histórico de versões do GitHub
  (aba "History" do arquivo) e tentar de novo com calma.

## 💡 Dica

Se tiver qualquer dúvida ou não se sentir seguro editando direto,
é só me mandar o texto pronto do produto novo (nome, concentração e
composição de cada categoria) que eu preparo o bloco certinho pra você
só colar.
