"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import { getUsers } from "../../servies/userService";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState("");

  const router = useRouter();

  useEffect(() => {
    fetchUsers();
  }, [skip, search]);

  const fetchUsers = async () => {
    const data = await getUsers(10, skip, search);
    setUsers(data.users);
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" mb={2}>
        Users List
      </Typography>

      <TextField
        fullWidth
        label="Search user"
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {users.map((user: any) => (
        <Card key={user.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography>
              {user.firstName} {user.lastName}
            </Typography>

            <Typography>{user.email}</Typography>

            <Button
              onClick={() =>
                router.push(`/users/${user.id}`)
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