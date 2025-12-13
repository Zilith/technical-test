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
    console.log("Este es el indice que encontre: ", product)

    if(product)
    {
        const { name, descr, price } = data;
        product.name = name
        product.descr = descr
        product.price = price
    } else {
        throw new Error("Product not found");
    }
}