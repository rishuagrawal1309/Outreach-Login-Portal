import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  CircularProgress,
  Button,
} from "@mui/material";
import { getPlacements } from "../api/placementApi";

export default function PlacementListPage() {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPlacements();
        setPlacements(data);
      } catch (err) {
        setError(err.message || "Failed to load placements");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading)
    return (
      <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
        <CircularProgress size={32} />
      </Box>
    );

  if (error)
    return (
      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body1" color="error" sx={{ mb: 1 }}>
          {error}
        </Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </Box>
    );

  if (placements.length === 0)
    return (
      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography>No placements found.</Typography>
      </Box>
    );

  // Filter logic
  const filtered = placements.filter((p) => {
    const text = search.toLowerCase();
    return (
      p.organisation?.name?.toLowerCase().includes(text) ||
      p.profile?.toLowerCase().includes(text) ||
      String(p.minimumGrade).includes(text) ||
      String(p.maximumIntake).includes(text)
    );
  });

  return (
    <Box
      sx={{
        maxWidth: 900,
        margin: "auto",
        mt: 4,
        p: 3,
        borderRadius: 3,
        boxShadow: "0 3px 15px rgba(0,0,0,0.1)",
        background: "linear-gradient(135deg, #eef2ff 0%, #f8f9ff 100%)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            background: "linear-gradient(to right, #4158D0, #C850C0, #FFCC70)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Placement Offers
        </Typography>

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            fontSize: "14px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            outline: "none",
            width: "210px",
            boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
          }}
        />
      </Box>

      {/* Table */}
      <Paper
        elevation={5}
        sx={{ borderRadius: 2, overflow: "hidden" }}
      >
        <Table size="small">
          <TableHead>
            <TableRow
              sx={{
                background: "linear-gradient(to right, #667eea, #764ba2)",
              }}
            >
              <TableCell sx={{ color: "white", fontSize: "14px" }}>
                Organisation
              </TableCell>
              <TableCell sx={{ color: "white", fontSize: "14px" }}>
                Profile
              </TableCell>
              <TableCell sx={{ color: "white", fontSize: "14px" }}>
                Min Grade
              </TableCell>
              <TableCell sx={{ color: "white", fontSize: "14px" }}>
                Max Intake
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.map((p, index) => (
              <TableRow
                key={p.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#ffffff" : "#f4f2ff",
                  "&:hover": {
                    backgroundColor: "#ece9ff",
                    cursor: "pointer",
                  },
                }}
              >
                <TableCell sx={{ fontSize: "13px" }}>
                  {p.organisation?.name}
                </TableCell>
                <TableCell sx={{ fontSize: "13px" }}>{p.profile}</TableCell>
                <TableCell sx={{ fontSize: "13px" }}>
                  {p.minimumGrade}
                </TableCell>
                <TableCell sx={{ fontSize: "13px" }}>
                  {p.maximumIntake}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Footer */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Button
          variant="contained"
          sx={{
            px: 3,
            py: 0.8,
            fontSize: "14px",
            fontWeight: "bold",
            borderRadius: 2,
            background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
            "&:hover": {
              background: "linear-gradient(90deg, #7c2bda 0%, #4a9dfc 100%)",
            },
          }}
          onClick={() => window.location.reload()}
        >
          Refresh
        </Button>
      </Box>
    </Box>
  );
}
