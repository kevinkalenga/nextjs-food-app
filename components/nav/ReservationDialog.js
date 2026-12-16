
"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

const ReservationDialog = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle
        sx={{
          backgroundColor: "#e60000",
          color: "white",
        }}
      >
        Book a Table
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <DialogContentText sx={{ mb: 2 }}>
          Please fill out the form to book a table.
        </DialogContentText>

        <TextField
          autoFocus
          margin="dense"
          name="name"
          label="Name"
          fullWidth
          variant="standard"
          required
        />

        <TextField
          margin="dense"
          name="phone"
          label="Phone"
          type="tel"
          fullWidth
          variant="standard"
          required
        />

        <TextField
          margin="dense"
          name="date"
          label="Date"
          type="date"
          fullWidth
          variant="standard"
          slotProps={{
            inputLabel: { shrink: true },
          }}
          required
        />

        <TextField
          margin="dense"
          name="time"
          label="Time Slot"
          select
          fullWidth
          variant="standard"
          required
        >
          <MenuItem value="12:00">12:00</MenuItem>
          <MenuItem value="13:00">13:00</MenuItem>
          <MenuItem value="19:00">19:00</MenuItem>
          <MenuItem value="20:00">20:00</MenuItem>
        </TextField>

        <TextField
          margin="dense"
          name="persons"
          label="Number of People"
          select
          fullWidth
          variant="standard"
          required
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <MenuItem key={n} value={n}>
              {n} {n === 1 ? "Person" : "People"}
            </MenuItem>
          ))}
        </TextField>
      </DialogContent>

      <DialogActions sx={{ pb: 2 }}>
        <Button
          onClick={onClose}
          sx={{
            mr: 1,
            backgroundColor: "#e60000",
            color: "white",
            "&:hover": {
              backgroundColor: "#cc0000",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          type="button"
          sx={{
            mr: 1,
            backgroundColor: "#e60000",
            color: "white",
            "&:hover": {
              backgroundColor: "#cc0000",
            },
          }}
        >
          Book
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReservationDialog;
