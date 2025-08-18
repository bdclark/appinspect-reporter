import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import type { ProcessedReport } from '../../../schemas/appinspect.js';

interface DashboardProps {
  data: ProcessedReport;
}

const Dashboard = ({ data }: DashboardProps) => {
  const { app, metadata } = data;

  return (
    <Box>
      {/* App Information */}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                Name
              </Typography>
              <Typography variant="body1">{app.name || 'Unknown'}</Typography>
              <Typography variant="body2" color="text.secondary">
                Version
              </Typography>
              <Typography variant="body1">
                {app.version || 'Unknown'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Author
              </Typography>
              <Typography variant="body1">{app.author || 'Unknown'}</Typography>
            </Grid>
            {/* Metadata */}
            <Grid item xs={12} sm={6}>
              {metadata && (
                <Box>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    gutterBottom
                  >
                    Report Metadata
                  </Typography>
                  <Grid container spacing={2}>
                    {metadata.runParameters && (
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2" color="text.secondary">
                          Run Parameters
                        </Typography>
                        <Typography variant="body2">
                          {Object.entries(metadata.runParameters).map(
                            ([key, value]) => (
                              <span key={key}>
                                {key}:{' '}
                                {Array.isArray(value)
                                  ? value.join(', ')
                                  : value}
                                <br />
                              </span>
                            ),
                          )}
                        </Typography>
                      </Grid>
                    )}
                    {metadata.executionTime && (
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2" color="text.secondary">
                          Execution Time
                        </Typography>
                        <Typography variant="body2">
                          {metadata.executionTime}s
                        </Typography>
                      </Grid>
                    )}
                    {metadata.requestId && (
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2" color="text.secondary">
                          Request ID
                        </Typography>
                        <Typography variant="body2">
                          {metadata.requestId}
                        </Typography>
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
  );
};

export default Dashboard;
