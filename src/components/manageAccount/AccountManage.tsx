import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";

// Example type for account
interface Account {
  id: string;
  email: string;
  apiKey: string;
  apiSecret: string;
}

interface AccountManageProps {
  isSuperAdmin?: boolean;
  onSave?: (account: Account) => void; // also close dialog from parent
  onDelete?: (id: string) => void;
  closeDialog?: () => void; // function to close dialog after save
}

const AccountManage: React.FC<AccountManageProps> = ({
  isSuperAdmin = true,
  onSave,
  closeDialog,
}) => {
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      accountname: editingAccount?.email || "",
      apiKey: editingAccount?.apiKey || "",
      apiSecret: editingAccount?.apiSecret || "",
    },
    validationSchema: Yup.object({
      accountname: Yup.string().email("Invalid accountname").required("Required"),
      apiKey: Yup.string().required("Required"),
      apiSecret: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {
      const accountToSave: Account = {
        id: editingAccount?.id || new Date().getTime().toString(),
        email: values.accountname,
        apiKey: values.apiKey,
        apiSecret: values.apiSecret,
      };

      onSave?.(accountToSave);

      setEditingAccount(null);
      formik.resetForm();
      closeDialog?.(); // close dialog after save
    },
  });

  const handleDelete = () => {
    if (editingAccount) {
      // call delete callback
      onSave && onSave(editingAccount); // or handle delete
      setEditingAccount(null);
      formik.resetForm();
      closeDialog?.();
    }
  };

  if (!isSuperAdmin) {
    return <Typography color="textSecondary">Only Super Admin can manage accounts</Typography>;
  }

  return (
    <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {editingAccount ? "Edit Account" : "Add Account"}
      </Typography>

      {/* Account Name */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Account Name
      </Typography>
      <TextField
        fullWidth
        label="Enter account name"
        name="accountname"
        size="small"
        value={formik.values.accountname}
        onChange={formik.handleChange}
        error={formik.touched.accountname && Boolean(formik.errors.accountname)}
        helperText={formik.touched.accountname && formik.errors.accountname}
        // sx={{ mb: 2 }}
      />

      {/* API Key */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        API Key
      </Typography>
      <TextField
        fullWidth
        label="Enter API Key"
        name="apiKey"
        value={formik.values.apiKey}
        onChange={formik.handleChange}
        error={formik.touched.apiKey && Boolean(formik.errors.apiKey)}
        helperText={formik.touched.apiKey && formik.errors.apiKey}
        // sx={{ mb: 2 }}

      />

      {/* API Secret */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        API Secret
      </Typography>
      <TextField
        fullWidth
        placeholder="Enter API Secret"
        name="apiSecret"
        value={formik.values.apiSecret}
        onChange={formik.handleChange}
        error={formik.touched.apiSecret && Boolean(formik.errors.apiSecret)}
        helperText={formik.touched.apiSecret && formik.errors.apiSecret}
        sx={{ mb: 2 }}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end",gap: 1 }}>
        <Button type="submit" variant="contained">
          Save
        </Button>

        {editingAccount ? (
          <Button
            color="error"
            variant="outlined"
            onClick={handleDelete}
          >
            Delete
          </Button>
        ) : (
          <Button
            color="error"
            variant="outlined"
            onClick={closeDialog}
          >
            Close
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default AccountManage;