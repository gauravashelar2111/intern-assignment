"use client";

import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../store/authStore";

export default function DashboardPage() {
  const router = useRouter();

  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4">
        Welcome {user?.firstName}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2, mr: 2 }}
        onClick={() => router.push("/users")}
      >
        Users
      </Button>

      <Button
        variant="contained"
        sx={{ mt: 2, mr: 2 }}
        onClick={() => router.push("/products")}
      >
        Products
      </Button>

      <Button
        variant="outlined"
        sx={{ mt: 2 }}
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Box>
  );
}