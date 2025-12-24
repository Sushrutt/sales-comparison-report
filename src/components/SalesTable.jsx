import { Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function SalesTable({ data = [] }) {
  const columns = [
    { field: "rank", headerName: "Rank", width: 80 },

    { field: "branch", headerName: "Branch", flex: 1.5 },

    {
      field: "lmtdValue",
      headerName: "LMTD Value (₹)",
      flex: 1,
      align: "right",
      headerAlign: "right",
    },
    {
      field: "mtdValue",
      headerName: "MTD Value (₹)",
      flex: 1,
      align: "right",
      headerAlign: "right",
    },

    {
      field: "valueGrowth",
      headerName: "Value Growth (%)",
      flex: 1,
      align: "right",
      headerAlign: "right",
      renderCell: (params) => (
        <span
          style={{
            color: params.value >= 0 ? "#16a34a" : "#dc2626",
            fontWeight: 600,
          }}
        >
          {params.value?.toFixed(2)}%
        </span>
      ),
    },

    {
      field: "lmtdVol",
      headerName: "LMTD Vol",
      flex: 0.8,
      align: "right",
      headerAlign: "right",
    },
    {
      field: "mtdVol",
      headerName: "MTD Vol",
      flex: 0.8,
      align: "right",
      headerAlign: "right",
    },

    {
      field: "volumeGrowth",
      headerName: "Vol Growth (%)",
      flex: 1,
      align: "right",
      headerAlign: "right",
      renderCell: (params) => (
        <span
          style={{
            color: params.value >= 0 ? "#16a34a" : "#dc2626",
            fontWeight: 600,
          }}
        >
          {params.value?.toFixed(2)}%
        </span>
      ),
    },

    { field: "zone", headerName: "Zone", width: 100 },
  ];

  const rows = data.map((r, index) => ({
    id: index,
    rank: r.rank,
    branch: r.branch,
    lmtdValue: r.total_lmtd_value,
    mtdValue: r.total_mtd_value,
    valueGrowth: r.total_value_growth,
    lmtdVol: r.total_lmtd_volume,
    mtdVol: r.total_mtd_volume,
    volumeGrowth: r.total_volume_growth,
    zone: r.zone_name,
  }));

  return (
    <>
      <Typography variant="h6" mb={2}>
        Branch-wise Sales Data
      </Typography>

      <Paper sx={{ height: 700, mb: 4 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10, 20, 50]}
          disableRowSelectionOnClick
          disableColumnMenu
        />
      </Paper>
    </>
  );
}
