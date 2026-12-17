const {test, expect} = require('@playwright/test');

test('Locate Multiple Elemnts', async ({page}) => {

    await page.goto('https://demoblaze.com/')

    /*const Links = await page.$$('a');

    for(const Link of Links)

        {

           const linktext = await Link.textContent();
           console.log(linktext);

        }
*/

const products = await page.$$("//div[@id='tbodyid']//div/h4/a")


for(const product of products)
{
    const productName = await product.textContent();
    
    console.log(productName)


}

})