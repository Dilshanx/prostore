// import Link from "next/link";
// import Image from "next/image";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import ProductPrice from "./product-price";

// function ProductCard({ product }: { product: any }) {
//   return (
//     <Card className='w-full max-w-sm'>
//       <CardHeader className='p-0 items-center'>
//         <Link
//           href={`/product/${product.slug}`}
//           className='w-full flex justify-center'
//         >
//           <Image
//             src={product.images[0]}
//             alt={product.name}
//             height={300}
//             width={300}
//             priority={true}
//           />
//         </Link>
//       </CardHeader>
//       <CardContent className='p-4 grid gap-4'>
//         <div className='text-sm'>{product.brand}</div>
//         <Link href={`/product/${product.slug}`}>
//           <h2 className='text-sm font-medium'>{product.name}</h2>
//         </Link>
//         <div className='flex-between gap-4'>
//           <p>{product.rating} stars</p>
//           {product.stock > 0 ? (
//             <ProductPrice value={Number(product.price)} />
//           ) : (
//             <p className='text-destructive'>Out of stock</p>
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// export default ProductCard;

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import ProductPrice from "./product-price";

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

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className='w-full max-w-sm'>
      <CardHeader className='p-0 items-center'>
        <Link
          href={`/product/${product.slug}`}
          className='w-full flex justify-center'
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            height={300}
            width={300}
            priority={true}
          />
        </Link>
      </CardHeader>
      <CardContent className='p-4 grid gap-4'>
        <div className='text-sm'>{product.brand}</div>
        <Link href={`/product/${product.slug}`}>
          <h2 className='text-sm font-medium'>{product.name}</h2>
        </Link>
        <div className='flex-between gap-4'>
          <p>{product.rating} stars</p>
          {product.stock > 0 ? (
            <ProductPrice value={Number(product.price)} />
          ) : (
            <p className='text-destructive'>Out of stocks</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;

//add types
