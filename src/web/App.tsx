import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import type { ProcessedReport } from '../schemas/appinspect.js';
import Dashboard from './components/Dashboard/Dashboard';
import Filters from './components/Filters/Filters';
import Results from './components/Results/Results';

// Mock data for development - in production this would come from the data.js file
const mockData: ProcessedReport = {
  app: {
    name: 'Sample App',
    version: '1.0.0',
    author: 'Sample Author',
    description: 'Sample app description',
  },
  summary: {
    success: 10,
    failure: 2,
    warning: 5,
    future_failure: 1,
    not_applicable: 3,
    manual_check: 1,
    error: 1,
    skipped: 0,
  },
  groups: [
    {
      name: 'packaging',
      description: 'Checks related to packaging and distribution',
    },
    {
      name: 'security',
      description: 'Security-related checks',
    },
    {
      name: 'performance',
      description: 'Performance and optimization checks',
    },
  ],
  checks: [
    {
      name: 'Check 1',
      description: 'Description for check 1',
      result: 'success',
      tags: ['tag1', 'tag2'],
      groups: ['packaging'],
      messages: [],
    },
    {
      name: 'Check 2',
      description: 'Description for check 2',
      result: 'failure',
      tags: ['tag3'],
      groups: ['security'],
      messages: [],
    },
    {
      name: 'Check 3',
      description: 'Description for check 3',
      result: 'warning',
      tags: ['tag1', 'tag4'],
      groups: ['performance'],
      messages: [],
    },
    {
      name: 'Check 4',
      description: 'Description for check 4',
      result: 'future_failure',
      tags: ['tag2'],
      groups: ['packaging'],
      messages: [
        {
          code: 'reporter.future_failure(reporter_output)',
          message:
            'This check will become a failure in a future AppInspect release.',
          result: 'future_failure',
          filename: 'default/commands.conf',
          line: 1,
          message_filename: 'default/commands.conf',
          message_line: 1,
        },
      ],
    },
    {
      name: 'Check 5',
      description: 'Description for check 5',
      result: 'not_applicable',
      tags: ['tag2'],
      groups: ['packaging'],
      messages: [
        {
          code: 'reporter.not_applicable(reporter_output)',
          message:
            'No ../.dependencies folder found. Please check that the Splunk App package contains only valid dependencies.',
          result: 'not_applicable',
          filename: 'check_packaging_standards.py',
          line: 302,
          message_filename: 'None',
          message_line: null,
        },
      ],
    },
    {
      name: 'Check 6',
      description: 'Description for check 6',
      result: 'manual_check',
      tags: ['tag3', 'tag4'],
      groups: ['security'],
      messages: [],
    },
    {
      name: 'Check 7',
      description: 'Description for check 7',
      result: 'error',
      tags: ['tag1'],
      groups: ['performance'],
      messages: [],
    },
  ],
  filters: {
    resultTypes: [
      'success',
      'failure',
      'warning',
      'future_failure',
      'not_applicable',
      'manual_check',
      'error',
    ],
    tags: ['tag1', 'tag2', 'tag3', 'tag4'],
    groups: ['packaging', 'security', 'performance'],
  },
  metadata: {
    startTime: '2025-08-04T15:05:42.048337',
    endTime: '2025-08-04T15:07:22.048337',
    executionTime: 99.60743,
    runParameters: {
      included_tags: [],
      excluded_tags: [],
      checks: [],
      appinspect_version: '4.0.0',
    },
    requestId: null,
  },
};

interface AppInspectWindow extends Window {
  APPINSPECT_DATA?: ProcessedReport;
}

interface FilterState {
  resultTypes: string[];
  tags: string[];
  groups: string[];
}

function App() {
  const [data, setData] = useState<ProcessedReport | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    resultTypes: [],
    tags: [],
    groups: [],
  });

  useEffect(() => {
    // In production, this would load from window.APPINSPECT_DATA
    // For now, use mock data
    const appInspectData =
      (window as AppInspectWindow).APPINSPECT_DATA ?? mockData;
    setData(appInspectData);
  }, []);

  if (!data) {
    return (
      <Container>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
        >
          <Typography variant="h4">Loading AppInspect Report...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Dashboard data={data} />

      <Box sx={{ mt: 4 }}>
        <Filters data={data} filters={filters} onFiltersChange={setFilters} />
      </Box>

      <Box sx={{ mt: 4 }}>
        <Results data={data} filters={filters} />
      </Box>
    </Container>
  );
}

export default App;
