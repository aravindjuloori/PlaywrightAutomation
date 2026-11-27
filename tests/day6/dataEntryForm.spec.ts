import{test,expect} from "@playwright/test"

const pageurl="https://sdetqa.vercel.app/autoplay";

test.describe("Data Entry validation",()=>{

test.beforeEach(async({page})=>{

  await page.goto(pageurl);
  await expect(page.getByText("AutoPlay")).toBeVisible();
})  


//1.Page Load Validation

test("1.Page Load Validation",async({page})=>{

  await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
  await expect(page.getByText("AutoPlay")).toBeVisible();
})


//  2. Input Fields Validation

test("2.Input Fields Validation",async({page})=>{

  const nameField=page.getByLabel("Full name");
  const emailField=page.getByLabel("Email");
  const phoneField=page.getByLabel("Phone");
  const addressField=page.getByLabel("Address");

  //Validate Name field is visible and enabled
  await expect(nameField).toBeVisible();
  await expect(nameField).toBeEnabled();

 //check maxlength attribute for the full name field
  await expect(nameField).toHaveAttribute("maxlength","15");

    //Enter and verify the fullname value
    await nameField.fill("John Canedy");
    const enteredText:string=await nameField.inputValue();
    console.log("Entered Text is : ", enteredText);
    await expect(nameField).toHaveValue("John Canedy");

   
   //Locate email field is visible and enter the value
    await expect(emailField).toBeVisible();
    await emailField.fill("tester@example.com");
    await expect(emailField).toHaveValue("tester@example.com");

    
   //Locate phone field is visible and enter the phone number
    await expect(phoneField).toBeVisible();
    await phoneField.fill("+91 1234567898");
    await expect(phoneField).toHaveValue("+91 1234567898");

    //Locate address filed and accept multi line text

    await expect(addressField).toBeVisible();
    await addressField.fill("123 xyz lane \n NewDelhi India")
    await expect(addressField).toHaveValue("123 xyz lane \n NewDelhi India")
    await page.waitForTimeout(5000);
})
    //3.Gender Radio button validation

  test("3.Radio Button validation",async({page})=>{
    //Locate Male & Female radio buttons Both should be visible
       const maleRadio=page.getByLabel("Male",{exact:true});
       const femaleRadio=page.getByLabel("Female",{exact:true});
      //to validated the radio button is visible 
      await expect(maleRadio).toBeVisible();
      await expect(femaleRadio).toBeVisible();

      await femaleRadio.check();  // this is check the female radio button

      await expect(femaleRadio).toBeChecked();
      await expect(maleRadio).not.toBeChecked()
       await page.waitForTimeout(5000);
  })

test.only("4.Checkboxes validation",async({page})=>{

   //1.Select Sun checkbox
      /* const sundaycheckbox=page.getByLabel("Sun");
      // await sundaycheckbox.check();// this will select checkbox 
      await sundaycheckbox.setChecked(true);// this will select checkbox
      await expect(sundaycheckbox).toBeChecked();
      await sundaycheckbox.setChecked(false);
      await expect(sundaycheckbox).not.toBeChecked(); 
      await page.waitForTimeout(5000); */

     //2.Select all the checkboxes

      const alldays:string[]=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

       //with Map
     const allcheckboxes=  alldays.map((day)=>{
        return page.getByLabel(day);
       })

    /* for(const checkbox of allcheckboxes){
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    } */

      //without using map
      /* for(const day of alldays){
        const checkbox=page.getByLabel(day);
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      } */

    //uncheck last 3 checkboxes
     /*  for(const day of ['Fri','Sat','Sun']){
        const checkbox=page.getByLabel(day);
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
      } */

     //Toggle all checkboxes  checked-->unchecked,unchecked-->checked

    /*  for(const day of alldays){
      const checkbox=page.getByLabel(day);

      if(await page.getByLabel(day).isChecked()){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
      }
      else{
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      }
     } */
      //select the checkboxes based on index

    /*   const indexes:number[]=[1,3,6];

      for(const i of indexes){
        await allcheckboxes[i].check();
        await expect(allcheckboxes[i]).toBeChecked();
      } */
      //Select checkbox based on the label
      const fridaycheckbox=page.getByLabel("Fri");
      await fridaycheckbox.check();
      await expect(fridaycheckbox).toBeChecked();
      
    await page.waitForTimeout(5000);
})

})