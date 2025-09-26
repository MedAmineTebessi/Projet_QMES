"use client"
import { useEffect, useState } from "react"
import {
  getAgents,
  createAgent,
  updateChefEquipe,
  updateNumEquipe,
  deleteAgent,
} from "@/src/app/api/AgentQualite/AgentQualite"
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
  Group as GroupIcon,
  Numbers as NumbersIcon,
  Badge as BadgeIcon,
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

const Agents = () => {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [currentAgent, setCurrentAgent] = useState(null)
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
    chefEquipe: "",
    numEquipe: "",
  })

  const [editFormData, setEditFormData] = useState({
    chefEquipe: "",
    numEquipe: "",
  })

  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    fetchAgents()
  }, [])

  const fetchAgents = async () => {
    try {
      setLoading(true)
      const res = await getAgents()
      setAgents(res.data)
    } catch (error) {
      console.error("Erreur lors du fetch des agents :", error.message)
      showSnackbar("Erreur lors du chargement des agents", "error")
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
    if (!addFormData.chefEquipe.trim()) errors.chefEquipe = "Chef d'équipe requis"
    if (!addFormData.numEquipe.trim()) errors.numEquipe = "Numéro d'équipe requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateEditForm = () => {
    const errors = {}
    if (!editFormData.chefEquipe.trim()) errors.chefEquipe = "Chef d'équipe requis"
    if (!editFormData.numEquipe.trim()) errors.numEquipe = "Numéro d'équipe requis"

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddAgent = () => {
    setAddModalOpen(true)
    setFormErrors({})
  }

  const handleAddModalClose = () => {
    setAddModalOpen(false)
    setAddFormData({
      matricule: "",
      nom: "",
      prenom: "",
      chefEquipe: "",
      numEquipe: "",
    })
    setFormErrors({})
  }

  const handleAddFormSubmit = async () => {
    if (!validateAddForm()) return

    try {
      setSubmitting(true)
      const formData = new FormData()
      formData.append("matricule", addFormData.matricule)
      formData.append("nom", addFormData.nom)
      formData.append("prenom", addFormData.prenom)
      formData.append("chefEquipe", addFormData.chefEquipe)
      formData.append("numEquipe", addFormData.numEquipe)

      await createAgent(formData)
      showSnackbar("Agent ajouté avec succès", "success")
      handleAddModalClose()
      fetchAgents()
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error.message)
      showSnackbar("Erreur lors de l'ajout de l'agent", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditAgent = (agent) => {
    setCurrentAgent(agent)
    setEditFormData({
      chefEquipe: agent.chefEquipe,
      numEquipe: agent.numEquipe.toString(),
    })
    setEditModalOpen(true)
    setFormErrors({})
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setCurrentAgent(null)
    setEditFormData({
      chefEquipe: "",
      numEquipe: "",
    })
    setFormErrors({})
  }

  const handleEditFormSubmit = async () => {
    if (!validateEditForm() || !currentAgent) return

    try {
      setSubmitting(true)

      // Update chef d'équipe if changed
      if (editFormData.chefEquipe !== currentAgent.chefEquipe) {
        await updateChefEquipe(currentAgent.matricule, editFormData.chefEquipe)
      }

      // Update numéro d'équipe if changed
      if (Number.parseInt(editFormData.numEquipe) !== currentAgent.numEquipe) {
        await updateNumEquipe(currentAgent.matricule, Number.parseInt(editFormData.numEquipe))
      }

      showSnackbar("Agent mis à jour avec succès", "success")
      handleEditModalClose()
      fetchAgents()
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error.message)
      showSnackbar("Erreur lors de la mise à jour de l'agent", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteAgent = (agent) => {
    setCurrentAgent(agent)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!currentAgent) return

    try {
      setSubmitting(true)
      await deleteAgent(currentAgent.matricule)
      showSnackbar("Agent supprimé avec succès", "success")
      setDeleteModalOpen(false)
      setCurrentAgent(null)
      fetchAgents()
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message)
      showSnackbar("Erreur lors de la suppression de l'agent", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const getTeamColor = (numEquipe: number) => {
    const colors = ["primary", "secondary", "success", "warning", "info"]
    return colors[numEquipe % colors.length]
  }

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
            <PersonIcon color="primary" />
            Liste des Agents Qualité
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gérez les agents qualité et leurs équipes
          </Typography>
        </Box>

        {/* Add Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddAgent}
            sx={{
              px: 3,
              py: 1,
              boxShadow: "0 2px 8px rgba(25, 118, 210, 0.15)",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.25)",
              },
            }}
          >
            Ajouter un Agent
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
                    <GroupIcon fontSize="small" />
                    Chef d'équipe
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <NumbersIcon fontSize="small" />
                    Équipe
                  </Box>
                </TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <CircularProgress size={24} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Chargement des agents...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : agents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      Aucun agent trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                agents.map((agent) => (
                  <TableRow
                    key={agent._id}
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
                        {agent.matricule}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {agent.nom} {agent.prenom}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {agent.chefEquipe}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`Équipe ${agent.numEquipe}`}
                        color={getTeamColor(agent.numEquipe)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="Modifier">
                          <IconButton
                            size="small"
                            onClick={() => handleEditAgent(agent)}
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
                            onClick={() => handleDeleteAgent(agent)}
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

        {/* Add Agent Modal */}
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
              Ajouter un Agent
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
                  label="Chef d'équipe"
                  value={addFormData.chefEquipe}
                  onChange={(e) => setAddFormData({ ...addFormData, chefEquipe: e.target.value })}
                  error={!!formErrors.chefEquipe}
                  helperText={formErrors.chefEquipe}
                  InputProps={{
                    startAdornment: <GroupIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Numéro d'équipe"
                  type="number"
                  value={addFormData.numEquipe}
                  onChange={(e) => setAddFormData({ ...addFormData, numEquipe: e.target.value })}
                  error={!!formErrors.numEquipe}
                  helperText={formErrors.numEquipe}
                  InputProps={{
                    startAdornment: <NumbersIcon sx={{ mr: 1, color: "text.secondary" }} />,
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

        {/* Edit Agent Modal */}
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
              Modifier l'Agent
            </Box>
            {currentAgent && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {currentAgent.nom} {currentAgent.prenom} ({currentAgent.matricule})
              </Typography>
            )}
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Chef d'équipe"
                  value={editFormData.chefEquipe}
                  onChange={(e) => setEditFormData({ ...editFormData, chefEquipe: e.target.value })}
                  error={!!formErrors.chefEquipe}
                  helperText={formErrors.chefEquipe}
                  InputProps={{
                    startAdornment: <GroupIcon sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Numéro d'équipe"
                  type="number"
                  value={editFormData.numEquipe}
                  onChange={(e) => setEditFormData({ ...editFormData, numEquipe: e.target.value })}
                  error={!!formErrors.numEquipe}
                  helperText={formErrors.numEquipe}
                  InputProps={{
                    startAdornment: <NumbersIcon sx={{ mr: 1, color: "text.secondary" }} />,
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
              Êtes-vous sûr de vouloir supprimer l'agent{" "}
              <strong>
                {currentAgent?.nom} {currentAgent?.prenom}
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

export default Agents
