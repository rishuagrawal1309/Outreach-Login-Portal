import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Box,
  MenuItem,
  Typography,
  Chip,
  Select,
  InputLabel,
  FormControl,
  Divider,
  Paper,
} from "@mui/material";
import { getMetaData, createPlacement, logout } from "../api/placementApi";
import { useNavigate } from "react-router-dom";
import Layout from "./Layout";

export default function CreatePlacementForm() {
  const navigate = useNavigate();
  const [meta, setMeta] = useState(null);

  const [form, setForm] = useState({
    organisationId: "",
    profile: "",
    description: "",
    minimumGrade: "",
    maximumIntake: "",
    domainIds: [],
    specialisationIds: [],
  });

  useEffect(() => {
    getMetaData().then(setMeta);
  }, []);

  const handleSubmit = async () => {
    if (!form.organisationId) return alert("Select an organisation");

    if (!form.profile.trim()) return alert("Profile is required");

    if (!form.description.trim()) return alert("Description is required");

    if (!form.minimumGrade) return alert("Minimum grade is required");

    if (!form.maximumIntake) return alert("Maximum intake is required");

    const payload = {
      organisationId: Number(form.organisationId),
      profile: form.profile,
      description: form.description,
      minimumGrade: Number(form.minimumGrade),
      maximumIntake: Number(form.maximumIntake),
      domainIds: form.domainIds.map(Number),
      specialisationIds: form.specialisationIds.map(Number),
    };

    try {
      await createPlacement(payload);
      alert("Placement Created Successfully");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  if (!meta) return <div>Loading...</div>;

  return (
  <Box
    sx={{
      minHeight: "100vh",
      background: "#f5f7fa",
      p: 2,
    }}
  >
    <Paper
      sx={{
        maxWidth: 520,
        margin: "auto",
        p: 2.5,
        borderRadius: 2,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#ffffff",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 1.5,
          fontWeight: 600,
          textAlign: "center",
          color: "#4e54c8",
          fontSize: "20px",
        }}
      >
        Create Placement Offer
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {/* View Placements */}
      <Button
        variant="outlined"
        fullWidth
        sx={{
          mb: 2,
          py: 0.6,
          fontSize: "13px",
          fontWeight: 500,
          borderRadius: 1.5,
          borderColor: "#4e54c8",
          color: "#4e54c8",
        }}
        onClick={() => navigate("/placements")}
      >
        View All Placements
      </Button>

      {/* Organisation */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel sx={{ fontSize: "14px" }}>Organisation</InputLabel>
        <Select
          label="Organisation"
          value={form.organisationId}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, organisationId: e.target.value }))
          }
          sx={{
            borderRadius: 1.5,
            background: "#fff",
            fontSize: "14px",
            height: "40px",
          }}
        >
          {meta.orgs.map((o) => (
            <MenuItem key={o.id} value={String(o.id)} sx={{ fontSize: "14px" }}>
              {o.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Profile */}
      <TextField
        fullWidth
        label="Profile"
        sx={{ mb: 2 }}
        value={form.profile}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, profile: e.target.value }))
        }
        InputProps={{
          sx: {
            borderRadius: 1.5,
            background: "#fff",
            fontSize: "14px",
            height: "40px",
          },
        }}
      />

      {/* Description */}
      <TextField
        fullWidth
        multiline
        rows={2}
        label="Description"
        sx={{ mb: 2 }}
        value={form.description}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, description: e.target.value }))
        }
        InputProps={{
          sx: {
            borderRadius: 1.5,
            background: "#fff",
            fontSize: "14px",
          },
        }}
      />

      {/* Grades */}
      <Box sx={{ display: "flex", gap: 1.5, mb: 2 }}>
        <TextField
          fullWidth
          type="number"
          label="Min Grade"
          value={form.minimumGrade}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, minimumGrade: e.target.value }))
          }
          InputProps={{
            sx: {
              borderRadius: 1.5,
              background: "#fff",
              fontSize: "14px",
              height: "40px",
            },
          }}
        />

        <TextField
          fullWidth
          type="number"
          label="Max Intake"
          value={form.maximumIntake}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, maximumIntake: e.target.value }))
          }
          InputProps={{
            sx: {
              borderRadius: 1.5,
              background: "#fff",
              fontSize: "14px",
              height: "40px",
            },
          }}
        />
      </Box>

      {/* Domains */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel sx={{ fontSize: "14px" }}>Domains</InputLabel>
        <Select
          multiple
          label="Domains"
          value={form.domainIds}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, domainIds: e.target.value }))
          }
          sx={{
            borderRadius: 1.5,
            background: "#fff",
            fontSize: "14px",
          }}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((id) => {
                const d = meta.domains.find((x) => x.id === Number(id));
                return (
                  <Chip
                    size="small"
                    key={id}
                    label={d?.program}
                    sx={{ fontSize: "11px", height: "22px" }}
                  />
                );
              })}
            </Box>
          )}
        >
          {meta.domains.map((d) => (
            <MenuItem key={d.id} value={String(d.id)} sx={{ fontSize: "14px" }}>
              {d.program}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Specialisations */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel sx={{ fontSize: "14px" }}>Specialisations</InputLabel>
        <Select
          multiple
          label="Specialisations"
          value={form.specialisationIds}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              specialisationIds: e.target.value,
            }))
          }
          sx={{
            borderRadius: 1.5,
            background: "#fff",
            fontSize: "14px",
          }}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((id) => {
                const s = meta.specs.find((x) => x.id === Number(id));
                return (
                  <Chip
                    size="small"
                    key={id}
                    label={s?.name}
                    sx={{ fontSize: "11px", height: "22px" }}
                  />
                );
              })}
            </Box>
          )}
        >
          {meta.specs.map((s) => (
            <MenuItem key={s.id} value={String(s.id)} sx={{ fontSize: "14px" }}>
              {s.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Create Button */}
      <Button
        variant="contained"
        fullWidth
        sx={{
          py: 1,
          fontSize: "14px",
          borderRadius: 2,
          fontWeight: 600,
          background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
        }}
        onClick={handleSubmit}
      >
        Create Placement
      </Button>
    </Paper>
  </Box>
);


}
