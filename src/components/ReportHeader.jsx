import { Box, Typography, Divider, Chip } from "@mui/material";

export default function ReportHeader() {
  return (
    <Box mb={5}>
      <Typography variant="h4" gutterBottom>
        Sales Comparison Report
      </Typography>

      <Typography variant="body2" mb={2}>
        Branch-wise analytical comparison of LMTD and MTD sales performance
      </Typography>

      {/* Only Live Data badge */}
      <Box mb={2}>
        <Chip label="Live Data" color="primary" size="small" />
      </Box>

      <Divider />
    </Box>
  );
}
