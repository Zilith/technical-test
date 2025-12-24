import { useNavigate } from "react-router-dom"
import { FaPlus } from "react-icons/fa"
import '../style/Header.css'

export const Header = () => {
  const navigate = useNavigate();

  const handleAddProduct = () => {
    navigate('/form');
  }

  return (
    <div className="header-container">
      <div className="header-content">
        <div className="header-text">
          <h1 className="header-title">Gestión de Productos</h1>
          <p className="header-description">Administra tu inventario de productos de manera fácil y eficiente. 
            Agrega, edita o elimina productos de tu catálogo.</p>
        </div>
        <button className="header-button" onClick={handleAddProduct}>
          <FaPlus />
          <span>Agregar Producto</span>
        </button>
      </div>
    </div>
  )
}
