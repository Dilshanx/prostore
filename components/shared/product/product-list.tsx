// import ProductCard from "./product-card";

// function ProductList({
//   data,
//   title,
//   limit,
// }: {
//   data: any;
//   title?: string;
//   limit?: number;
// }) {
//   const limitedData = data.slice(0, limit || data.length);
//   return (
//     <div className='my-10'>
//       {title && <h2 className='h2-bold mb-4'>{title}</h2>}

//       {data.length > 0 ? (
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 '>
//           {limitedData.map((product: any) => (
//             <ProductCard key={product.slug} product={product} />
//           ))}
//         </div>
//       ) : (
//         <div>
//           <p>No products found</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ProductList;

import ProductCard from "./product-card";

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  description: string;
  price: string; // Changed from number to string
  rating: string; // Changed from number to string
  stock: number;
  numReviews: number;
  isFeatured: boolean;
  banner: string | null;
  createdAt: Date;
  images: string[];
}

interface ProductListProps {
  data: Product[];
  title?: string;
  limit?: number;
}

function ProductList({ data, title, limit }: ProductListProps) {
  const limitedData = data.slice(0, limit || data.length);
  return (
    <div className='my-10'>
      {title && <h2 className='h2-bold mb-4'>{title}</h2>}

      {data.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 '>
          {limitedData.map((product: Product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <p>No products found</p>
        </div>
      )}
    </div>
  );
}

export default ProductList;
