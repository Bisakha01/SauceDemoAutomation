const{test,expect}=require('@playwright/test');
const{LoginPage} = require('../page/LoginPage')
const users = require('../data/users')
const constants = require('../data/constants')

let loginPage

test.beforeEach(async ({page})=>{
loginPage = new LoginPage(page)
await loginPage.open()
})
//test case 1 : Login scenario
test('user can login with valid credentials', async ({ page }) => {

await loginPage.login(users.standardUser.Username, users.standardUser.Password)
//await expect(page).toHaveURL(constants.urls.inventory)
await expect(page).toHaveURL(/\/inventory\.html$/)
await expect(page.locator('.title')).toHaveText(constants.text.productTitle)

})