import { Given, When, Then, After } from "@wdio/cucumber-framework"
import ProductPage from "../../pages/products.page"
import ProductDetailPage from "../../pages/product_details.page"
import CartPage from "../../pages/cart.page"

After(async () => {
    // await driver.reloadSession()
    // await driver.pause(1000)
    // Finaliza o teste que estava em andamento
    await driver.terminateApp('com.saucelabs.mydemoapp.android');
    // Deixa pronto para rodar o próximo
    await driver.activateApp('com.saucelabs.mydemoapp.android');
})

Given("que estou na tela de Produtos", async() => {
    await driver.pause(1000) // uma pausa para aguardar carregar a tela
    // await expect(ProductPage.logo).toBeDisplayed() // está sendo exibido
    // await expect(ProductPage.titulo_secao).toBeDisplayed()
    // await expect(ProductPage.titulo_secao).toHaveText('Products')
    // Estava .titulo_produto ao invés de .titulo_secao

})

When("na {string} seleciono o produto na posicao {string}", async(rolagem1, index1) => {
    await ProductPage.arrasta_para_cima(rolagem1)
    await ProductPage.clicar_no_produto(index1)
})

Then("verifico o {string} e o {string}", async(produto1, preco1) => {
    await expect(ProductDetailPage.titulo_produto).toHaveText(produto1)
    await expect(ProductDetailPage.preco_produto).toHaveText(preco1)
})

When("adiciono o produto no carrinho", async() => {
    await ProductDetailPage.arrasta_para_cima(1)
    await ProductDetailPage.botao_adicionar_no_carrinho.click()
})

Then("exibe o numero 1 no icone do carrinho", async() => {
    await expect(ProductDetailPage.icone_carrinho).toHaveText('1')
})

When("clico no menu hamburger", async() => {
    await ProductDetailPage.menu_hamburger.click()
})

Then("clico em catalog", async() => {
    await ProductDetailPage.catalog.click()
})

Then("retorno para a tela de produtos", async() => {
    await driver.pause(1000)
})

When("na {string} seleciono outro produto na posicao {string}", async(rolagem2, index2) => {
    await ProductPage.arrasta_para_cima(rolagem2)
    await ProductPage.clicar_no_produto(index2)
})

Then("verifico o outro produto {string} e o {string}", async(produto2, preco2) => {
    await expect(ProductDetailPage.titulo_produto).toHaveText(produto2)
    await expect(ProductDetailPage.preco_produto).toHaveText(preco2)
})

When("adiciono o outro produto {string} no carrinho", async(produto2) => {
    await ProductDetailPage.arrasta_para_cima(1)
    await ProductDetailPage.botao_adicionar_no_carrinho.click()
})

Then("exibe o numero 2 no icone do carrinho", async() => {
    await expect(ProductDetailPage.icone_carrinho).toHaveText('2')
})

When("clico no carrinho", async() => {
    await ProductDetailPage.icone_carrinho.click()
})

Then("verifico o {string} e o {string} no carrinho", async(totalItens, precoTotal) => {
    await expect(CartPage.total_itens).toHaveText(totalItens)
    await expect(CartPage.preco_total).toHaveText(precoTotal)
})