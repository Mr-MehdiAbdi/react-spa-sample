import { useParams } from 'react-router-dom'

function ProductsDetailsPage() {
  const { id } = useParams()
  return <div>ProductsDetailsPage-product# {id}</div>
}

export default ProductsDetailsPage
