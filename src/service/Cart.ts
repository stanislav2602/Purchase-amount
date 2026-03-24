import Buyable from "../domain/Buyable";

export default class Cart {
    private items: Buyable[] = [];

    add(item: Buyable): void {
        this.items.push(item);
    }

    getAll(): Buyable[] {
        return [...this.items];
    }

    getTotalPriceWithoutDiscount(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    getTotalPriceWithDiscount(discountPercent: number): number {
        const total = this.getTotalPriceWithoutDiscount();
        return total - (total * discountPercent / 100);
    }

    removeItemById(id: number): boolean {
        const initLenght = this.items.length;
        this.items = this.items.filter(item => item.id !== id);
        return this.items.length !== initLenght
    }
}