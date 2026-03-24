import Cart from "../service/Cart";

test('amount without discount', () => {
    const cart = new Cart();
    cart.add({ id: 1, name:'book', price: 500 });
    cart.add({ id: 2, name:'album', price: 350 });
    expect(cart.getTotalPriceWithoutDiscount()).toBe(850);
});

test('discounted amount', () => {
    const cart = new Cart();
    cart.add({ id: 1, name: 'book', price: 500 });
    cart.add({ id: 2, name: 'album', price: 350 });
    expect(cart.getTotalPriceWithDiscount(10)).toBe(765);
});

test('delete product', () => {
    const cart = new Cart();
    cart.add({ id: 1, name: 'book', price: 500 });
    cart.add({ id: 2, name: 'album', price: 350 });


    const result = cart.removeItemById(1);
    expect(result).toBe(true);
    expect(cart.getAll().length).toBe(1);
});

test('delete non-existent product', () => {
    const cart = new Cart();
    cart.add({ id: 1, name: 'book', price: 500 });
    expect(cart.removeItemById(999)).toBe(false);
});

test('discounted product', () => {
    const cart = new Cart();
    cart.add({ id: 1, name: 'book', price: 500 });
    expect(cart.getTotalPriceWithDiscount(0)).toBe(500);
    expect(cart.getTotalPriceWithDiscount(100)).toBe(0);
});