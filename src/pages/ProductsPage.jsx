import { Link, replace, useNavigate, useSearchParams } from 'react-router-dom'

const products = [
  { id: 1, name: 'Products 1' },
  { id: 2, name: 'Products 2' },
  { id: 3, name: 'Products 3' },
  { id: 4, name: 'Products 4' },
]

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const sortBy = searchParams.get('sortBy')
  const order = searchParams.get('order')
  const sortHandler = () => {
    setSearchParams({ order: 'asc', sortBy: 'sale' })
  }

  const homeHandler = () => {
    // navigate('/', (replace = true))
    navigate('/')
    // navigate('-1')
    // navigate('1')
  }
  return (
    <div>
      <button onClick={sortHandler}>sortBy</button>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
      <button onClick={homeHandler}>Go Home</button>
    </div>
  )
}

export default ProductsPage
