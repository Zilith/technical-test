let products = []

exports.getAll = () => {
    return products
}

exports.createProduct = (data) => {
    const { name, descr, price } = data;
    const newProduct = {
        id: products.length + 1,
        name,
        descr,
        price,
        creationDate: new Date()
    };
    products.push(newProduct);
    return newProduct;
}

exports.updateProduct = (id, data) => {
    const product = products.find(p => p.id === Number(id));

    if (product) {
        const { name, descr, price } = data;
        product.name = name
        product.descr = descr
        product.price = price
    } else {
        throw new Error("Product not found");
    }
}

exports.deleteProduct = (id) => {
    const idx = products.findIndex(p => p.id === Number(id));

    if (idx === -1) {
        throw new Error("Product not found");
    } else {
        products.splice(idx, 1)
    }
}

exports.getProductById = (id) => {
    const product = products.find(p => p.id === Number(id));

    if (product) {
        return product;
    } else {
        throw new Error("Product not found");
    }
}