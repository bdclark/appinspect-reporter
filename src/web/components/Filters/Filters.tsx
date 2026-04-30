import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { ProcessedReport } from '../../../schemas/appinspect.js';

interface FilterState {
  resultTypes: string[];
  tags: string[];
  groups: string[];
}

interface FiltersProps {
  data: ProcessedReport;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const Filters = ({ data, filters, onFiltersChange }: FiltersProps) => {
  const [expanded, setExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'success';
      case 'failure':
        return 'error';
      case 'warning':
        return 'warning';
      case 'future_failure':
        return 'warning';
      case 'not_applicable':
        return 'default';
      case 'manual_check':
        return 'info';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const handleResultTypeChange = (resultType: string) => {
    const newResultTypes = filters.resultTypes.includes(resultType)
      ? filters.resultTypes.filter((type) => type !== resultType)
      : [...filters.resultTypes, resultType];

    onFiltersChange({ ...filters, resultTypes: newResultTypes });
  };

  const handleTagChange = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];

    onFiltersChange({ ...filters, tags: newTags });
  };

  const handleGroupChange = (group: string) => {
    const newGroups = filters.groups.includes(group)
      ? filters.groups.filter((g) => g !== group)
      : [...filters.groups, group];

    onFiltersChange({ ...filters, groups: newGroups });
  };

  const clearAllFilters = () => {
    onFiltersChange({ resultTypes: [], tags: [], groups: [] });
  };

  const hasActiveFilters =
    filters.resultTypes.length > 0 ||
    filters.tags.length > 0 ||
    filters.groups.length > 0;

  return (
    <Card sx={{ paddingBottom: 2 }}>
      <CardContent sx={{ paddingBottom: 0 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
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
            {Object.entries(data.summary).map(([resultType, count]) => (
              <FormControlLabel
                key={resultType}
                control={
                  <Checkbox
                    checked={filters.resultTypes.includes(resultType)}
                    onChange={() => handleResultTypeChange(resultType)}
                    color={getStatusColor(resultType)}
                    disabled={count === 0}
                  />
                }
                label={
                  <Typography variant="body1" sx={{ ml: 1 }}>
                    {resultType.replace('_', ' ').toUpperCase()} ({count})
                  </Typography>
                }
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
              {data.filters.tags.map((tag) => (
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
      </CardContent>
      <CardActions sx={{ padding: '0 8px 0' }}>
        <Button
          fullWidth
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show groups"
          sx={{
            justifyContent: 'space-between',
            textTransform: 'none',
            color: 'text.primary',
          }}
        >
          <Typography variant="h6" gutterBottom>
            Groups
          </Typography>
          <ExpandMoreIcon
            sx={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
            }}
          />
        </Button>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {data.filters.groups.map((group) => (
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
        </CardContent>
      </Collapse>
    </Card>
  );
};

export default Filters;
