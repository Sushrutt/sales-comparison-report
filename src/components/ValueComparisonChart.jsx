import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Paper, Typography } from "@mui/material";

// ₹ formatter for Y-axis
const formatCurrency = (value) => {
  if (value >= 10000000) return `${(value / 10000000).toFixed(1)} Cr`;
  if (value >= 100000) return `${(value / 100000).toFixed(1)} L`;
  return value;
};

export default function ValueComparisonChart({ data }) {
  const chartData = data.map((r) => ({
    branch: r.branch,
    lmtd: Number(r.total_lmtd_value.replace(/[₹,]/g, "")),
    mtd: Number(r.total_mtd_value.replace(/[₹,]/g, "")),
  }));

  return (
    <Paper
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 2,
      }}
    >
      <Typography variant="h6" gutterBottom>
        LMTD vs MTD Sales Value Comparison
      </Typography>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="branch" hide />
          <YAxis tickFormatter={formatCurrency} width={70} />
          <Tooltip
            formatter={(value) => `₹${value.toLocaleString()}`}
          />
          <Bar dataKey="lmtd" fill="#2563eb" name="LMTD Value" />
          <Bar dataKey="mtd" fill="#22c55e" name="MTD Value" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}
