"use client"
import { useEffect, useState } from "react"
import {
  getChefsEquipe,
  createChefEquipe,
  updateChefEquipe,
  deleteChefEquipe,
} from "@/src/app/api/chefEquipe/ChefEquipe"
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
  Card,
} from "@mui/material"
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  Badge as BadgeIcon,
  SupervisorAccount as SupervisorIcon,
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

const ChefsEquipe = () => {
  const [chefsEquipe, setChefsEquipe] = useState([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [currentChefEquipe, setCurrentChefEquipe] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  })

  // Add modal states
  const [numChefs, setNumChefs] = useState(0)
  const [chefsLigneInputs, setChefsLigneInputs] = useState([])
  const [addFormData, setAddFormData] = useState({
    matricule: "",
    nom: "",
    prenom: "",
  })

  // Edit modal states
  const [editNumChefs, setEditNumChefs] = useState(0)
  const [editChefsLigneInputs, setEditChefsLigneInputs] = useState([])

  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    fetchChefsEquipe()
  }, [])

  const fetchChefsEquipe = async () => {
    try {
      setLoading(true)
      const res = await getChefsEquipe()
      setChefsEquipe(res.data)
    } catch (error) {
      console.error("Erreur lors du fetch des chefs d'équipe :", error.message)
      showSnackbar("Erreur lors du chargement des chefs d'équipe", "error")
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
    if (numChefs <= 0) errors.numChefs = "Au moins un chef de ligne requis"
    if (chefsLigneInputs.some((c) => !c.trim())) errors.chefsLigne = "Tous les chefs de ligne sont requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateEditForm = () => {
    const errors = {}
    if (!currentChefEquipe?.nom?.trim()) errors.nom = "Nom requis"
    if (!currentChefEquipe?.prenom?.trim()) errors.prenom = "Prénom requis"
    if (editNumChefs <= 0) errors.editNumChefs = "Au moins un chef de ligne requis"
    if (editChefsLigneInputs.some((c) => !c.trim())) errors.editChefsLigne = "Tous les chefs de ligne sont requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddChefEquipe = () => {
    setAddModalOpen(true)
    setFormErrors({})
  }

  const handleAddModalClose = () => {
    setNumChefs(0)
    setChefsLigneInputs([])
    setAddModalOpen(false)
    setAddFormData({ matricule: "", nom: "", prenom: "" })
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
        chefsLigne: chefsLigneInputs.filter((c) => c.trim() !== ""),
      }

      await createChefEquipe(data)
      showSnackbar("Chef d'équipe ajouté avec succès", "success")
      handleAddModalClose()
      fetchChefsEquipe()
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error.message)
      showSnackbar("Erreur lors de l'ajout du chef d'équipe", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditChefEquipe = (chef) => {
    setCurrentChefEquipe({
      ...chef,
      nom: chef.nom,
      prenom: chef.prenom,
    })
    setEditNumChefs(chef.chefsLigne.length)
    setEditChefsLigneInputs([...chef.chefsLigne])
    setEditModalOpen(true)
    setFormErrors({})
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setCurrentChefEquipe(null)
    setEditNumChefs(0)
    setEditChefsLigneInputs([])
    setFormErrors({})
  }

  const handleEditFormSubmit = async () => {
    if (!validateEditForm() || !currentChefEquipe) return

    try {
      setSubmitting(true)
      const data = {
        nom: currentChefEquipe.nom,
        prenom: currentChefEquipe.prenom,
        chefsLigne: editChefsLigneInputs.filter((c) => c.trim() !== ""),
      }

      await updateChefEquipe(currentChefEquipe.matricule, data)
      showSnackbar("Chef d'équipe mis à jour avec succès", "success")
      handleEditModalClose()
      fetchChefsEquipe()
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error.message)
      showSnackbar("Erreur lors de la mise à jour du chef d'équipe", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteChefEquipe = (chef) => {
    setCurrentChefEquipe(chef)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!currentChefEquipe) return

    try {
      setSubmitting(true)
      await deleteChefEquipe(currentChefEquipe.matricule)
      showSnackbar("Chef d'équipe supprimé avec succès", "success")
      setDeleteModalOpen(false)
      setCurrentChefEquipe(null)
      fetchChefsEquipe()
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message)
      showSnackbar("Erreur lors de la suppression du chef d'équipe", "error")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
            <SupervisorIcon color="primary" />
            Liste des Chefs d'Équipe
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gérez les chefs d'équipe et leurs chefs de ligne
          </Typography>
        </Box>

        {/* Add Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddChefEquipe}
            sx={{
              px: 3,
              py: 1,
              boxShadow: "0 2px 8px rgba(25, 118, 210, 0.15)",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.25)",
              },
            }}
          >
            Ajouter Chef d'Équipe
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
                    <EngineeringIcon fontSize="small" />
                    Chefs de Ligne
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
                      Chargement des chefs d'équipe...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : chefsEquipe.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      Aucun chef d'équipe trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                chefsEquipe.map((chef) => (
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
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {chef.chefsLigne.map((chefLigne, index) => (
                          <Chip
                            key={index}
                            label={chefLigne}
                            size="small"
                            variant="outlined"
                            color="primary"
                            icon={<EngineeringIcon />}
                          />
                        ))}
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="Modifier">
                          <IconButton
                            size="small"
                            onClick={() => handleEditChefEquipe(chef)}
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
                            onClick={() => handleDeleteChefEquipe(chef)}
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

        {/* Add Chef Equipe Modal */}
        <Dialog
          open={addModalOpen}
          onClose={handleAddModalClose}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AddIcon color="primary" />
              Ajouter un Chef d'Équipe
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
                  label="Nombre de chefs de ligne"
                  type="number"
                  value={numChefs}
                  onChange={(e) => {
                    const count = Number.parseInt(e.target.value) || 0
                    setNumChefs(count)
                    setChefsLigneInputs(Array(count).fill(""))
                  }}
                  error={!!formErrors.numChefs}
                  helperText={formErrors.numChefs}
                  InputProps={{
                    startAdornment: <GroupIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Grid>
              {numChefs > 0 && (
                <Grid item xs={12}>
                  <Card variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                      <EngineeringIcon fontSize="small" />
                      Chefs de Ligne
                    </Typography>
                    <Grid container spacing={2}>
                      {chefsLigneInputs.map((chef, index) => (
                        <Grid item xs={12} sm={6} key={index}>
                          <TextField
                            fullWidth
                            label={`Chef de ligne ${index + 1}`}
                            value={chef}
                            onChange={(e) => {
                              const updated = [...chefsLigneInputs]
                              updated[index] = e.target.value
                              setChefsLigneInputs(updated)
                            }}
                            error={!!formErrors.chefsLigne && !chef.trim()}
                            size="small"
                          />
                        </Grid>
                      ))}
                    </Grid>
                    {formErrors.chefsLigne && (
                      <Typography variant="caption" color="error" sx={{ mt: 1, display: "block" }}>
                        {formErrors.chefsLigne}
                      </Typography>
                    )}
                  </Card>
                </Grid>
              )}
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

        {/* Edit Chef Equipe Modal */}
        <Dialog
          open={editModalOpen}
          onClose={handleEditModalClose}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <EditIcon color="primary" />
              Modifier le Chef d'Équipe
            </Box>
            {currentChefEquipe && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {currentChefEquipe.nom} {currentChefEquipe.prenom} ({currentChefEquipe.matricule})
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
                  value={currentChefEquipe?.nom || ""}
                  onChange={(e) =>
                    setCurrentChefEquipe({
                      ...currentChefEquipe,
                      nom: e.target.value,
                    })
                  }
                  error={!!formErrors.nom}
                  helperText={formErrors.nom}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Prénom"
                  value={currentChefEquipe?.prenom || ""}
                  onChange={(e) =>
                    setCurrentChefEquipe({
                      ...currentChefEquipe,
                      prenom: e.target.value,
                    })
                  }
                  error={!!formErrors.prenom}
                  helperText={formErrors.prenom}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Nombre de chefs de ligne"
                  type="number"
                  value={editNumChefs}
                  onChange={(e) => {
                    const count = Number.parseInt(e.target.value) || 0
                    setEditNumChefs(count)
                    setEditChefsLigneInputs((prev) => {
                      const newInputs = [...prev]
                      if (count > newInputs.length) {
                        return [...newInputs, ...Array(count - newInputs.length).fill("")]
                      } else {
                        return newInputs.slice(0, count)
                      }
                    })
                  }}
                  error={!!formErrors.editNumChefs}
                  helperText={formErrors.editNumChefs}
                  InputProps={{
                    startAdornment: <GroupIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Grid>
              {editNumChefs > 0 && (
                <Grid item xs={12}>
                  <Card variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                      <EngineeringIcon fontSize="small" />
                      Chefs de Ligne
                    </Typography>
                    <Grid container spacing={2}>
                      {editChefsLigneInputs.map((chef, index) => (
                        <Grid item xs={12} sm={6} key={index}>
                          <TextField
                            fullWidth
                            label={`Chef de ligne ${index + 1}`}
                            value={chef}
                            onChange={(e) => {
                              const updated = [...editChefsLigneInputs]
                              updated[index] = e.target.value
                              setEditChefsLigneInputs(updated)
                            }}
                            error={!!formErrors.editChefsLigne && !chef.trim()}
                            size="small"
                          />
                        </Grid>
                      ))}
                    </Grid>
                    {formErrors.editChefsLigne && (
                      <Typography variant="caption" color="error" sx={{ mt: 1, display: "block" }}>
                        {formErrors.editChefsLigne}
                      </Typography>
                    )}
                  </Card>
                </Grid>
              )}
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
              Êtes-vous sûr de vouloir supprimer le chef d'équipe{" "}
              <strong>
                {currentChefEquipe?.nom} {currentChefEquipe?.prenom}
              </strong>{" "}
              ?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Cette action supprimera également tous les chefs de ligne associés.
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

export default ChefsEquipe
