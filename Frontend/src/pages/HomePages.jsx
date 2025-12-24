import { useNavigate } from "react-router-dom";
import { ProductList } from "../components/ProductList";
import { Header } from "../components/Header";
import { productApi } from "../api/products";
import { useState, useEffect } from "react";

export const HomePages = () => {
  const [ productos, setProductos ] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await productApi.GetAllProducts();
        setProductos(response.data || []);
      } catch (error) {
        console.error("Error loading products:", error);
        alert(error.message);
      }
    };

    loadProducts();
  }, []);

  const handleEdit = (product) => {
    navigate(`/edit/${product.id}`, { state: { product } });
  };

  const handleDelete = async (product) => {
    const confirmDelete = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto: ${product.name}?\n\nEsta acción no se puede deshacer.`
    );

    if (confirmDelete) {
      try {
        const response = await productApi.deleteProduct(product.id);
        alert(response.message || "Producto eliminado exitosamente");
        const refreshResponse = await productApi.GetAllProducts();
        setProductos(refreshResponse.data || []);
      } catch (error) {
        alert(error.message);
        console.error(error);
      }
    }
  };

  return (
    <>
      <Header />
      <ProductList
        products={productos}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
};