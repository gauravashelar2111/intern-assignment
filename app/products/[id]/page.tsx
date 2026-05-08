"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { getSingleProduct } from "../../../servies/productService";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetailPage() {
  const [product, setProduct] = useState<any>(null);

  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const data = await getSingleProduct(
      params.id as string
    );
    setProduct(data);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <Box sx={{ padding: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h4">
            {product.title}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            {product.description}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Price: ${product.price}
          </Typography>

          <Typography>
            Rating: {product.rating}
          </Typography>

          <Button
            sx={{ mt: 2 }}
            onClick={() => router.push("/products")}
          >
            Back to Products
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}