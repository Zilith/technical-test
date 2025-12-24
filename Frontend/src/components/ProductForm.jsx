import { useState } from 'react'
import { FaSave } from "react-icons/fa";
import '../style/ProductForm.css'

export const ProductForm = ({ product = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    descr: product?.descr || '',
    price: product?.price || '',
    stock: product?.stock || ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleCancel = () => {
    onCancel();
  };

  const isEditing = product !== null;

  return (
      <div className='form-container'>
        <div className='form-header'>
          <h2 className='form-title'>
            {isEditing ? 'Editar Producto' : 'Crear Nuevo Producto'}
          </h2>
          <p className='form-subtitle'>
            {isEditing ? 'Edita los detalles de tu producto.' : 'Añade los detalles de tu nuevo artículo al inventario.'}
          </p>
        </div>

        <form className='product-form' onSubmit={handleSubmit}>
          <div className='form-field'>
            <label className='form-label'>Nombre del producto</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder='Ej. Zapatillas deportivas Nike'
              className='form-input'
              required
            />
          </div>

          <div className='form-field'>
            <label className='form-label'>Descripción</label>
            <textarea 
              name="descr"
              value={formData.descr}
              onChange={handleChange}
              placeholder='Describe las características principales, materiales, cuidados...'
              rows="5"
              className='form-textarea'
              required
            />
          </div>

          <div className='form-row'>
            <div className='form-field'>
              <label className='form-label'>Precio</label>
              <div className='input-group'>
                <span className='input-prefix'>$</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className='input-with-prefix'
                  required
                />
              </div>
            </div>

            <div className='form-field'>
              <label className='form-label'>Cantidad en stock</label>
              <input 
                type="number" 
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className='form-input'
                required
              />
            </div>
          </div>

          <div className='form-footer'>
            <button type="button" onClick={handleCancel} className='btn-cancel'>  
              Cancelar
            </button>
            <button type="submit" className='btn-save'>
              <FaSave />
              {isEditing ? 'Actualizar Producto' : 'Guardar Producto'}
            </button>
          </div>
        </form>
      </div>
  )
}