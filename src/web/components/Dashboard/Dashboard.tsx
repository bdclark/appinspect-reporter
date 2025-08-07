import React from 'react'
import { Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material'
import { CheckCircle, Error, Warning, RadioButtonUnchecked, Search } from '@mui/icons-material'
import type { ProcessedReport } from '../../../schemas/appinspect.js'

interface DashboardProps {
  data: ProcessedReport
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const { summary, app, metadata } = data

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle color="success" />
      case 'failure': return <Error color="error" />
      case 'warning': return <Warning color="warning" />
      case 'manual_check': return <Search color="info" />
      default: return <RadioButtonUnchecked color="disabled" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'success'
      case 'failure': return 'error'
      case 'warning': return 'warning'
      case 'manual_check': return 'info'
      default: return 'default'
    }
  }

  const totalChecks = Object.values(summary).reduce((sum, count) => sum + count, 0)

  return (
    <Box>
      {/* App Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Application Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Name</Typography>
              <Typography variant="body1">{app.name || 'Unknown'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Version</Typography>
              <Typography variant="body1">{app.version || 'Unknown'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Author</Typography>
              <Typography variant="body1">{app.author || 'Unknown'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Total Checks</Typography>
              <Typography variant="h6">{totalChecks}</Typography>
            </Grid>
          </Grid>
          {app.description && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">Description</Typography>
              <Typography variant="body1">{app.description}</Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Summary Statistics */}
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Results Summary
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(summary).map(([status, count]) => (
              <Grid item xs={6} sm={4} md={2} key={status}>
                <Box 
                  sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    p: 2,
                    borderRadius: 1,
                    bgcolor: 'grey.50'
                  }}
                >
                  {getStatusIcon(status)}
                  <Typography variant="h4" component="div" sx={{ mt: 1 }}>
                    {count}
                  </Typography>
                  <Chip 
                    label={status.replace('_', ' ').toUpperCase()} 
                    size="small"
                    color={getStatusColor(status) as any}
                    variant="outlined"
                  />
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Metadata */}
          {metadata && (
            <Box sx={{ mt: 3, pt: 2, borderTop: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Report Metadata
              </Typography>
              <Grid container spacing={2}>
                {metadata.runParameters && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Run Parameters</Typography>
                    <Typography variant="body2">
                      {Object.entries(metadata.runParameters).map(([key, value]) => (
                        <span key={key}>
                          {key}: {Array.isArray(value) ? value.join(', ') : value}<br />
                        </span>
                      ))}
                    </Typography>
                  </Grid>
                )}
                {metadata.executionTime && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Execution Time</Typography>
                    <Typography variant="body2">{metadata.executionTime}s</Typography>
                  </Grid>
                )}
                {metadata.requestId && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Request ID</Typography>
                    <Typography variant="body2">{metadata.requestId}</Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default Dashboard
