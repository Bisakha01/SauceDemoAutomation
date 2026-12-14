const{test,expect,request}=require('@playwright/test');
const loginPayLoad = {userEmail: "bisakha.pati@gmail.com", userPassword: "Abc@1234"}
let token
test.beforeAll( async ()=>
 {

const apiContext = await request.newContext()
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data: loginPayLoad
    }
)
expect(loginResponse.ok()).toBeTruthy()
const loginResponseJson = await loginResponse.json()
token = loginResponseJson.token
console.log(token)
})

test.beforeEach( ()=>{
    
})

test('Client app login',async({page})=>{
page.addInitScript(value=>{
    window.localStorage.setItem('token',value)
},token)
await page.goto("https://rahulshettyacademy.com/client")
})
