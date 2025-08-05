import React from 'react'
import { Card, CardContent, Typography, FormGroup, FormControlLabel, Checkbox, Box, Chip } from '@mui/material'
import type { ProcessedReport } from '../../../schemas/appinspect.js'

interface FilterState {
  resultTypes: string[]
  tags: string[]
  groups: string[]
}

interface FiltersProps {
  data: ProcessedReport
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
}

const Filters: React.FC<FiltersProps> = ({ data, filters, onFiltersChange }) => {
  const handleResultTypeChange = (resultType: string) => {
    const newResultTypes = filters.resultTypes.includes(resultType)
      ? filters.resultTypes.filter(type => type !== resultType)
      : [...filters.resultTypes, resultType]
    
    onFiltersChange({ ...filters, resultTypes: newResultTypes })
  }

  const handleTagChange = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag]
    
    onFiltersChange({ ...filters, tags: newTags })
  }

  const handleGroupChange = (group: string) => {
    const newGroups = filters.groups.includes(group)
      ? filters.groups.filter(g => g !== group)
      : [...filters.groups, group]
    
    onFiltersChange({ ...filters, groups: newGroups })
  }

  const clearAllFilters = () => {
    onFiltersChange({ resultTypes: [], tags: [], groups: [] })
  }

  const hasActiveFilters = filters.resultTypes.length > 0 || filters.tags.length > 0 || filters.groups.length > 0

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2">
            Filters
          </Typography>
          {hasActiveFilters && (
            <Chip 
              label="Clear All" 
              onClick={clearAllFilters} 
              color="secondary" 
              variant="outlined"
              clickable
            />
          )}
        </Box>

        {/* Result Types Filter */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Result Types
          </Typography>
          <FormGroup row>
            {data.filters.resultTypes.map(resultType => (
              <FormControlLabel
                key={resultType}
                control={
                  <Checkbox
                    checked={filters.resultTypes.includes(resultType)}
                    onChange={() => handleResultTypeChange(resultType)}
                  />
                }
                label={resultType.replace('_', ' ').toUpperCase()}
              />
            ))}
          </FormGroup>
        </Box>

        {/* Tags Filter */}
        {data.filters.tags.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {data.filters.tags.map(tag => (
                <Chip
                  key={tag}
                  label={tag}
                  clickable
                  color={filters.tags.includes(tag) ? 'primary' : 'default'}
                  variant={filters.tags.includes(tag) ? 'filled' : 'outlined'}
                  onClick={() => handleTagChange(tag)}
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Groups Filter */}
        {data.filters.groups.length > 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Groups
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {data.filters.groups.map(group => (
                <Chip
                  key={group}
                  label={group}
                  clickable
                  color={filters.groups.includes(group) ? 'primary' : 'default'}
                  variant={filters.groups.includes(group) ? 'filled' : 'outlined'}
                  onClick={() => handleGroupChange(group)}
                />
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default Filters
