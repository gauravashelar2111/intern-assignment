"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
} from "@mui/material";
import { getProducts } from "../../servies/productService";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, [skip, search, category]);

  const fetchProducts = async () => {
    const data = await getProducts(
      10,
      skip,
      search,
      category
    );

    setProducts(data.products);
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" mb={2}>
        Products List
      </Typography>

      <TextField
        fullWidth
        label="Search product"
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Select
        fullWidth
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        sx={{ mb: 3 }}
      >All
        <MenuItem value="">All</MenuItem>
        <MenuItem value="beauty">Beauty</MenuItem>
        <MenuItem value="fragrances">
          Fragrances
        </MenuItem>
        <MenuItem value="furniture">
          Furniture
        </MenuItem>
      </Select>

      {products.map((product: any) => (
        <Card key={product.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography>
              {product.title}
            </Typography>

            <Typography>
              Price: ${product.price}
            </Typography>

            <Typography>
              Category: {product.category}
            </Typography>

            <Typography>
              Rating: {product.rating}
            </Typography>

            <Button
              onClick={() =>
                router.push(
                  `/products/${product.id}`
                )
              }
            >
              View Details
            </Button>
          </CardContent>
        </Card>
      ))}

      <Button
        sx={{ mr: 2 }}
        onClick={() => setSkip(skip - 10)}
        disabled={skip === 0}
      >
        Previous
      </Button>

      <Button onClick={() => setSkip(skip + 10)}>
        Next
      </Button>
    </Box>
  );
}