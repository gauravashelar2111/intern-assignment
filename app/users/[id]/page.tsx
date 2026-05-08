"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { getSingleUser } from "../../../servies/userService";
import { useParams, useRouter } from "next/navigation";

export default function UserDetailPage() {
  const [user, setUser] = useState<any>(null);

  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const data = await getSingleUser(
      params.id as string
    );

    setUser(data);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <Box sx={{ padding: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h4" mb={2}>
            {user.firstName} {user.lastName}
          </Typography>

          <Typography>Email: {user.email}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Gender: {user.gender}</Typography>
          <Typography>Age: {user.age}</Typography>

          <Button
            sx={{ mt: 2 }}
            onClick={() => router.push("/users")}
          >
            Back to Users
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}