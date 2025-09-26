"use client";
import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Paper,
  Grid,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Chip,
  Alert,
  Snackbar,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import {
  Dashboard as DashboardIcon,
  TrendingUp as TrendingUpIcon,
  Group as GroupIcon,
  Today as TodayIcon,
  DateRange as DateRangeIcon,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import DashboardCard from "@/src/app/(DashboardLayout)/components/shared/DashboardCard";

ChartJS.register(CategoryScale, LinearScale, BarElement, ChartTooltip, Legend);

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
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
          fontSize: "0.875rem",
          padding: "8px 16px",
          "&.Mui-selected": {
            backgroundColor: "#1976d2",
            color: "#ffffff",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          },
        },
      },
    },
  },
});

const DefectsDashboard = ({ defauts }) => {
  const [filteredDefauts, setFilteredDefauts] = useState(defauts);
  const [localDefauts, setLocalDefauts] = useState(defauts);
  const [equipe, setEquipe] = useState("Toutes");
  const [ligne, setLigne] = useState("Toutes");
  const [typeDefaut, setTypeDefaut] = useState("Toutes");
  const [date, setDate] = useState("");
  const [typeFiltreDate, setTypeFiltreDate] = useState("jour"); // "jour" ou "duree"
  const [dateFin, setDateFin] = useState("");

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  const showSnackbar = (
    message: string,
    severity: "success" | "error" | "warning" | "info"
  ) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Update local state when props change
  useEffect(() => {
    setLocalDefauts(defauts);
    setFilteredDefauts(defauts);
  }, [defauts]);

  useEffect(() => {
    let temp = localDefauts;
    if (equipe && equipe !== "Toutes")
      temp = temp.filter((d) => d.equipeDetection?.toString() === equipe);
    if (ligne && ligne !== "Toutes")
      temp = temp.filter((d) => d.ligneProduction === ligne);
    if (typeDefaut && typeDefaut !== "Toutes")
      temp = temp.filter((d) => d.typededefaut === typeDefaut);

    // Filtrage par date amélioré
    if (date) {
      if (typeFiltreDate === "jour") {
        temp = temp.filter((d) => d.DateDetectionDefaut?.startsWith(date));
      } else if (typeFiltreDate === "duree" && dateFin) {
        temp = temp.filter((d) => {
          const defautDate = d.DateDetectionDefaut?.slice(0, 10);
          return defautDate && defautDate >= date && defautDate <= dateFin;
        });
      }
    }

    setFilteredDefauts(temp);
  }, [localDefauts, equipe, ligne, typeDefaut, date, dateFin, typeFiltreDate]);

  const handleDateTypeChange = (event, newType) => {
    if (newType !== null) {
      setTypeFiltreDate(newType);
      setDate("");
      setDateFin("");
    }
  };

  const getDefautTypeColor = (type: string) => {
    return type === "scrap" ? "error" : "warning";
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Chart data
  const labels = filteredDefauts.map((d) => d.nomDefaut);
  const nombreDefauts = filteredDefauts.map((d) => d.nombredeDefaut);
  const tauxDefaut = filteredDefauts.map((d) =>
    d.quantitéproduite !== 0
      ? ((d.nombredeDefaut / d.quantitéproduite) * 100).toFixed(2)
      : 0
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Nombre de défauts",
        data: nombreDefauts,
        backgroundColor: "rgba(25, 118, 210, 0.6)",
      },
      {
        label: "Taux de défaut (%)",
        data: tauxDefaut,
        backgroundColor: "rgba(255, 99, 132, 0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Graphique des défauts" },
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <DashboardCard title="">
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h6"
            sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}
          >
            <DashboardIcon color="primary" />
            Tableau de Bord des Défauts
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Analyse et gestion des défauts de production
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h4"
                color="primary.main"
                sx={{ fontWeight: 600 }}
              >
                {filteredDefauts.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Défauts
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h4"
                color="error.main"
                sx={{ fontWeight: 600 }}
              >
                {
                  filteredDefauts.filter((d) => d.typededefaut === "scrap")
                    .length
                }
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Scraps
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h4"
                color="warning.main"
                sx={{ fontWeight: 600 }}
              >
                {
                  filteredDefauts.filter((d) => d.typededefaut === "retouche")
                    .length
                }
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Retouches
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h4"
                color="info.main"
                sx={{ fontWeight: 600 }}
              >
                {filteredDefauts.reduce(
                  (sum, d) => sum + (d.quantitéproduite || 0),
                  0
                )}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Quantité
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h4"
                color="secondary.main"
                sx={{ fontWeight: 600 }}
              >
                {filteredDefauts.reduce(
                  (sum, d) => sum + (d.nombredeDefaut || 0),
                  0
                )}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Nombre Total Défauts
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Filters */}
        <Card sx={{ p: 3, mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
          >
            <TrendingUpIcon fontSize="small" />
            Filtres d'Analyse
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Équipe</InputLabel>
                <Select
                  value={equipe}
                  label="Équipe"
                  onChange={(e) => setEquipe(e.target.value)}
                >
                  <MenuItem value="Toutes">Toutes</MenuItem>
                  <MenuItem value="1">Équipe 1</MenuItem>
                  <MenuItem value="2">Équipe 2</MenuItem>
                  <MenuItem value="3">Équipe 3</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Ligne</InputLabel>
                <Select
                  value={ligne}
                  label="Ligne"
                  onChange={(e) => setLigne(e.target.value)}
                >
                  <MenuItem value="Toutes">Toutes</MenuItem>
                  <MenuItem value="1">Ligne 1</MenuItem>
                  <MenuItem value="2">Ligne 2</MenuItem>
                  <MenuItem value="3">Ligne 3</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Type de Défaut</InputLabel>
                <Select
                  value={typeDefaut}
                  label="Type de Défaut"
                  onChange={(e) => setTypeDefaut(e.target.value)}
                >
                  <MenuItem value="Toutes">Toutes</MenuItem>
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
                </Select>
              </FormControl>
            </Grid>

            {/* Modern Toggle Buttons for Date Filter Type */}
            <Grid item xs={12} sm={3}>
              <Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1, fontSize: "0.75rem" }}
                >
                  Filtre par Date
                </Typography>
                <ToggleButtonGroup
                  value={typeFiltreDate}
                  exclusive
                  onChange={handleDateTypeChange}
                  size="small"
                  fullWidth
                  sx={{
                    "& .MuiToggleButtonGroup-grouped": {
                      border: "1px solid rgba(0, 0, 0, 0.12)",
                      "&:not(:first-of-type)": {
                        borderLeft: "1px solid rgba(0, 0, 0, 0.12)",
                      },
                    },
                  }}
                >
                  <ToggleButton value="jour" sx={{ flex: 1 }}>
                    <TodayIcon sx={{ mr: 0.5, fontSize: "1rem" }} />
                    Jour
                  </ToggleButton>
                  <ToggleButton value="duree" sx={{ flex: 1 }}>
                    <DateRangeIcon sx={{ mr: 0.5, fontSize: "1rem" }} />
                    Période
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Grid>

            {/* Date Fields */}
            {typeFiltreDate === "jour" ? (
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Date"
                  InputLabelProps={{ shrink: true }}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                    },
                  }}
                />
              </Grid>
            ) : (
              <>
                <Grid item xs={12} sm={3}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Date de début"
                    InputLabelProps={{ shrink: true }}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Date de fin"
                    InputLabelProps={{ shrink: true }}
                    value={dateFin}
                    onChange={(e) => setDateFin(e.target.value)}
                    disabled={!date}
                    inputProps={{
                      min: date,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        "&.Mui-disabled": {
                          backgroundColor: "rgba(0, 0, 0, 0.04)",
                        },
                      },
                    }}
                  />
                </Grid>
              </>
            )}
          </Grid>
        </Card>

        {/* Chart */}
        <Card sx={{ p: 3, mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
          >
            <TrendingUpIcon fontSize="small" />
            Analyse Graphique
          </Typography>
          <Box sx={{ height: 400 }}>
            <Bar data={data} options={options} />
          </Box>
        </Card>

        {/* Table with Horizontal Scroll */}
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
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDefauts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.secondary">
                        Aucun défaut trouvé
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDefauts.map((defaut) => (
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
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 500 }}
                        >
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
                        <Typography variant="body2">
                          {defaut.posteCreation}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: "monospace" }}
                        >
                          {defaut.matriculeOperateurCreation}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {defaut.posteDetection}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: "monospace" }}
                        >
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
                        <Typography variant="body2">
                          {formatDate(defaut.DateDetectionDefaut)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={defaut.nombredeDefaut}
                          color="info"
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={defaut.quantitéproduite}
                          color="success"
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={handleSnackbarClose}
            severity={snackbar.severity}
            variant="filled"
            sx={{ borderRadius: 2 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </DashboardCard>
    </ThemeProvider>
  );
};

export default DefectsDashboard;
