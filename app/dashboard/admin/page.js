"use client"

import { Box, Grid, Typography } from '@mui/material';
import { useState, useEffect } from 'react';

const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
};

const stats = [
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },
    { title: 'Total Listings', count: 120 },
    { title: 'Active Listings', count: 80 },
    { title: 'Pending Listings', count: 20 },
    { title: 'Total Reviews', count: 250 },

];



export default function Dashboard() {
    const [colors, setColors] = useState([]);

    useEffect(() => {
        setColors(stats.map(() => getRandomColor()));
    }, []);

    return (
        <Box sx={{ flexGrow: 1, p: 2 }}>
  <Grid container spacing={2}>
    {stats.map((stat, index) => (
      <Grid
        key={index}
        size={{ xs: 12, sm: 6, md: 3 }}
        sx={{ display: "flex" }}
      >
        <Box
          sx={{
            backgroundColor: colors[index] || "#eeeeee",
            boxShadow: 3,
            borderRadius: 1,
            p: 2,
            textAlign: "center",
            width: "100%",
            minHeight: 100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6" component="div">
            {stat.count}
          </Typography>
          <Typography variant="body2" component="div">
            {stat.title}
          </Typography>
        </Box>
      </Grid>
    ))}
  </Grid>
</Box>
    );
};