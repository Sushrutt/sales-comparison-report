import { useEffect, useState } from "react";
import { Box, Container, CircularProgress, Alert } from "@mui/material";
import { fetchSalesData } from "./services/api";

import ReportHeader from "./components/ReportHeader";
import Insights from "./components/Insights";
import ValueComparisonChart from "./components/ValueComparisonChart";
import TopBranchesChart from "./components/TopBranchesChart";
import SalesTable from "./components/SalesTable";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSalesData()
      .then(setData)
      .catch(() => setError("Failed to fetch data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #eef2ff 0%, #f8fafc 40%, #ffffff 100%)",
        py: 5,
      }}
    >
      <Container maxWidth="xl">
        <ReportHeader />
        <Insights data={data} />
        <ValueComparisonChart data={data} />
        <TopBranchesChart data={data} />
        <SalesTable data={data} />
      </Container>
    </Box>
  );
  
}
