const {test,expect}=require('@playwright/text')
const{LoginPage}=require('../page/LoginPage')
const {inventory}=require('../page/Inventory')
const constants = require('../data/constants')

let loginPage
let inventory

test.beforeEach() (async({page})=>{
loginPage = new LoginPage(page)
inventory = new Inventory(page)
await loginPage.open()
})
test('Cart badge update when adding product',async({page})=>{
inventory.addProduct(constants.text.sauceLabBackPackText)  
inventory.addProduct(constants.text.sauceLabBikeLightText)
const cartCount = await inventory.getCartCount()
expect(cartCount).toBe(2)
})

test('Products can be sorted by price low to high',async({page})=>{
inventory.sortBy(constants.sortOptions.priceLowToHigh)
const prices = await inventory.getAllProductPrices()
const sortedPrices = [...prices].sort((a,b)=>a-b)
expect(prices).toEqual(sortedPrices)
})
