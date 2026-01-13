Feature: Fluxo de Compra

    Scenario Outline: Comprar um produto com sucesso
        Given que estou na tela de Produtos
        When na "<rolagem1>" seleciono o produto na posicao "<index1>"
        Then verifico o "<produto1>" e o "<preco1>"
        When adiciono o produto no carrinho
        Then exibe o numero 1 no icone do carrinho
        When clico no menu hamburger
        Then clico em catalog
        Then retorno para a tela de produtos
        When na "<rolagem2>" seleciono outro produto na posicao "<index2>"
        Then verifico o outro produto "<produto2>" e o "<preco2>"
        When adiciono o outro produto "<produto2>" no carrinho
        Then exibe o numero 2 no icone do carrinho
        When clico no carrinho
        Then verifico o "<totalItens>" e o "<precoTotal>" no carrinho

        Examples:
        | produto1            | preco1 | rolagem1 | index1 | produto2 | preco2 | rolagem2 | index2 | totalItens | precoTotal |
        | Sauce Labs Backpack | $ 29.99| 0        | 0      | Sauce Labs Backpack (yellow)  | $ 29.99 | 1       | 1      | 2 Items        | $ 59.98 |