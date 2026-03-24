import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";

interface Admin {
  id: string;
  email: string;
  password: string;
}

interface UserManageProps {
  onSave?: (admin: Admin) => void;
  onDelete?: (id: string) => void;
  closeDialog?: () => void;
}

const UserManage: React.FC<UserManageProps> = ({
  onSave,
  onDelete,
  closeDialog,
}) => {
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: editingAdmin?.email || "",
      password: editingAdmin?.password || "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Required"),
    }),
    onSubmit: (values) => {
      const adminToSave: Admin = {
        id: editingAdmin?.id || new Date().getTime().toString(),
        email: values.email,
        password: values.password,
      };

      onSave?.(adminToSave);

      setEditingAdmin(null);
      formik.resetForm();
      closeDialog?.(); // close dialog after save
    },
  });

//   const handleEdit = (admin: Admin) => {
//     setEditingAdmin(admin);
//   };

  const handleDelete = () => {
    if (editingAdmin) {
      onDelete?.(editingAdmin.id);
      setEditingAdmin(null);
      formik.resetForm();``
      closeDialog?.();
    }
  };

  return (
    <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {editingAdmin ? "Edit Admin" : "Create Admin"}
      </Typography>

      {/* Admin Email */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Email
      </Typography>
      <TextField
        fullWidth
        placeholder="Enter admin email"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
        sx={{ mb: 2 }}
      />

      {/* Password */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Password
      </Typography>
      <TextField
        fullWidth
        placeholder="Enter password"
        name="password"
        type="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
        sx={{ mb: 2 }}
      />

      <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
        <Button type="submit" variant="contained">
          Save
        </Button>

        {editingAdmin ? (
          <Button color="error" variant="outlined" onClick={handleDelete}>
            Delete
          </Button>
        ) : (
          <Button color="error" variant="outlined" onClick={closeDialog}>
            Close
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default UserManage;
