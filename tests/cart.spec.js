const {test,expect}=require('@playwright/text')
const{LoginPage}=require('../page/LoginPage')
const {Inventory}=require('../page/Inventory')
const {CartPage}=require('../page/CartPage')
const constants = require('../data/constants')


let loginPage
let inventory
let cart


test.beforeEach() (async({page})=>{
    loginPage = new LoginPage(page)
    inventory = new Inventory(page)
    cart = new CartPage(page)
    await loginPage.open()
    await loginPage.login(users.standardUser.Username, users.standardUser.Password)

})

test('added product appeared correctly in the cart',async({page})=>{
inventory.addProduct(constants.text.sauceLabBackPackText)  
inventory.addProduct(constants.text.sauceLabBikeLightText)
await this.cart.goToCart()
await expect(page).toHaveURL(constants.urls.cart)
const itemNames = await this.cart.getAllCartNames()
expect(itemNames).toequal([constants.text.sauceLabBackPackText,constants.text.sauceLabBikeLightText])


test('product can be removed from the cart',async({page})=>{
inventory.addProduct(constants.text.sauceLabBackPackText)  
inventory.addProduct(constants.text.sauceLabBikeLightText)
await this.cart.goToCart()
await cart.removeProduct(sauceLabBackPackText)
const count = await cart.getCartItemCount()
expect(count).toBe(1)
const remainingItemNames = await cart.getAllCartNames()
expect(remainingItemNames).toEqual(sauceLabBikeLightText)
})

test('add a product to cart and proceed to checkout',async({page})=>{
inventory.addProduct(constants.text.sauceLabBackPackText)  
inventory.addProduct(constants.text.sauceLabBikeLightText)
await this.cart.goToCart()
cart.clickOnCheckout()
cart.fillInformation(constants.checkoutData.firstName,constants.checkoutData.lastName,constants.checkoutData.postalCode)



})



})