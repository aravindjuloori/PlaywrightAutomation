/*

page.getByRole()- to locate by explicit and implicit accessibility attributes.
page.getByAltText() -to locate an element, usually image, by its text alternative.
page.getByText() -to locate by text content.
page.getByLabel() -to locate a form control by associated label's text.
page.getByTitle() -to locate an element by its title attribute.
page.getByPlaceHolder() -to locate an input by placeholder.
page.getByTestId()-to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import{test,expect,Locator} from "@playwright/test"

test.beforeEach("Playwright Locators",async({page})=>{

  // await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app");
  await page.goto("http://127.0.0.1:5500/apps/pw-locators-demo-app.html");
})

//page.getByRole()
test("Playwright Locator getByRole",async({page})=>{

  const projectsLink:Locator=page.getByRole("link",{name:"Projects"});
  await expect(projectsLink).toBeVisible();
  
  const signinBtn:Locator=page.getByRole("button",{name:"Sign In"});
  await expect(signinBtn).toBeVisible();
  await signinBtn.click();

})

//getByText  -- It will be used for the non-interactive elements
test("Playwright locator getByText",async({page})=>{
  //  const welcomeText=page.getByText("Welcome, John! 👋");
  const welcomeText=page.getByText("Welcome, John! 👋",{exact:true});
//  const welcomeText=page.getByText("Welcome, John 👋",{exact:false});
  // const welcomeText=page.getByText(/welcome,[A-Za-z]+$/i);
await expect(welcomeText).toBeVisible();

})

//getByLabel -- locating input using label
test("Playwright Locator getByLabel",async({page})=>{
       const emailField= page.getByLabel("Email Address");
     await expect(emailField).toBeVisible();
     await emailField.fill("Aravind.juloori@gmail.com");

     await page.waitForTimeout(3000);
})



//page.getByPlaceholder() -- locating the input fields if we dont have the label
test("Playwright Locators getByPlaceholder",async ({page})=>{
  
     const searchInput=page.getByPlaceholder("Search tests...");
     await expect(searchInput).toBeVisible();
     await searchInput.fill("Locators practise");
})




 // 5) getByAltText() - Locate an image by its alt attribute text
  //identifies images (and similar elements) based on the alt attribute.
  // Use this locator when your element supports alt text such as img and area elements.

test("Playwright Locators getByAltText",async ({page})=>{
    await expect(page.getByAltText("Playwright logo")).toBeVisible();
})


  // 6) getByTitle() - Locate an element using its title attribute
  // When to use: When your element has a meaningful title attribute.
 test("Playwright Locators getByTitle",async ({page})=>{
  
    
     const totalrunsbox=page.getByTitle("Total test runs");
    await expect(totalrunsbox).toBeVisible();
    await expect(totalrunsbox).toHaveText('4,821Total Runs');
    await expect(totalrunsbox).toContainText('4,821');
    
})

 // 7) getByTestId() - Locate elements using the data-testid attribute
  //Locate an element based on its data-testid attribute (other attributes can be configured)
  // When to use: When text or role-based locators are unstable or not suitable.

test("Playwright Locators getByTestId",async ({page})=>{
      
     const proPlanButton= page.getByTestId('add-to-cart-pro');
    await expect(proPlanButton).toBeVisible();
    await proPlanButton.click();
    
    const searchButton=page.getByTestId('search-button');
     await expect(searchButton).toBeVisible();
     await searchButton.click();
})