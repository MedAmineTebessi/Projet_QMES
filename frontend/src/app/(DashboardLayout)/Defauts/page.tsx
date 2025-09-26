"use client"
import { useEffect, useState } from "react"
import { getDefauts, createDefaut, updateDefaut, deleteDefaut } from "@/src/app/api/defaut/Defaut"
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
  MenuItem,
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
  BugReport as BugReportIcon,
  Factory as FactoryIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Numbers as NumbersIcon,
  Warning as WarningIcon,
  Build as BuildIcon,
  Group as GroupIcon,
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

const Defauts = () => {
  const [defauts, setDefauts] = useState([])
  const [loading, setLoading] = useState(true)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [currentDefaut, setCurrentDefaut] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  })

  const initialFormData = {
    nomDefaut: "",
    typededefaut: "scrap",
    posteCreation: "",
    matriculeOperateurCreation: "",
    posteDetection: "",
    matriculeOperateurDetection: "",
    equipeDetection: 0,
    DateDetectionDefaut: "",
    nombredeDefaut: 0,
    quantitéproduite: 0,
  }

  const [addFormData, setAddFormData] = useState(initialFormData)
  const [editFormData, setEditFormData] = useState(initialFormData)
  const [formErrors, setFormErrors] = useState({})

  const fieldLabels = {
    nomDefaut: "Nom Défaut",
    typededefaut: "Type de Défaut",
    posteCreation: "Poste Création",
    matriculeOperateurCreation: "Matricule Opérateur Création",
    posteDetection: "Poste Détection",
    matriculeOperateurDetection: "Matricule Opérateur Détection",
    equipeDetection: "Équipe Détection",
    DateDetectionDefaut: "Date Détection",
    nombredeDefaut: "Nombre de Défaut",
    quantitéproduite: "Quantité Produite",
  }

  const fieldIcons = {
    nomDefaut: BugReportIcon,
    typededefaut: WarningIcon,
    posteCreation: FactoryIcon,
    matriculeOperateurCreation: PersonIcon,
    posteDetection: FactoryIcon,
    matriculeOperateurDetection: PersonIcon,
    equipeDetection: GroupIcon,
    DateDetectionDefaut: CalendarIcon,
    nombredeDefaut: NumbersIcon,
    quantitéproduite: NumbersIcon,
  }

  useEffect(() => {
    fetchDefauts()
  }, [])

  const fetchDefauts = async () => {
    try {
      setLoading(true)
      const res = await getDefauts()
      setDefauts(res.data)
    } catch (error) {
      console.error("Erreur lors du fetch des défauts :", error.message)
      showSnackbar("Erreur lors du chargement des défauts", "error")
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

  const validateForm = (formData) => {
    const errors = {}
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "nombredeDefaut" || key === "quantitéproduite") {
        if (value === null || value === undefined || value < 0) {
          errors[key] = "Valeur requise (≥ 0)"
        }
      } else {
        if (!value || value === "") {
          errors[key] = "Champ requis"
        }
      }
    })
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddDefaut = () => {
    setAddModalOpen(true)
    setFormErrors({})
  }

  const handleAddModalClose = () => {
    setAddModalOpen(false)
    setAddFormData(initialFormData)
    setFormErrors({})
  }

  const handleAddFormSubmit = async () => {
    if (!validateForm(addFormData)) return

    try {
      setSubmitting(true)
      await createDefaut(addFormData)
      showSnackbar("Défaut ajouté avec succès", "success")
      handleAddModalClose()
      fetchDefauts()
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error.message)
      showSnackbar("Erreur lors de l'ajout du défaut", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditDefaut = (defaut) => {
    setCurrentDefaut(defaut)
    setEditFormData({
      nomDefaut: defaut.nomDefaut ?? "",
      typededefaut: defaut.typededefaut ?? "scrap",
      posteCreation: defaut.posteCreation ?? "",
      matriculeOperateurCreation: defaut.matriculeOperateurCreation ?? "",
      posteDetection: defaut.posteDetection ?? "",
      matriculeOperateurDetection: defaut.matriculeOperateurDetection ?? "",
      equipeDetection: defaut.equipeDetection ?? 0,
      DateDetectionDefaut: defaut.DateDetectionDefaut ? defaut.DateDetectionDefaut.slice(0, 10) : "",
      nombredeDefaut: defaut.nombredeDefaut ?? 0,
      quantitéproduite: defaut.quantitéproduite ?? 0,
    })
    setEditModalOpen(true)
    setFormErrors({})
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setCurrentDefaut(null)
    setEditFormData(initialFormData)
    setFormErrors({})
  }

  const handleEditFormSubmit = async () => {
    if (!validateForm(editFormData) || !currentDefaut) return

    try {
      setSubmitting(true)
      await updateDefaut(currentDefaut._id, editFormData)
      showSnackbar("Défaut mis à jour avec succès", "success")
      handleEditModalClose()
      fetchDefauts()
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error.message)
      showSnackbar("Erreur lors de la mise à jour du défaut", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteDefaut = (defaut) => {
    setCurrentDefaut(defaut)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!currentDefaut) return

    try {
      setSubmitting(true)
      await deleteDefaut(currentDefaut._id)
      showSnackbar("Défaut supprimé avec succès", "success")
      setDeleteModalOpen(false)
      setCurrentDefaut(null)
      fetchDefauts()
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message)
      showSnackbar("Erreur lors de la suppression du défaut", "error")
    } finally {
      setSubmitting(false)
    }
  }

  const getDefautTypeColor = (type: string) => {
    return type === "scrap" ? "error" : "warning"
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ""
    return new Date(dateString).toLocaleDateString("fr-FR")
  }

  const renderFormField = (key: string, formData: any, setFormData: any, isEdit = false) => {
    const IconComponent = fieldIcons[key]

    if (key === "typededefaut") {
      return (
        <TextField
          select
          fullWidth
          label={fieldLabels[key]}
          value={formData.typededefaut}
          onChange={(e) => setFormData({ ...formData, typededefaut: e.target.value })}
          error={!!formErrors[key]}
          helperText={formErrors[key]}
          InputProps={{
            startAdornment: <WarningIcon sx={{ mr: 1, color: "text.secondary" }} />,
          }}
        >
          <MenuItem value="scrap">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip label="Scrap" color="error" size="small" />
            </Box>
          </MenuItem>
          <MenuItem value="retouche">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip label="Retouche" color="warning" size="small" />
            </Box>
          </MenuItem>
        </TextField>
      )
    }

    return (
      <TextField
        fullWidth
        type={
          key === "DateDetectionDefaut"
            ? "date"
            : key === "nombredeDefaut" || key === "quantitéproduite" || key === "equipeDetection"
              ? "number"
              : "text"
        }
        label={fieldLabels[key]}
        InputLabelProps={key === "DateDetectionDefaut" ? { shrink: true } : {}}
        value={formData[key] ?? ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            [key]:
              key === "nombredeDefaut" || key === "quantitéproduite" || key === "equipeDetection"
                ? Number(e.target.value) || 0
                : e.target.value,
          })
        }
        error={!!formErrors[key]}
        helperText={formErrors[key]}
        InputProps={{
          startAdornment: IconComponent ? <IconComponent sx={{ mr: 1, color: "text.secondary" }} /> : null,
        }}
      />
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
            <BugReportIcon color="primary" />
            Liste des Défauts
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gérez les défauts de production et leur suivi
          </Typography>
        </Box>

        {/* Add Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddDefaut}
            sx={{
              px: 3,
              py: 1,
              boxShadow: "0 2px 8px rgba(25, 118, 210, 0.15)",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.25)",
              },
            }}
          >
            Ajouter Défaut
          </Button>
        </Box>

        {/* Table */}
        <Box sx={{ width: "100%", overflow: "auto" }}>
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              overflow: "auto",
              maxWidth: "100%",
              "& .MuiTable-root": {
                minWidth: 1200, // Ensures table maintains minimum width
              },
            }}
          >
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Nom Défaut</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Poste Création</TableCell>
                  <TableCell>Opérateur Création</TableCell>
                  <TableCell>Poste Détection</TableCell>
                  <TableCell>Opérateur Détection</TableCell>
                  <TableCell>Équipe Détection</TableCell>
                  <TableCell>Date Détection</TableCell>
                  <TableCell align="center">Nombre</TableCell>
                  <TableCell align="center">Quantité</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={11} align="center" sx={{ py: 4 }}>
                      <CircularProgress size={24} />
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        Chargement des défauts...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : defauts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={11} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.secondary">
                        Aucun défaut trouvé
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  defauts.map((defaut) => (
                    <TableRow
                      key={defaut._id}
                      sx={{
                        "&:hover": {
                          backgroundColor: "action.hover",
                        },
                        "&:last-child td": { border: 0 },
                      }}
                    >
                      <TableCell>
                        <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                          {defaut.nomDefaut}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={defaut.typededefaut}
                          color={getDefautTypeColor(defaut.typededefaut)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{defaut.posteCreation}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                          {defaut.matriculeOperateurCreation}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{defaut.posteDetection}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                          {defaut.matriculeOperateurDetection}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`Équipe ${defaut.equipeDetection}`}
                          color="secondary"
                          size="small"
                          variant="outlined"
                          icon={<GroupIcon />}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{formatDate(defaut.DateDetectionDefaut)}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={defaut.nombredeDefaut} color="info" size="small" />
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={defaut.quantitéproduite} color="success" size="small" />
                      </TableCell>
                      <TableCell align="center">
                        <Stack direction="row" spacing={1} justifyContent="center">
                          <Tooltip title="Modifier">
                            <IconButton
                              size="small"
                              onClick={() => handleEditDefaut(defaut)}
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
                              onClick={() => handleDeleteDefaut(defaut)}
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
        </Box>

        {/* Add Defaut Modal */}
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
              Ajouter un Défaut
            </Box>
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              {/* Basic Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <BugReportIcon fontSize="small" />
                    Informations du Défaut
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("nomDefaut", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("typededefaut", addFormData, setAddFormData)}
                    </Grid>
                  </Grid>
                </Card>
              </Grid>

              {/* Creation Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <FactoryIcon fontSize="small" />
                    Informations de Création
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("posteCreation", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("matriculeOperateurCreation", addFormData, setAddFormData)}
                    </Grid>
                  </Grid>
                </Card>
              </Grid>

              {/* Detection Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <BuildIcon fontSize="small" />
                    Informations de Détection
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("posteDetection", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("matriculeOperateurDetection", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("equipeDetection", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("DateDetectionDefaut", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("nombredeDefaut", addFormData, setAddFormData)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("quantitéproduite", addFormData, setAddFormData)}
                    </Grid>
                  </Grid>
                </Card>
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

        {/* Edit Defaut Modal */}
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
              Modifier le Défaut
            </Box>
            {currentDefaut && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {currentDefaut.nomDefaut}
              </Typography>
            )}
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              {/* Basic Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <BugReportIcon fontSize="small" />
                    Informations du Défaut
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("nomDefaut", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("typededefaut", editFormData, setEditFormData, true)}
                    </Grid>
                  </Grid>
                </Card>
              </Grid>

              {/* Creation Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <FactoryIcon fontSize="small" />
                    Informations de Création
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("posteCreation", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("matriculeOperateurCreation", editFormData, setEditFormData, true)}
                    </Grid>
                  </Grid>
                </Card>
              </Grid>

              {/* Detection Information */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <BuildIcon fontSize="small" />
                    Informations de Détection
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("posteDetection", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      {renderFormField("matriculeOperateurDetection", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("equipeDetection", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("DateDetectionDefaut", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("nombredeDefaut", editFormData, setEditFormData, true)}
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      {renderFormField("quantitéproduite", editFormData, setEditFormData, true)}
                    </Grid>
                  </Grid>
                </Card>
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
              Êtes-vous sûr de vouloir supprimer le défaut <strong>{currentDefaut?.nomDefaut}</strong> ?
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

export default Defauts
