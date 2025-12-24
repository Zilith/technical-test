class Product {
    constructor(id, name, descr, price, stock, creationDate) {
        this.id = id;
        this.name = name;
        this.descr = descr;
        this.price = price;
        this.stock = stock
        this.creationDate = creationDate;
    }
}

module.exports = Product;