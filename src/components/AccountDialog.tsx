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

interface Account {
  name: string;
  apiKey?: string;
  apiSecret?: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  loading?: boolean;
  initialData?: Account | null;
}

const AccountDialog = ({
  open,
  onClose,
  onSave,
  loading,
  initialData,
}: Props) => {
  const isEdit = Boolean(initialData);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: initialData?.name || "",
      apiKey: initialData?.apiKey || "",
      apiSecret: initialData?.apiSecret || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Account name is required"),
      apiKey: Yup.string().required("API Key is required"),
      apiSecret: Yup.string().required("API Secret is required"),
    }),
    onSubmit: async (values) => {
      await onSave(values);
      formik.resetForm();
    },
  });

  useEffect(() => {
    if (open) formik.resetForm();
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? "Edit Account" : "Add Account"}</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Account Name"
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
          label="API Key"
          name="apiKey"
          value={formik.values.apiKey}
          onChange={formik.handleChange}
          error={formik.touched.apiKey && Boolean(formik.errors.apiKey)}
          helperText={formik.touched.apiKey && formik.errors.apiKey}
          size="small"
        
        />

        <TextField
          fullWidth
          label="API Secret"
          name="apiSecret"
          value={formik.values.apiSecret}
          onChange={formik.handleChange}
          error={formik.touched.apiSecret && Boolean(formik.errors.apiSecret)}
          helperText={formik.touched.apiSecret && formik.errors.apiSecret}
          sx={{ mt: 2 }}
          size="small"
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

export default AccountDialog;