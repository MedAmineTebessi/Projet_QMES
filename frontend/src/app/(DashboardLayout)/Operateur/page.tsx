"use client"
import { useEffect, useState } from "react"
import { getOperateurs, createOperateur, updateOperateur, deleteOperateur } from "@/src/app/api/operateur/Operateur"
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  TableContainer,
  IconButton,
  Tooltip,
  Alert,
  Snackbar,
  CircularProgress,
  Divider,
  Avatar,
} from "@mui/material"
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
  Work as WorkIcon,
} from "@mui/icons-material"
import { createTheme, ThemeProvider } from "@mui/material/styles"
import DashboardCard from "@/src/app/(DashboardLayout)/components/shared/DashboardCard"

// Custom theme for professional blue/gray color scheme
const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
    },
    secondary: {
      main: "#546e7a",
      light: "#78909c",
      dark: "#37474f",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
    text: {
      primary: "#1e293b",
      secondary: "#64748b",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 600,
      fontSize: "1.125rem",
    },
    subtitle1: {
      fontWeight: 500,
      fontSize: "0.875rem",
    },
    body2: {
      fontSize: "0.875rem",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: "#f1f5f9",
          fontWeight: 600,
          fontSize: "0.875rem",
          color: "#475569",
        },
      },
    },
  },
})

const Operateurs = () => {
  const [operateurs, setOperateurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [currentOperateur, setCurrentOperateur] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  })

  // Form states
  const [addFormData, setAddFormData] = useState({
    matricule: "",
    nom: "",
    prenom: "",
  })

  const [editFormData, setEditFormData] = useState({
    nom: "",
    prenom: "",
  })

  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    fetchOperateurs()
  }, [])

  const fetchOperateurs = async () => {
    try {
      setLoading(true)
      const res = await getOperateurs()
      setOperateurs(res.data)
    } catch (error) {
      console.error("Erreur lors du fetch des opérateurs :", error.message)
      showSnackbar("Erreur lors du chargement des opérateurs", "error")
    } finally {
      setLoading(false)
    }
  }

  const showSnackbar = (message: string, severity: "success" | "error" | "warning" | "info") => {
    setSnackbar({ open: true, message, severity })
  }

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  const validateAddForm = () => {
    const errors = {}
    if (!addFormData.matricule.trim()) errors.matricule = "Matricule requis"
    if (!addFormData.nom.trim()) errors.nom = "Nom requis"
    if (!addFormData.prenom.trim()) errors.prenom = "Prénom requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateEditForm = () => {
    const errors = {}
    if (!editFormData.nom.trim()) errors.nom = "Nom requis"
    if (!editFormData.prenom.trim()) errors.prenom = "Prénom requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddOperateur = () => {
    setAddModalOpen(true)
    setFormErrors({})
  }

  const handleAddModalClose = () => {
    setAddModalOpen(false)
    setAddFormData({
      matricule: "",
      nom: "",
      prenom: "",
    })
    setFormErrors({})
  }

  const handleAddFormSubmit = async () => {
    if (!validateAddForm()) return

    try {
      setSubmitting(true)
      await createOperateur(addFormData)
      showSnackbar("Opérateur ajouté avec succès", "success")
      handleAddModalClose()
      fetchOperateurs()
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error.message)
      showSnackbar("Erreur lors de l'ajout de l'opérateur", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditOperateur = (operateur) => {
    setCurrentOperateur(operateur)
    setEditFormData({
      nom: operateur.nom,
      prenom: operateur.prenom,
    })
    setEditModalOpen(true)
    setFormErrors({})
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setCurrentOperateur(null)
    setEditFormData({
      nom: "",
      prenom: "",
    })
    setFormErrors({})
  }

  const handleEditFormSubmit = async () => {
    if (!validateEditForm() || !currentOperateur) return

    try {
      setSubmitting(true)
      await updateOperateur(currentOperateur.matricule, editFormData)
      showSnackbar("Opérateur mis à jour avec succès", "success")
      handleEditModalClose()
      fetchOperateurs()
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error.message)
      showSnackbar("Erreur lors de la mise à jour de l'opérateur", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteOperateur = (operateur) => {
    setCurrentOperateur(operateur)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!currentOperateur) return

    try {
      setSubmitting(true)
      await deleteOperateur(currentOperateur.matricule)
      showSnackbar("Opérateur supprimé avec succès", "success")
      setDeleteModalOpen(false)
      setCurrentOperateur(null)
      fetchOperateurs()
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message)
      showSnackbar("Erreur lors de la suppression de l'opérateur", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const getInitials = (nom: string, prenom: string) => {
    return `${nom.charAt(0)}${prenom.charAt(0)}`.toUpperCase()
  }

  const getAvatarColor = (matricule: string) => {
    const colors = ["#1976d2", "#388e3c", "#f57c00", "#7b1fa2", "#d32f2f", "#0288d1"]
    const hash = matricule.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[hash % colors.length]
  }

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
            <WorkIcon color="primary" />
            Liste des Opérateurs
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gérez les opérateurs de production
          </Typography>
        </Box>

        {/* Add Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddOperateur}
            sx={{
              px: 3,
              py: 1,
              boxShadow: "0 2px 8px rgba(25, 118, 210, 0.15)",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.25)",
              },
            }}
          >
            Ajouter Opérateur
          </Button>
        </Box>

        {/* Table */}
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <BadgeIcon fontSize="small" />
                    Matricule
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <PersonIcon fontSize="small" />
                    Opérateur
                  </Box>
                </TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                    <CircularProgress size={24} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Chargement des opérateurs...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : operateurs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      Aucun opérateur trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                operateurs.map((operateur) => (
                  <TableRow
                    key={operateur._id}
                    sx={{
                      "&:hover": {
                        backgroundColor: "action.hover",
                      },
                      "&:last-child td": { border: 0 },
                    }}
                  >
                    <TableCell>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: "monospace",
                          backgroundColor: "action.selected",
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                          display: "inline-block",
                        }}
                      >
                        {operateur.matricule}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar
                          sx={{
                            bgcolor: getAvatarColor(operateur.matricule),
                            width: 40,
                            height: 40,
                            fontSize: "0.875rem",
                            fontWeight: 600,
                          }}
                        >
                          {getInitials(operateur.nom, operateur.prenom)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                            {operateur.nom} {operateur.prenom}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Opérateur de production
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="Modifier">
                          <IconButton
                            size="small"
                            onClick={() => handleEditOperateur(operateur)}
                            sx={{
                              color: "primary.main",
                              "&:hover": { backgroundColor: "primary.50" },
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Supprimer">
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteOperateur(operateur)}
                            sx={{
                              color: "error.main",
                              "&:hover": { backgroundColor: "error.50" },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add Operateur Modal */}
        <Dialog
          open={addModalOpen}
          onClose={handleAddModalClose}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AddIcon color="primary" />
              Ajouter un Opérateur
            </Box>
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Matricule"
                  value={addFormData.matricule}
                  onChange={(e) => setAddFormData({ ...addFormData, matricule: e.target.value })}
                  error={!!formErrors.matricule}
                  helperText={formErrors.matricule}
                  InputProps={{
                    startAdornment: <BadgeIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Nom"
                  value={addFormData.nom}
                  onChange={(e) => setAddFormData({ ...addFormData, nom: e.target.value })}
                  error={!!formErrors.nom}
                  helperText={formErrors.nom}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Prénom"
                  value={addFormData.prenom}
                  onChange={(e) => setAddFormData({ ...addFormData, prenom: e.target.value })}
                  error={!!formErrors.prenom}
                  helperText={formErrors.prenom}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <Divider />
          <DialogActions sx={{ p: 3, gap: 1 }}>
            <Button onClick={handleAddModalClose} variant="outlined" disabled={submitting}>
              Annuler
            </Button>
            <Button
              onClick={handleAddFormSubmit}
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} /> : <AddIcon />}
            >
              {submitting ? "Ajout..." : "Ajouter"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Operateur Modal */}
        <Dialog
          open={editModalOpen}
          onClose={handleEditModalClose}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <EditIcon color="primary" />
              Modifier l'Opérateur
            </Box>
            {currentOperateur && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {currentOperateur.nom} {currentOperateur.prenom} ({currentOperateur.matricule})
              </Typography>
            )}
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Nom"
                  value={editFormData.nom}
                  onChange={(e) => setEditFormData({ ...editFormData, nom: e.target.value })}
                  error={!!formErrors.nom}
                  helperText={formErrors.nom}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Prénom"
                  value={editFormData.prenom}
                  onChange={(e) => setEditFormData({ ...editFormData, prenom: e.target.value })}
                  error={!!formErrors.prenom}
                  helperText={formErrors.prenom}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <Divider />
          <DialogActions sx={{ p: 3, gap: 1 }}>
            <Button onClick={handleEditModalClose} variant="outlined" disabled={submitting}>
              Annuler
            </Button>
            <Button
              onClick={handleEditFormSubmit}
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} /> : <EditIcon />}
            >
              {submitting ? "Modification..." : "Modifier"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Modal */}
        <Dialog
          open={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          maxWidth="xs"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <DeleteIcon color="error" />
              Confirmer la suppression
            </Box>
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Typography>
              Êtes-vous sûr de vouloir supprimer l'opérateur{" "}
              <strong>
                {currentOperateur?.nom} {currentOperateur?.prenom}
              </strong>{" "}
              ?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Cette action est irréversible.
            </Typography>
          </DialogContent>
          <Divider />
          <DialogActions sx={{ p: 3, gap: 1 }}>
            <Button onClick={() => setDeleteModalOpen(false)} variant="outlined" disabled={submitting}>
              Annuler
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              variant="contained"
              color="error"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} /> : <DeleteIcon />}
            >
              {submitting ? "Suppression..." : "Supprimer"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert onClose={handleSnackbarClose} severity={snackbar.severity} variant="filled" sx={{ borderRadius: 2 }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </DashboardCard>
    </ThemeProvider>
  )
}

export default Operateurs
