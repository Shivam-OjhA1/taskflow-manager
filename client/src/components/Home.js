import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Avatar, Stack, Divider } from '@mui/material';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import SecurityIcon from '@mui/icons-material/Security';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import SearchIcon from '@mui/icons-material/Search';

export default function Home({ onGetStarted }) {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '80vh', pb: 6 }}>
      {/* Hero */}
      <Container maxWidth="lg" sx={{ pt: 8, pb: 6 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              TaskFlow Manager
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph>
              Lightweight MERN-based management dashboard — Signup, secure login, create & manage items with categories,
              track status, search fast, and export your data to CSV. Perfect for demos & portfolio.
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
              <Button variant="contained" size="large" onClick={() => onGetStarted?.()}>
                Get Started
              </Button>
              <Button variant="outlined" size="large" href="#features">See features</Button>
            </Stack>

            <Stack direction="row" spacing={3} sx={{ mt: 4 }}>
              <Stack>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>99%</Typography>
                <Typography color="text.secondary">Uptime (demo)</Typography>
              </Stack>
              <Stack>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Auth</Typography>
                <Typography color="text.secondary">JWT + BCrypt</Typography>
              </Stack>
              <Stack>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>CSV</Typography>
                <Typography color="text.secondary">Export / Backup</Typography>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box sx={{
              borderRadius: 3,
              boxShadow: 3,
              p: 3,
              bgcolor: 'background.paper'
            }}>
              <Typography variant="subtitle1" sx={{ mb: 2 }}>Live demo preview</Typography>

              <Card variant="outlined" sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2">Welcome, Demo User</Typography>
                  <Typography variant="body2" color="text.secondary">You have 3 open tasks — Quick demo of the Notes list UI.</Typography>
                </CardContent>
              </Card>

              <Divider sx={{ my: 1 }} />

              <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={1} alignItems="center">
                  <Avatar sx={{ bgcolor: 'primary.main' }}><SpaceDashboardIcon /></Avatar>
                  <Box>
                    <Typography variant="subtitle2">Dashboard</Typography>
                    <Typography variant="caption" color="text.secondary">Clear & responsive</Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Avatar sx={{ bgcolor: 'secondary.main' }}><SecurityIcon /></Avatar>
                  <Avatar sx={{ bgcolor: 'success.main' }}><SearchIcon /></Avatar>
                </Stack>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Features */}
      <Container maxWidth="lg" id="features" sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>Key features</Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <FileUploadIcon sx={{ fontSize: 36 }} />
                <Typography variant="h6" sx={{ mt: 1 }}>Auth & Security</Typography>
                <Typography color="text.secondary" variant="body2">Signup, login with hashed passwords and JWT protected routes.</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <SearchIcon sx={{ fontSize: 36 }} />
                <Typography variant="h6" sx={{ mt: 1 }}>Search & Filters</Typography>
                <Typography color="text.secondary" variant="body2">Quickly find items using text search and category/status filters.</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <SpaceDashboardIcon sx={{ fontSize: 36 }} />
                <Typography variant="h6" sx={{ mt: 1 }}>Clean UI</Typography>
                <Typography color="text.secondary" variant="body2">Material-UI components with responsive layout for a presentable demo.</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <SecurityIcon sx={{ fontSize: 36 }} />
                <Typography variant="h6" sx={{ mt: 1 }}>CSV Export</Typography>
                <Typography color="text.secondary" variant="body2">Export filtered notes as CSV for backups and reports.</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ mt: 6, bgcolor: 'background.paper', py: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>TaskFlow Manager</Typography>
              <Typography color="text.secondary">Built with MERN • Showcase-ready for interviews & portfolios</Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Button size="small">Docs</Button>
              <Button size="small">GitHub</Button>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
