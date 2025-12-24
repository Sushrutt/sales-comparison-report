
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import {
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#2563eb" },
    secondary: { main: "#22c55e" },
    background: {
      default: "#f8fafc",
      paper: "rgba(255,255,255,0.85)",
    },
  },
  typography: {
    fontFamily: `"Inter", "Segoe UI", Roboto, sans-serif`,
    h4: { fontWeight: 700, letterSpacing: "-0.5px" },
    h6: { fontWeight: 600 },
    body2: { color: "#475569" },
  },
  shape: { borderRadius: 14 },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
