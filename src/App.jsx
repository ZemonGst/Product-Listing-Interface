import { useEffect, useState } from 'react'
import './App.css'
import { fetchProducts } from './services/api'

function App() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const handleProducts = async ()  => {
    setLoading(true);

    try {
      const productData = await fetchProducts()
      setProducts(productData)
    } catch (error) {
      setError(error)
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
   handleProducts()
  }, [])



  return (
    <div className="container">
      

      <h1>Product Listing</h1>
      
      <div className="deco-line"></div>

       {loading && (
        <div className="loading-container">
          <span className="loader"></span>
        </div>
      )}

      {error && (
        <div className="error-message">
          <h2>SYSTEM ERROR_</h2>
          <p>{error.message}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid-container">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="card-image-wrapper">
                  <img src={product.thumbnail} alt={product.title} />
                  {product.category && <span className="category-tag">{product.category}</span>}
                </div>
                <h3>{product.title}</h3>
                <div className="card-footer">
                  <p>${product.price}</p>
                  <button className="buy-btn">GRAB_IT</button>
                </div>
              </div>
            ))}
        </div>
      ) }

      <div className="deco-line" style={{marginTop: '80px'}}></div>
    </div>
  )
}

export default App
