import { useLocation, useNavigate } from "react-router-dom";
import { ProductForm } from "../components/ProductForm.jsx";
import { productApi } from "../api/products.js";

export const EditProductPages = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  const handleSave = async (formData) => {
    if (!product?.id) {
      alert("No se encontró el ID del producto");
      return;
    }

    const productData = {
      name: formData.name,
      descr: formData.descr,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    try {
      const response = await productApi.updateProduct(product.id, productData);
      alert(response.message || "Producto actualizado exitosamente");
      navigate("/");
    } catch (error) {
      alert(error.message);
      console.error(error);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <>
      <ProductForm
        product={product}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </>
  );
};