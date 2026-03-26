import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Box,
  Button,
  Typography,
  Checkbox,
  IconButton,
  MenuItem,
  Select,
  Avatar,
  Chip,
  Stack,
  Paper,
  Badge,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Collapse,
  TextField,
  InputAdornment,
  useTheme,
  alpha,
  Grid,
} from "@mui/material";
import {
  Delete,
  Add,
  ExpandMore,
  ExpandLess,
  AccountBalance,
  AdminPanelSettings,
  Search,
  Person,
  Clear,
} from "@mui/icons-material";

import AddUserDialog from "./UserDialog";
import AccountDialog from "./AccountDialog";
import { useToast } from "../context/ToastContext";
import { addUser, editUser, fetchUsers } from "../reducer/userSlice";
import {
  assignAccounts,
  fetchAllAccounts,
  unAssignAccounts,
} from "../reducer/accountSlice";
import { useDispatch, useSelector } from "react-redux";

const EnhancedAccountsPanel = () => {
  const theme = useTheme();
  const { toast } = useToast();
  const dispatch = useDispatch<any>();

  const [users, setUsers] = useState<any[]>([]);
  const [allAccounts, setAllAccounts] = useState<any[]>([]);
  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());
  const [assignAccountId, setAssignAccountId] = useState<
    Record<string, string>
  >({});
  const [selectedAccounts, setSelectedAccounts] = useState<
    Record<string, Set<string>>
  >({});
  const [searchQuery, setSearchQuery] = useState("");

  const [openUserDialog, setOpenUserDialog] = useState(false);
  const [addUserLoading, setAddUserLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const [openAccountDialog, setOpenAccountDialog] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any | null>(null);

  const { data: userList } = useSelector((state: any) => state.user);
  const { data: accountList } = useSelector((state: any) => state.accounts);

  /** ---------------- Fetch Data ---------------- */
  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchAllAccounts());
  }, [dispatch]);

  useEffect(() => {
    if (userList) setUsers(userList.data || []);
    if (accountList) {
      setAllAccounts(
        accountList.map((acc: any) => ({
          _id: acc._id,
          name: acc.name,
          balance: acc.balance || 0,
          assignedTo: acc.assignedTo,
        })),
      );
    }
  }, [userList, accountList]);

  /** ---------------- Assign / Unassign ---------------- */
  const handleAssignChange = (userId: string, accountId: string) => {
    setAssignAccountId((prev) => ({ ...prev, [userId]: accountId }));
  };

  const handleAssignAccount = async (userId: string) => {
    const accountId = assignAccountId[userId];
    if (!accountId) return;

    try {
      const payload = { userId, accountId };

      const updatedAccountResponse = await dispatch(
        assignAccounts(payload),
      ).unwrap();

      let updatedAccount = updatedAccountResponse;

      if (updatedAccountResponse?.data) {
        updatedAccount = updatedAccountResponse.data;
      }

      if (!updatedAccount?._id) {
        console.error("Updated account does not have _id!", updatedAccount);
        return;
      }

      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId
            ? { ...u, accounts: [...(u.accounts || []), updatedAccount] }
            : u,
        ),
      );

      setAllAccounts((prev) =>
        prev.filter((a) => a._id !== updatedAccount._id),
      );

      setAssignAccountId((prev) => {
        const copy = { ...prev };
        delete copy[userId];
        return copy;
      });

      toast("Account assigned successfully", "success");
    } catch (error: any) {
      console.error("Assign account error:", error);
      toast(error?.message || "Failed to assign account", "error");
    }
  };

  const handleUnassignAccount = async (accountId: string) => {
    if (!accountId) return;

    try {
      console.log("Unassign payload:", { accountId });

      // Call API
      const updatedAccountResponse = await dispatch(
        unAssignAccounts({ accountId }), // API expects only accountId
      ).unwrap();

      console.log("Unassigned Account Response:", updatedAccountResponse);

      // The API returns { success, account: {...} }
      let updatedAccount = updatedAccountResponse;

      if (updatedAccountResponse?.account) {
        updatedAccount = updatedAccountResponse.account;
      }

      if (!updatedAccount?._id) {
        console.error("Unassigned account has no _id!", updatedAccount);
        return;
      }

      // Remove the account from the assigned user's local state
      setUsers((prev) =>
        prev.map((u) => ({
          ...u,
          accounts:
            u.accounts?.filter((a: any) => a._id !== updatedAccount._id) || [],
        })),
      );

      // Add the account back to global accounts
      setAllAccounts((prev) => [...prev, updatedAccount]);

      toast("Account unassigned successfully", "success");
    } catch (error: any) {
      console.error("Unassign account error:", error);
      toast(error?.message || "Failed to unassign account", "error");
    }
  };

  /** ---------------- Expand / Collapse ---------------- */
  const toggleUser = (userId: string) => {
    setExpandedUsers((prev) => {
      const set = new Set(prev);
      set.has(userId) ? set.delete(userId) : set.add(userId);
      return set;
    });
  };

  /** ---------------- Checkbox Logic ---------------- */
  const handleUserCheckbox = (userId: string, accounts: any[]) => {
    setSelectedAccounts((prev) => {
      const copy = { ...prev };
      const allSelected =
        prev[userId]?.size === accounts.length && accounts.length > 0;
      if (allSelected) delete copy[userId];
      else copy[userId] = new Set(accounts.map((a) => a._id));
      return copy;
    });
  };

  const handleAccountCheckbox = (userId: string, accountId: string) => {
    setSelectedAccounts((prev) => {
      const copy = { ...prev };
      const set = new Set(copy[userId] || []);
      set.has(accountId) ? set.delete(accountId) : set.add(accountId);
      copy[userId] = set;
      return copy;
    });
  };

  /** ---------------- Save User ---------------- */
  const handleSaveUser = async (data: any) => {
    try {
      setAddUserLoading(true);
      const userData = { ...data, role: "user" };
      const response = selectedUser
        ? await dispatch(
            editUser({ ...userData, _id: selectedUser._id }),
          ).unwrap()
        : await dispatch(addUser(userData)).unwrap();

      const newUser = response?.user || { ...userData, accounts: [] };
      setUsers((prev) =>
        selectedUser
          ? prev.map((u) =>
              u._id === selectedUser._id ? { ...u, ...newUser } : u,
            )
          : [...prev, newUser],
      );

      toast(
        selectedUser
          ? "User updated successfully"
          : "User created successfully",
        "success",
      );
      setOpenUserDialog(false);
    } catch (error: any) {
      toast(error?.message || "Something went wrong", "error");
    } finally {
      setAddUserLoading(false);
    }
  };

  /** ---------------- Save Account ---------------- */
  const handleSaveAccount = async (data: any) => {
    try {
      setAccountLoading(true);

      // If editing existing account
      let updatedAccount = data;
      if (selectedAccount?._id) {
        updatedAccount._id = selectedAccount._id;
        setAllAccounts((prev) =>
          prev.map((acc) =>
            acc._id === selectedAccount._id ? updatedAccount : acc,
          ),
        );
        toast("Account updated successfully", "success");
      } else {
        setAllAccounts((prev) => [...prev, updatedAccount]);
        toast("Account added successfully", "success");
      }

      setOpenAccountDialog(false);
      setSelectedAccount(null);
    } catch (error: any) {
      toast(error?.message || "Something went wrong", "error");
    } finally {
      setAccountLoading(false);
    }
  };

  /** ---------------- Filter Users ---------------- */
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: "primary.main" }}>
              <AdminPanelSettings />
            </Avatar>
          }
          title={<Typography variant="h5">Account Management</Typography>}
          subheader="Manage accounts and user assignments"
        />

        <Divider />

        <CardContent sx={{ flex: 1, overflowY: "auto", px: 2 }}>
          <Grid container spacing={3}>
            {/* Global Accounts */}
            <Grid sx={{ xs: 12, md: 12, width: "100%" }}>
              <Box
                sx={{
                  mb: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <AccountBalance />
                  <Typography variant="body1">Global Accounts</Typography>
                  <Chip label={allAccounts.length} size="small" />
                </Box>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={() => {
                    setSelectedAccount(null);
                    setOpenAccountDialog(true);
                  }}
                >
                  Add Account
                </Button>
              </Box>

              <Stack spacing={1}>
                {allAccounts.map((acc) => (
                  <Paper
                    key={acc._id}
                    sx={{
                      p: 1,
                      display: "flex",
                      justifyContent: "space-between",
                      borderRadius: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Checkbox />
                      <Typography>{acc.name}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                      <Chip
                        label={`$${acc.balance}`}
                        color="success"
                        size="small"
                      />
                      <IconButton
                        onClick={() =>
                          setAllAccounts((prev) =>
                            prev.filter((a) => a._id !== acc._id),
                          )
                        }
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            </Grid>

            {/* Users */}
            <Grid sx={{ xs: 12, md: 6, width: "100%" }}>
              <Box
                sx={{
                  mb: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Person />
                  <Typography variant="body1">Sub Users</Typography>
                  <Chip label={filteredUsers.length} size="small" />
                </Box>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={() => {
                    setSelectedUser(null);
                    setOpenUserDialog(true);
                  }}
                >
                  Add User
                </Button>
              </Box>

              <TextField
                size="small"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />

              <Stack spacing={2} sx={{ mt: 2 }}>
                {filteredUsers.map((user) => {
                  const isExpanded = expandedUsers.has(user._id);
                  const selectedSet = selectedAccounts[user._id] || new Set();
                  const isAllSelected =
                    (user.accounts?.length || 0) > 0 &&
                    selectedSet.size === (user.accounts?.length || 0);

                  return (
                    <Paper key={user._id} sx={{ borderRadius: 2 }}>
                      <Box
                        sx={{
                          p: 1.5,
                          display: "flex",
                          justifyContent: "space-between",
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Checkbox
                            checked={isAllSelected}
                            onChange={() =>
                              handleUserCheckbox(user._id, user.accounts || [])
                            }
                          />
                          <Badge
                            badgeContent={user.accounts?.length || 0}
                            color="primary"
                          >
                            <Avatar>{user.name.charAt(0)}</Avatar>
                          </Badge>
                          <Box>
                            <Typography>{user.name}</Typography>
                            <Typography variant="caption">
                              {user.email}
                            </Typography>
                          </Box>
                        </Box>
                        <IconButton onClick={() => toggleUser(user._id)}>
                          {isExpanded ? <ExpandLess /> : <ExpandMore />}
                        </IconButton>
                      </Box>

                      {/* {allAccounts.length > 0 && ( */}
                      <Box sx={{ display: "flex", gap: 1, p: 1.5 }}>
                        <Select
                          size="small"
                          value={assignAccountId[user._id] || ""}
                          onChange={(e) =>
                            handleAssignChange(user._id, e.target.value)
                          }
                          displayEmpty
                          sx={{ flex: 1 }}
                          renderValue={(selected) => {
                            if (!selected) return <em>Select account</em>;
                            const acc = allAccounts.find(
                              (a) => a._id === selected,
                            );
                            return acc ? `${acc.name} ($${acc.balance})` : "";
                          }}
                        >
                          <MenuItem value="">
                            <em>Select account</em>
                          </MenuItem>
                          {allAccounts.map((acc) => (
                            <MenuItem key={acc._id} value={acc._id}>
                              {acc.name} (${acc.balance})
                            </MenuItem>
                          ))}
                        </Select>
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleAssignAccount(user._id)}
                          disabled={!assignAccountId[user._id]}
                          startIcon={<Add />}
                        >
                          Assign
                        </Button>
                      </Box>
                      {/* )} */}

                      <Collapse in={isExpanded}>
                        <Box sx={{ p: 1.5 }}>
                          {user.accounts && user.accounts.length > 0 ? (
                            <List>
                              {user.accounts?.map((acc: any) => (
                                <ListItem
                                  key={acc._id}
                                  secondaryAction={
                                    <>
                                      <IconButton
                                        size="small"
                                        onClick={() =>
                                          handleUnassignAccount(acc._id)
                                        }
                                      >
                                        <Clear />
                                      </IconButton>
                                      <IconButton
                                        onClick={
                                          () =>
                                            console.log(
                                              "delete account",
                                              acc._id,
                                            )
                                          // handleDeleteAccount(user._id, acc._id)
                                        }
                                      >
                                        <Delete />
                                      </IconButton>
                                    </>
                                  }
                                >
                                  <ListItemAvatar>
                                    <Checkbox
                                      checked={selectedSet.has(acc._id)}
                                      onChange={() =>
                                        handleAccountCheckbox(user._id, acc._id)
                                      }
                                    />
                                  </ListItemAvatar>
                                  <ListItemText
                                    primary={acc.name}
                                    secondary={
                                      <span>
                                        Balance:{" "}
                                        <Typography
                                          component="span"
                                          sx={{
                                            color: "primary.main",
                                            fontWeight: 500,
                                          }}
                                        >
                                          ${acc.balance}
                                        </Typography>
                                      </span>
                                    }
                                  />
                                </ListItem>
                              ))}
                            </List>
                          ) : (
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ textAlign: "center", py: 2 }}
                            >
                              No accounts found
                            </Typography>
                          )}
                        </Box>
                      </Collapse>
                    </Paper>
                  );
                })}
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <AddUserDialog
        open={openUserDialog}
        onClose={() => setOpenUserDialog(false)}
        onSave={handleSaveUser}
        loading={addUserLoading}
        initialData={selectedUser}
      />
      <AccountDialog
        open={openAccountDialog}
        onClose={() => setOpenAccountDialog(false)}
        onSave={handleSaveAccount}
        loading={accountLoading}
        initialData={selectedAccount}
      />
    </>
  );
};

export default EnhancedAccountsPanel;
