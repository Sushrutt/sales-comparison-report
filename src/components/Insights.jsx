import { Grid, Paper, Typography } from "@mui/material";

function StatCard({ title, value, color }) {
  return (
    <Paper
      sx={{
        p: 3,
        height: "100%",
        backdropFilter: "blur(10px)",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(255,255,255,0.7))",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <Typography variant="body2">{title}</Typography>
      <Typography variant="h6" color={color}>
        {value}
      </Typography>
    </Paper>
  );
}

export default function Insights({ data }) {
  const lmtd = data.reduce(
    (s, r) => s + Number(r.total_lmtd_value.replace(/[₹,]/g, "")),
    0
  );

  const mtd = data.reduce(
    (s, r) => s + Number(r.total_mtd_value.replace(/[₹,]/g, "")),
    0
  );

  const growth = ((mtd - lmtd) / lmtd) * 100;

  return (
    <Grid container spacing={3} mb={4}>
      <Grid item xs={12} md={4}>
        <StatCard title="Total LMTD Value" value={`₹${lmtd.toLocaleString()}`} />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard title="Total MTD Value" value={`₹${mtd.toLocaleString()}`} />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard
          title="Overall Growth"
          value={`${growth.toFixed(2)}%`}
          color={growth >= 0 ? "success.main" : "error.main"}
        />
      </Grid>
    </Grid>
  );
}
