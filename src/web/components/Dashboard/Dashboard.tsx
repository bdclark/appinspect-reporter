import React from 'react'
import { Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material'
import type { ProcessedReport } from '../../../schemas/appinspect.js'

interface DashboardProps {
  data: ProcessedReport
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const { app, metadata } = data

  // const totalChecks = Object.values(summary).reduce((sum, count) => sum + count, 0)

  return (
    <Box>
      {/* App Information */}
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Name</Typography>
              <Typography variant="body1">{app.name || 'Unknown'}</Typography>
              <Typography variant="body2" color="text.secondary">Version</Typography>
              <Typography variant="body1">{app.version || 'Unknown'}</Typography>
              <Typography variant="body2" color="text.secondary">Author</Typography>
              <Typography variant="body1">{app.author || 'Unknown'}</Typography>
            </Grid>
      {/* Metadata */}
            <Grid item xs={12} sm={6}>
              {metadata && (
                <Box>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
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
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default Dashboard
