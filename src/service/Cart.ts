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
        let total = 0;
        for (const item of this.items) {
            total += item.price;
        }

        return total;
    }

    getTotalPriceWithDiscount(discountPercent: number): number {
        const total = this.getTotalPriceWithoutDiscount();
        return total - (total * discountPercent / 100);
    }

    removeItemById(id: number): boolean {
        const i = this.items.findIndex(item => item.id === id);
        if (i !== -1) {
            this.items.splice(i, 1);
            return true;
        }

        return false;
    }
}