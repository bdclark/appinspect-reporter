import React, { useState, useMemo } from 'react'
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails,
  Chip,
  Alert
} from '@mui/material'
import { ExpandMore } from '@mui/icons-material'
import type { ProcessedReport, Check } from '../../../schemas/appinspect.js'

interface FilterState {
  resultTypes: string[]
  tags: string[]
  groups: string[]
}

interface ResultsProps {
  data: ProcessedReport
  filters: FilterState
}

const Results: React.FC<ResultsProps> = ({ data, filters }) => {
  const [expandedCheck, setExpandedCheck] = useState<string | false>(false)

  const filteredChecks = useMemo(() => {
    return data.checks.filter(check => {
      // Filter by result type
      if (filters.resultTypes.length > 0 && !filters.resultTypes.includes(check.result)) {
        return false
      }

      // Filter by tags (OR logic within tags)
      if (filters.tags.length > 0) {
        const hasMatchingTag = check.tags.some(tag => filters.tags.includes(tag))
        if (!hasMatchingTag) return false
      }

      // Filter by groups (OR logic within groups)
      if (filters.groups.length > 0) {
        const hasMatchingGroup = check.groups.some(group => filters.groups.includes(group))
        if (!hasMatchingGroup) return false
      }

      return true
    })
  }, [data.checks, filters])

  const handleAccordionChange = (checkName: string) => (
    event: React.SyntheticEvent, 
    isExpanded: boolean
  ) => {
    setExpandedCheck(isExpanded ? checkName : false)
  }

  const getResultColor = (result: string) => {
    switch (result) {
      case 'success': return 'success'
      case 'failure': return 'error'
      case 'warning': return 'warning'
      case 'manual_check': return 'info'
      case 'not_applicable': return 'default'
      default: return 'default'
    }
  }

  if (filteredChecks.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Results ({data.checks.length} total)
          </Typography>
          <Alert severity="info">
            No checks match the current filters. Try adjusting your filter criteria.
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          Results ({filteredChecks.length} of {data.checks.length} checks)
        </Typography>
        
        <Box sx={{ mt: 2 }}>
          {filteredChecks.map((check, index) => (
            <Accordion 
              key={`${check.name}-${index}`}
              expanded={expandedCheck === check.name}
              onChange={handleAccordionChange(check.name)}
              sx={{ mb: 1 }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls={`${check.name}-content`}
                id={`${check.name}-header`}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                  <Chip 
                    label={check.result.replace('_', ' ').toUpperCase()} 
                    color={getResultColor(check.result) as any}
                    size="small"
                  />
                  <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    {check.name}
                  </Typography>
                  {check.tags.length > 0 && (
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      {check.tags.slice(0, 3).map(tag => (
                        <Chip 
                          key={tag} 
                          label={tag} 
                          size="small" 
                          variant="outlined"
                        />
                      ))}
                      {check.tags.length > 3 && (
                        <Chip 
                          label={`+${check.tags.length - 3}`} 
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
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Groups:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {check.groups.map(group => (
                          <Chip key={group} label={group} size="small" />
                        ))}
                      </Box>
                    </Box>
                  )}
                  
                  {check.tags.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Tags:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {check.tags.map(tag => (
                          <Chip key={tag} label={tag} size="small" variant="outlined" />
                        ))}
                      </Box>
                    </Box>
                  )}
                  
                  {check.messages.length > 0 && (
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Messages:
                      </Typography>
                      {check.messages.map((message, msgIndex) => (
                        <Alert 
                          key={msgIndex} 
                          severity={getResultColor(message.result) as any}
                          sx={{ mb: 1 }}
                        >
                          {message.code && (
                            <strong>[{message.code}] </strong>
                          )}
                          {message.message}
                          {message.filename && (
                            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                              File: {message.filename}
                              {message.line && ` (line ${message.line})`}
                            </Typography>
                          )}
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
  )
}

export default Results
