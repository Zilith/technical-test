import { useNavigate } from "react-router-dom"
import { ProductForm } from "../components/ProductForm"
import { productApi } from "../api/products"

export const FormPages = () => {
  const navigate = useNavigate();

  const handleSave = async (formData) => {
    try {
      const productData = {
        name: formData.name,
        descr: formData.descr,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      const response = await productApi.createProduct(productData);
      alert(response.message || 'Producto creado exitosamente');
      navigate('/');
    } catch (error) {
      alert(error.message);
      console.error(error);
    }
  }

  const handleCancel = () => {
    navigate('/');
  }

  return (
    <>
      <ProductForm 
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </>
  )
}