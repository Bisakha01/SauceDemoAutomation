class Inventory {
    constructor(page) {
        this.page = page
        this.InventoryItems = page.locator('[data-test="inventory_item"]')
        this.cartBadge = page.locator('.shopping_cart_badge')
        this.sortDropdown = page.locator('[data-test="product_sort_container"]')
        this.ItemPrices = page.locator('.inventory_item_price')
    }

    getProductCard(productName) {
        return this.InventoryItems.filter({ hasText: productName })
    }

    async addProduct(productName) {
        const product = this.getProductCard(productName)
        await product.getByRole('button', { name: 'Add to cart' }).click()
    }

    async getCartCount() {
        const hasBadge = await this.cartBadge.count()
        if (hasBadge === 0) return 0
        return parseInt(await this.cartBadge.textContent(), 10)
    }

    async sortBy(optionValue) {
        await this.sortDropdown.selectOption(optionValue)
    }
   async getAllProductPrices() {{
    const priceTexts= await this.ItemPrices.allTextContents()
    return priceTexts.map((p) => parseFloat(p.replace('$', '')))

   }


   }

}

module.exports = { Inventory }

