import { Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function SalesTable({ data = [] }) {
  const columns = [
    {
      field: "rank",
      headerName: "Rank",
      width: 80,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "branch",
      headerName: "Branch",
      flex: 1.6,
    },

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

    {
      field: "zone",
      headerName: "Zone",
      width: 100,
      align: "center",
      headerAlign: "center",
    },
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
    <Paper
      elevation={3}
      sx={{
        mb: 4,
        p: 2,
        borderRadius: 2,
      }}
    >
      {/* SECTION HEADING */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          mb: 2,
        }}
      >
        Branch-wise Sales Data
      </Typography>

      {/* DATA GRID */}
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[10, 20, 50, 100]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
        }}
        disableRowSelectionOnClick
        disableColumnMenu
        sx={{
          height: 650,
          border: "none",
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#f5f7fb",
            fontWeight: "bold",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#f0f4ff",
          },
        }}
      />
    </Paper>
  );
}
