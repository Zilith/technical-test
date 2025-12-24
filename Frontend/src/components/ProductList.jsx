import { useState } from 'react';
import { FaEdit, FaTrash } from "react-icons/fa";
import '../style/ProductList.css';

export const ProductList = ({ products = [], onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: "Agotado", className: "status-agotado" };
    if (stock <= 15) return { label: "Poco Stock", className: "status-poco" };
    return { label: "Disponible", className: "status-disponible" };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="product-list-container">
      <div className="product-table">

        <div className="table-header">
          <div className="header-cell product-col">PRODUCTO</div>
          <div className="header-cell price-col">PRECIO</div>
          <div className="header-cell stock-col">STOCK</div>
          <div className="header-cell date-col">FECHA</div>
          <div className="header-cell status-col">ESTADO</div>
          <div className="header-cell actions-col">ACCIONES</div>
        </div>

        <div className='table-body'>
          {currentProducts.map((product) => {
            const status = getStockStatus(product.stock);
            return (
              <div key={product.id} className="table-row">
                <div className="table-cell product-col">
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                  </div>
                </div>

                <div className="table-cell price-col">
                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <div className="table-cell stock-col">
                  <span className="product-stock">
                    {product.stock} Unidades
                  </span>
                </div>

                <div className="table-cell date-col">
                  <span className="product-date">
                    {formatDate(product.createdAt || new Date())}
                  </span>
                </div>

                <div className="table-cell status-col">
                  <span className={`status-badge ${status.className}`}>
                    {status.label}
                  </span>
                </div>

                <div className="table-cell actions-col">
                  <div className="action-buttons">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => onEdit(product)}
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => onDelete(product)}
                      title="Eliminar"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pagination">
        <span className="pagination-info">
          Mostrando {indexOfFirstItem + 1} a{" "}
          {Math.min(indexOfLastItem, products.length)} de {products.length}{" "}
          resultados
        </span>

        <div className="pagination-controls">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              className={`pagination-btn ${
                currentPage === index + 1 ? "active" : ""
              }`}
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};