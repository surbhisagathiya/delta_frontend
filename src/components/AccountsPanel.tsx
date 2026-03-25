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
} from "@mui/icons-material";
import AddUserDialog from "./UserDialog";
import { useToast } from "../context/ToastContext";
import AccountDialog from "./AccountDialog";
import { addUser, editUser, fetchUsers } from "../reducer/userSlice";
import { useDispatch, useSelector } from "react-redux";

interface Account {
  id: string;
  name: string;
  investment?: number;
}

interface SubUser {
  id: string;
  name: string;
  email: string;
  accounts: Account[];
}

/* ---------------- Dummy Data ---------------- */

const dummySuperAccounts: Account[] = [
  { id: "1", name: "Super Account 1", investment: 1000 },
  { id: "2", name: "Super Account 2", investment: 2000 },
  { id: "3", name: "Super Account 3", investment: 1500 },
];

// const dummySubUsers: SubUser[] = [
//   {
//     id: "1",
//     name: "John Doe",
//     email: "john@example.com",
//     accounts: [
//       { id: "1", name: "John Acc 1", investment: 500 },
//       { id: "2", name: "John Acc 2", investment: 800 },
//     ],
//   },
//   {
//     id: "2",
//     name: "Jane Smith",
//     email: "jane@example.com",
//     accounts: [{ id: "1", name: "Jane Acc 1", investment: 600 }],
//   },
//   {
//     id: "3",
//     name: "Mike Johnson",
//     email: "mike@example.com",
//     accounts: [],
//   },
// ];

const EnhancedAccountsPanel = () => {
  const theme = useTheme();
  const { toast } = useToast();
  const dispatch = useDispatch<any>();

  const [superAccounts, setSuperAccounts] = useState(dummySuperAccounts);
  const [users, setUsers] = useState<SubUser[]>([]);

  const [assignAccountId, setAssignAccountId] = useState<
    Record<string, string>
  >({});

  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());

  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [addUserLoading, setAddUserLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<SubUser | null>(null);

  // ACCOUNT DIALOG
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  //selectors
  const { data: adminList } = useSelector((state: any) => state.user);

  /* ---------------- Checkbox State ---------------- */
  const [selectedAccounts, setSelectedAccounts] = useState<
    Record<string, Set<string>>
  >({});

  /* ---------------- Fetch Admin Users SET in users ---------------- */
  useEffect(() => {
    dispatch(fetchUsers()); // fetch once on mount
  }, [dispatch]);

  useEffect(() => {
    if (adminList) setUsers(adminList?.data);
  }, [adminList]);
  /* ---------------- Assign Logic ---------------- */

  const handleAssignChange = (subUserId: string, accountId: string) => {
    setAssignAccountId((prev) => ({ ...prev, [subUserId]: accountId }));
  };

  const handleAssignAccount = (subUserId: string) => {
    const accountId = assignAccountId[subUserId];
    if (!accountId) return;

    const account = superAccounts.find((acc) => acc.id === accountId);
    if (!account) return;

    setUsers((prev) =>
      prev.map((user) =>
        user.id === subUserId
          ? { ...user, accounts: [...user.accounts, account] }
          : user,
      ),
    );

    setSuperAccounts((prev) => prev.filter((acc) => acc.id !== accountId));

    setAssignAccountId((prev) => {
      const copy = { ...prev };
      delete copy[subUserId];
      return copy;
    });
  };

  /* ---------------- Expand User ---------------- */

  const handleToggleUser = (userId: string) => {
    setExpandedUsers((prev) => {
      const set = new Set(prev);
      if (set.has(userId)) set.delete(userId);
      else set.add(userId);
      return set;
    });
  };

  /* ---------------- Account Remove ---------------- */

  const handleRemoveUserAccount = (userId: string, accountId: string) => {
    const account = users
      .find((u) => u.id === userId)
      ?.accounts.find((a) => a.id === accountId);

    if (!account) return;

    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? {
              ...user,
              accounts: user.accounts.filter((a) => a.id !== accountId),
            }
          : user,
      ),
    );

    setSuperAccounts((prev) => [...prev, account]);
  };

  /* ---------------- Checkbox Logic ---------------- */

  const handleUserCheckbox = (userId: string, accounts: Account[]) => {
    const isAllSelected =
      selectedAccounts[userId]?.size === accounts.length && accounts.length > 0;

    setSelectedAccounts((prev) => {
      const copy = { ...prev };

      if (isAllSelected) {
        delete copy[userId];
      } else {
        copy[userId] = new Set(accounts.map((a) => a.id));
      }

      return copy;
    });
  };

  const handleAccountCheckbox = (userId: string, accountId: string) => {
    setSelectedAccounts((prev) => {
      const copy = { ...prev };
      const set = new Set(copy[userId] || []);

      if (set.has(accountId)) set.delete(accountId);
      else set.add(accountId);

      copy[userId] = set;
      return copy;
    });
  };

  const handleSaveUser = async (data: any) => {
    try {
      setAddUserLoading(true);

      const userData = {
        ...data,
        role: "user",
      };

      // Dispatch the thunk and wait for the API response
      const response = selectedUser
        ? await dispatch(
            editUser({ ...userData, _id: selectedUser.id }),
          ).unwrap()
        : await dispatch(addUser(userData)).unwrap();

      const newUser = response?.user || { ...userData, accounts: [] };

      if (selectedUser) {
        // EDIT locally
        setUsers((prev) =>
          prev.map((u) =>
            u.id === selectedUser.id ? { ...u, ...newUser } : u,
          ),
        );

        toast("User updated successfully", "success");
      } else {
        // ADD locally
        setUsers((prev) => [...prev, newUser]);

        toast("User created successfully", "success");
      }

      setOpen(false);
    } catch (error: any) {
      console.error("Error saving user:", error);
      toast(error?.message || "Something went wrong", "error");
    } finally {
      setAddUserLoading(false);
    }
  };

  const handleSaveAccount = async (data: any) => {
    try {
      setAccountLoading(true);

      if (selectedAccount) {
        setSuperAccounts((prev) =>
          prev.map((acc) =>
            acc.id === selectedAccount.id ? { ...acc, ...data } : acc,
          ),
        );
        toast("Account updated successfully", "success");
      } else {
        const newAccount = {
          id: Date.now().toString(),
          ...data,
        };

        setSuperAccounts((prev) => [...prev, newAccount]);
        toast("Account added successfully", "success");
      }

      setAccountOpen(false);
    } catch (error: any) {
      console.error("Error saving account:", error);
      toast(error?.response?.data?.message || "Something went wrong", "error");
    } finally {
      setAccountLoading(false);
    }
  };

  /* ---------------- Filter Users ---------------- */

  const filteredUsers = users?.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  /* ---------------- UI ---------------- */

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

        <CardContent sx={{ flex: 1, overflowY: "auto", px: 3 }}>
          {/* Global Accounts */}

          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 1,
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AccountBalance />
                <Typography variant="body1">Global Accounts</Typography>
                <Chip label={superAccounts.length} size="small" />
              </Box>
              <Button
                variant="contained"
                size="small"
                startIcon={<Add />}
                onClick={() => {
                  setSelectedAccount(null); // add mode
                  setAccountOpen(true); // open dialog
                }}
              >
                Add Account
              </Button>
            </Box>

            <Stack spacing={1}>
              {superAccounts.map((acc) => (
                <Paper
                  key={acc.id}
                  sx={{
                    p: 2,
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
                      label={`$${acc.investment}`}
                      color="success"
                      size="small"
                    />
                    <IconButton
                      onClick={() =>
                        setSuperAccounts((prev) =>
                          prev.filter((a) => a.id !== acc.id),
                        )
                      }
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </Paper>
              ))}
            </Stack>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Users */}

          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 1,
                mb: 2,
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
                  setOpen(true);
                }}
              >
                Add User
              </Button>
            </Box>

            <TextField
              size="small"
              placeholder="Search users..."
              name="search-user"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              fullWidth
              autoComplete="off"  
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />

            <Stack spacing={2} sx={{ mt: 2 }}>
              {filteredUsers.map((user, index) => {
                const isExpanded = expandedUsers.has(user.id);

                const selectedSet = selectedAccounts[user.id] || new Set();

                // const isAllSelected =
                //   user.accounts.length > 0 &&
                //   selectedSet.size === user.accounts.length;
                const isAllSelected =
                  user?.accounts?.length > 0 &&
                  selectedSet?.size === user?.accounts?.length;

                return (
                  <Paper key={index} sx={{ borderRadius: 2 }}>
                    {/* User Header */}

                    <Box
                      sx={{
                        p: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        bgcolor: alpha(theme.palette.primary.main, 0.03),
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Checkbox
                          checked={isAllSelected}
                          onChange={() =>
                            handleUserCheckbox(user.id, user.accounts)
                          }
                        />

                        <Badge
                          badgeContent={user?.accounts?.length}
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

                      <IconButton onClick={() => handleToggleUser(user?.id)}>
                        {isExpanded ? <ExpandLess /> : <ExpandMore />}
                      </IconButton>
                    </Box>

                    {/* Assign */}

                    {superAccounts?.length > 0 && (
                      <Box sx={{ display: "flex", gap: 1, p: 2 }}>
                        <Select
                          size="small"
                          value={assignAccountId[user.id] || ""}
                          onChange={(e) =>
                            handleAssignChange(user.id, e.target.value)
                          }
                          displayEmpty
                          sx={{ flex: 1 }}
                        >
                          <MenuItem value="">
                            <em>Select account</em>
                          </MenuItem>

                          {superAccounts?.map((acc) => (
                            <MenuItem key={acc.id} value={acc.id}>
                              {acc.name} (${acc.investment})
                            </MenuItem>
                          ))}
                        </Select>

                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleAssignAccount(user.id)}
                          disabled={!assignAccountId[user.id]}
                          startIcon={<Add />}
                        >
                          Assign
                        </Button>
                      </Box>
                    )}

                    {/* User Accounts */}

                    <Collapse in={isExpanded}>
                      <Box sx={{ p: 2 }}>
                        <List>
                          {user?.accounts?.map((acc) => (
                            <ListItem
                              key={acc.id}
                              secondaryAction={
                                <IconButton
                                  onClick={() =>
                                    handleRemoveUserAccount(user.id, acc.id)
                                  }
                                >
                                  <Delete />
                                </IconButton>
                              }
                            >
                              <ListItemAvatar>
                                <Checkbox
                                  checked={selectedSet.has(acc.id)}
                                  onChange={() =>
                                    handleAccountCheckbox(user.id, acc.id)
                                  }
                                />
                              </ListItemAvatar>

                              <ListItemText
                                primary={acc.name}
                                secondary={`Investment: $${acc.investment}`}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    </Collapse>
                  </Paper>
                );
              })}
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <AddUserDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveUser}
        loading={addUserLoading}
        initialData={selectedUser}
      />

      <AccountDialog
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onSave={handleSaveAccount}
        loading={accountLoading}
        initialData={selectedAccount}
      />
    </>
  );
};

export default EnhancedAccountsPanel;
