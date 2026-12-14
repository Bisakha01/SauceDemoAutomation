class LoginPage {
    constructor(page) {
    this.page=page
    this.baseURL=process.env.BASE_URL
    //locators
    this.usernameInput=page.getByPlaceholder('Username')
    this.passwordInput=page.getByPlaceholder('Password')
    this.loginButton=page.getByRole('button', { name: 'Login' })    
     }

async open(){
//if (!this.baseURL) {
//throw new Error('BASE_URL is not set. Check the .env file or environment.')
//}
console.log(`Opening baseURL :${this.baseURL}`)
await this.page.goto(this.baseURL)
console.log('Landing page successfuly opened')

}
async login(username, password){
    await this.usernameInput.fill(username)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
}

  }

  module.exports = { LoginPage }