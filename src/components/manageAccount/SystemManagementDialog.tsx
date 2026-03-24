// SystemManagementDialog.tsx
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AccountManage from "./AccountManage";
import UserManage from "./UserManage";

interface SystemManagementDialogProps {
  open: boolean;
  onClose: () => void;
}

const SystemManagementDialog: React.FC<SystemManagementDialogProps> = ({
  open,
  onClose,
}) => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        System Management
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Tabs value={tabIndex} onChange={handleTabChange} centered>
        <Tab label="Account Manage" />
        <Tab label="User Manage" />
      </Tabs>

      <DialogContent>
        {tabIndex === 0 && <AccountManage />}
        {tabIndex === 1 && <UserManage />}
      </DialogContent>
    </Dialog>
  );
};

export default SystemManagementDialog;