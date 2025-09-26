"use client"
import { useEffect, useState } from "react"
import {
  getChefsDeLigne,
  createChefDeLigne,
  updateChefDeLigne,
  deleteChefDeLigne,
} from "@/src/app/api/chefDeLigne/ChefDeLigne"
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
  Chip,
  IconButton,
  Tooltip,
  Alert,
  Snackbar,
  CircularProgress,
  Divider,
} from "@mui/material"
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Factory as FactoryIcon,
  Badge as BadgeIcon,
  Engineering as EngineeringIcon,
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

const ChefsDeLigne = () => {
  const [chefs, setChefs] = useState([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [currentChef, setCurrentChef] = useState(null)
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
    ligneProduction: "",
  })

  const [editFormData, setEditFormData] = useState({
    nom: "",
    prenom: "",
    ligneProduction: "",
  })

  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    fetchChefs()
  }, [])

  const fetchChefs = async () => {
    try {
      setLoading(true)
      const res = await getChefsDeLigne()
      setChefs(res.data)
    } catch (error) {
      console.error("Erreur lors du fetch des chefs de ligne :", error.message)
      showSnackbar("Erreur lors du chargement des chefs de ligne", "error")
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
    if (!addFormData.ligneProduction.trim()) errors.ligneProduction = "Ligne de production requise"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateEditForm = () => {
    const errors = {}
    if (!editFormData.nom.trim()) errors.nom = "Nom requis"
    if (!editFormData.prenom.trim()) errors.prenom = "Prénom requis"
    if (!editFormData.ligneProduction.trim()) errors.ligneProduction = "Ligne de production requise"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddChef = () => {
    setAddModalOpen(true)
    setFormErrors({})
  }

  const handleAddModalClose = () => {
    setAddModalOpen(false)
    setAddFormData({
      matricule: "",
      nom: "",
      prenom: "",
      ligneProduction: "",
    })
    setFormErrors({})
  }

  const handleAddFormSubmit = async () => {
    if (!validateAddForm()) return

    try {
      setSubmitting(true)
      const data = {
        matricule: addFormData.matricule,
        nom: addFormData.nom,
        prenom: addFormData.prenom,
        ligneProduction: addFormData.ligneProduction,
      }

      await createChefDeLigne(data)
      showSnackbar("Chef de ligne ajouté avec succès", "success")
      handleAddModalClose()
      fetchChefs()
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error.message)
      showSnackbar("Erreur lors de l'ajout du chef de ligne", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditChef = (chef) => {
    setCurrentChef(chef)
    setEditFormData({
      nom: chef.nom,
      prenom: chef.prenom,
      ligneProduction: chef.ligneProduction,
    })
    setEditModalOpen(true)
    setFormErrors({})
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setCurrentChef(null)
    setEditFormData({
      nom: "",
      prenom: "",
      ligneProduction: "",
    })
    setFormErrors({})
  }

  const handleEditFormSubmit = async () => {
    if (!validateEditForm() || !currentChef) return

    try {
      setSubmitting(true)
      const data = {
        nom: editFormData.nom,
        prenom: editFormData.prenom,
        ligneProduction: editFormData.ligneProduction,
      }

      await updateChefDeLigne(currentChef.matricule, data)
      showSnackbar("Chef de ligne mis à jour avec succès", "success")
      handleEditModalClose()
      fetchChefs()
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error.message)
      showSnackbar("Erreur lors de la mise à jour du chef de ligne", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteChef = (chef) => {
    setCurrentChef(chef)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!currentChef) return

    try {
      setSubmitting(true)
      await deleteChefDeLigne(currentChef.matricule)
      showSnackbar("Chef de ligne supprimé avec succès", "success")
      setDeleteModalOpen(false)
      setCurrentChef(null)
      fetchChefs()
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message)
      showSnackbar("Erreur lors de la suppression du chef de ligne", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const getProductionLineColor = (ligne: string) => {
    const colors = ["primary", "secondary", "success", "warning", "info", "error"]
    const hash = ligne.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[hash % colors.length]
  }

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
            <EngineeringIcon color="primary" />
            Liste des Chefs de Ligne
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gérez les chefs de ligne et leurs lignes de production
          </Typography>
        </Box>

        {/* Add Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddChef}
            sx={{
              px: 3,
              py: 1,
              boxShadow: "0 2px 8px rgba(25, 118, 210, 0.15)",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.25)",
              },
            }}
          >
            Ajouter Chef de Ligne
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
                    Nom & Prénom
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <FactoryIcon fontSize="small" />
                    Ligne de production
                  </Box>
                </TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                    <CircularProgress size={24} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Chargement des chefs de ligne...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : chefs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      Aucun chef de ligne trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                chefs.map((chef) => (
                  <TableRow
                    key={chef._id}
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
                        {chef.matricule}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {chef.nom} {chef.prenom}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={chef.ligneProduction}
                        color={getProductionLineColor(chef.ligneProduction)}
                        size="small"
                        variant="outlined"
                        icon={<FactoryIcon />}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="Modifier">
                          <IconButton
                            size="small"
                            onClick={() => handleEditChef(chef)}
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
                            onClick={() => handleDeleteChef(chef)}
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

        {/* Add Chef Modal */}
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
              Ajouter un Chef de Ligne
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
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Ligne de production"
                  value={addFormData.ligneProduction}
                  onChange={(e) => setAddFormData({ ...addFormData, ligneProduction: e.target.value })}
                  error={!!formErrors.ligneProduction}
                  helperText={formErrors.ligneProduction}
                  InputProps={{
                    startAdornment: <FactoryIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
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

        {/* Edit Chef Modal */}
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
              Modifier le Chef de Ligne
            </Box>
            {currentChef && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {currentChef.nom} {currentChef.prenom} ({currentChef.matricule})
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
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Ligne de production"
                  value={editFormData.ligneProduction}
                  onChange={(e) => setEditFormData({ ...editFormData, ligneProduction: e.target.value })}
                  error={!!formErrors.ligneProduction}
                  helperText={formErrors.ligneProduction}
                  InputProps={{
                    startAdornment: <FactoryIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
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
              Êtes-vous sûr de vouloir supprimer le chef de ligne{" "}
              <strong>
                {currentChef?.nom} {currentChef?.prenom}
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

export default ChefsDeLigne
