import { expect, test } from '../fixtures/test-fixtures';

// CP-04
test('CP-04: agrega tres unidades y confirma el carrito', async ({
  cartPage,
  productPage,
}) => {
  await cartPage.clear();
  await productPage.open('Combination Pliers');
  await productPage.setQuantity(3);
  await productPage.addToCart();

  await expect(cartPage.cartIndicator()).toContainText('3');
  await cartPage.open();

  const productRow = cartPage.rowFor('Combination Pliers');
  await expect(productRow.getByRole('spinbutton')).toHaveValue('3');
  await expect(productRow.getByRole('cell').nth(3)).toHaveText('$42.45');
});

// CP-07
test('CP-07: muestra subtotales y total correctos para varios productos', async ({
  cartPage,
  productPage,
}) => {
  await cartPage.clear();

  await productPage.open('Combination Pliers');
  await productPage.setQuantity(3);
  await productPage.addToCart();

  await productPage.open('Pliers');
  await productPage.setQuantity(2);
  await productPage.addToCart();

  await cartPage.open();

  await expect(
    cartPage.rowFor('Combination Pliers').getByRole('cell').nth(3),
  ).toHaveText('$42.45');
  await expect(cartPage.rowFor('Pliers').getByRole('cell').nth(3)).toHaveText(
    '$24.02',
  );
  await expect(cartPage.totalRow()).toContainText('$66.47');
});
