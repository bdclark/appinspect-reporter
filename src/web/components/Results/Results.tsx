import { useState, useMemo } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ExpandMore from '@mui/icons-material/ExpandMore';
import type { ProcessedReport } from '../../../schemas/appinspect.js';

interface FilterState {
  resultTypes: string[];
  tags: string[];
  groups: string[];
}

interface ResultsProps {
  data: ProcessedReport;
  filters: FilterState;
}

const Results = ({ data, filters }: ResultsProps) => {
  const [expandedCheck, setExpandedCheck] = useState<string | false>(false);

  const filteredChecks = useMemo(() => {
    return data.checks.filter((check) => {
      // Filter by result type
      if (
        filters.resultTypes.length > 0 &&
        !filters.resultTypes.includes(check.result)
      ) {
        return false;
      }

      // Filter by tags (OR logic within tags)
      if (filters.tags.length > 0) {
        const hasMatchingTag = check.tags.some((tag) =>
          filters.tags.includes(tag),
        );
        if (!hasMatchingTag) return false;
      }

      // Filter by groups (OR logic within groups)
      if (filters.groups.length > 0) {
        const hasMatchingGroup = check.groups.some((group) =>
          filters.groups.includes(group),
        );
        if (!hasMatchingGroup) return false;
      }

      return true;
    });
  }, [data.checks, filters]);

  const handleAccordionChange =
    (checkName: string) => (_event: unknown, isExpanded: boolean) => {
      setExpandedCheck(isExpanded ? checkName : false);
    };

  const getResultColor = (result: string) => {
    switch (result) {
      case 'success':
        return 'success';
      case 'failure':
        return 'error';
      case 'warning':
        return 'warning';
      case 'future_failure':
        return 'warning';
      case 'manual_check':
        return 'info';
      case 'not_applicable':
        return 'default';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getAlertSeverity = (
    result: string,
  ): 'error' | 'warning' | 'info' | 'success' => {
    const color = getResultColor(result);
    return color === 'default' ? 'info' : color;
  };

  if (filteredChecks.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Results ({data.checks.length} total)
          </Typography>
          <Alert severity="info">
            No checks match the current filters. Try adjusting your filter
            criteria.
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Results ({filteredChecks.length} of {data.checks.length} checks)
        </Typography>

        <Box sx={{ mt: 2 }}>
          {filteredChecks.map((check, index) => (
            <Accordion
              key={`${check.name}-${index}`}
              expanded={expandedCheck === check.name}
              onChange={handleAccordionChange(check.name)}
              slotProps={{ transition: { timeout: 400 } }}
              sx={{ mb: 1 }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls={`${check.name}-content`}
                id={`${check.name}-header`}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    overflow: 'hidden',
                    minWidth: 0,
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    width: '100%',
                    minWidth: 0,
                    overflow: 'hidden',
                  }}
                >
                  <Chip
                    label={check.result.replace('_', ' ').toUpperCase()}
                    color={getResultColor(check.result)}
                    size="small"
                    sx={{ flexShrink: 0 }}
                  />
                  <Typography
                    variant="body1"
                    sx={{
                      flexGrow: 1,
                      minWidth: 0,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      marginRight: 1, // Add some space before tags
                    }}
                    title={check.name} // Show full name on hover
                  >
                    {check.name}
                  </Typography>
                  {check.tags.length > 0 && (
                    <Box
                      sx={{
                        display: 'flex',
                        gap: 0.5,
                        flexShrink: 0,
                        minWidth: 'fit-content', // Allow tags to take minimum needed space
                        alignItems: 'center',
                      }}
                    >
                      {check.tags.slice(0, 2).map(
                        (
                          tag, // Show only 2 tags instead of 3
                        ) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                          />
                        ),
                      )}
                      {check.tags.length > 2 && ( // Update counter
                        <Chip
                          label={`+${check.tags.length - 2}`}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  )}
                </Box>
              </AccordionSummary>

              <AccordionDetails>
                <Box>
                  {check.description && (
                    <Typography variant="body1" paragraph>
                      {check.description}
                    </Typography>
                  )}

                  {check.groups.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        Groups:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {check.groups.map((group) => (
                          <Chip key={group} label={group} size="small" />
                        ))}
                      </Box>
                    </Box>
                  )}

                  {check.tags.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        Tags:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {check.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                          />
                        ))}
                      </Box>
                    </Box>
                  )}

                  {check.messages.length > 0 && (
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        Messages:
                      </Typography>
                      {check.messages.map((message, msgIndex) => (
                        <Alert
                          key={msgIndex}
                          severity={getAlertSeverity(message.result)}
                          sx={{ mb: 1 }}
                        >
                          {message.result.toUpperCase()}: {message.message}
                        </Alert>
                      ))}
                    </Box>
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default Results;
