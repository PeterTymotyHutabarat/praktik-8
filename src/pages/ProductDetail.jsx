import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  // Mock data; in a real app, fetch from API
  const product = { id, name: `Product ${id}`, description: `Details for Product ${id}.` };

  return (
    <div className="page">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetail;