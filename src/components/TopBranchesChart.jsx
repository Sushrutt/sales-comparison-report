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

export default function TopBranchesChart({ data }) {
  const top5 = [...data]
    .sort(
      (a, b) =>
        Number(b.total_lmtd_value.replace(/[₹,]/g, "")) -
        Number(a.total_lmtd_value.replace(/[₹,]/g, ""))
    )
    .slice(0, 5)
    .map((r) => ({
      branch: r.branch.replace(" BRANCH", ""),
      value: Number(r.total_lmtd_value.replace(/[₹,]/g, "")),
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
        Top 5 Branches by LMTD Sales Value
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={top5}
          margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="branch"
            angle={-10}
            textAnchor="end"
            height={50}
          />
          <YAxis tickFormatter={formatCurrency} width={70} />
          <Tooltip
            formatter={(value) => `₹${value.toLocaleString()}`}
          />
          <Bar dataKey="value" fill="#f97316" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}
