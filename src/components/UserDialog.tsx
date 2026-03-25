import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";

interface User {
  name: string;
  email: string;
  password?: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  loading?: boolean;
  initialData?: User | null; // 👈 for edit mode
}

const UserDialog = ({
  open,
  onClose,
  onSave,
  loading,
  initialData,
}: Props) => {
  const isEdit = Boolean(initialData);

  const formik = useFormik({
    enableReinitialize: true, // 👈 important for edit
    initialValues: {
      name: initialData?.name || "",
      email: initialData?.email || "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: isEdit
        ? Yup.string() // optional in edit
        : Yup.string()
            .min(6, "Min 6 characters")
            .required("Password is required"),
    }),
    onSubmit: async (values) => {
      const payload = isEdit
        ? { ...values, password: values.password || undefined }
        : values;

      await onSave(payload);
      formik.resetForm();
    },
  });

  // reset form when dialog opens
  useEffect(() => {
    if (open) formik.resetForm();
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? "Edit User" : "Add User"}</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
          sx={{ mb: 2, mt: 1 }}
          size="small"
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
          sx={{ mb: 2 }}
          size="small"
        />

        <TextField
          fullWidth
          label={isEdit ? "New Password (optional)" : "Password"}
          type="password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          size="small"
          autoComplete="password"
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={() => formik.handleSubmit()}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={16} /> : null}
        >
          {loading
            ? isEdit
              ? "Updating..."
              : "Saving..."
            : isEdit
            ? "Update"
            : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDialog;