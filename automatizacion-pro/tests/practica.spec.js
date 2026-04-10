import { test, expect } from '@playwright/test';

// Definimos nuestras constantes (Variables que no cambian)
const USUARIO = 'standard_user';
const PASSWORD = 'secret_sauce';
const NOMBRE = 'Ivanna';
const APELLIDO = 'QA';
const CP = '12345';

//dentro de test.beforeEach para que empiece automaticamente desde el login
test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
                await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page.locator('.title')).toHaveText('Products');
});

//test 3: selector que no existe (simulams un cambio en el codigo de la web)
//test('login con boton roto',async( {page}) =>{
  //      await page.locator('#use-name').fill('standard_user');
    //    await page.locator('#password').fill('secret_sauce');
        //Aqui el error: invente un ID que no existe en SauceDemo
      //  await page.locator('#boton-inexistente').click();
//});


// probare solo esta prueba 
        test('Comprar la mochila exitosamente', async ({ page }) => {
        //2. agregar la mochila al carrito  (usamos el id especifico de la mochila)
        await page.locator('#add-to-cart-sauce-labs-backpack').click();
        //3. ir al carrito
        //usamos la clase del contenedor del carrito 
        await page.locator('.shopping_cart_link').click();
        //4. verificaciones(ASSERTS)
        //estamos en la pagina del carrito?
        await expect(page.locator('.title')).toHaveText('Your Cart');
        //la mochila que agregamos en la correcta?
        await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
        //el  oton de checkout es visible?
        await expect(page.locator('#checkout')).toBeVisible();
        //iniciar el checkout 
        await page.locator ('#checkout').click();
        //6.completar el formulario de informacion 
        //aqui usamos las variables creadas o textos directos 
        await page.locator('#first-name').fill(NOMBRE);
                await page.locator('#last-name').fill(APELLIDO);
                await page.locator('#postal-code').fill(CP);
// 7. Continuar al resumen
                await page.locator('#continue').click();
  // 8. Finalizar la compra
                await page.locator('#finish').click();
  // 9. Verificar el mensaje de éxito final
                await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
 // 10. Tomar captura de pantalla de la victoria
      //  await page.screenshot({ path: 'evidencia-compra.png' });
});

//prueba logout 
        test('Salir de la pagina exitosamente', async ({ page }) => {
                await page.locator('#react-burger-menu-btn').click();
                        await page.locator('#logout_sidebar_link').waitFor();
                await page.locator('#logout_sidebar_link').click();

                await expect(page.locator('#login-button')).toBeVisible();
        });
//validacion de precios 
test('Validar precio de la Bolt T-Shirt', async ({ page }) => {
        await expect(page.locator('.inventory_item').filter({ hasText:'Sauce Labs Bolt T-Shirt' }).locator('.inventory_item_price')).toHaveText('$15.99')
        await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
        await page.locator('.shopping_cart_link').click(); 
await expect(page.locator('.inventory_item_price')).toHaveText('$15.99');

} )               

test('Validar precio mas bajo', async ({ page }) => {
        await page.locator('.product_sort_container').selectOption('lohi')
        await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Onesie');
        await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');

} )               
test.only('checkout completo', async ({ page }) => {
        await page.locator('#add-to-cart-sauce-labs-backpack').click();
        await page.locator('.shopping_cart_link').click();
        await page.locator('#page_wrapper').waitFor();
        await page.locator('#checkout').click();
        await page.locator('#first-name').fill(NOMBRE);
                await page.locator('#last-name').fill(APELLIDO);
        await page.locator('#postal-code').fill(CP);
        await page.locator('#continue'). click()
                await expect(page.locator('.summary_total_label')).toHaveText('Total: $32.39');
} )               



