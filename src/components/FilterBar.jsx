import React from 'react'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import SearchIcon from '@mui/icons-material/Search'

export default function FilterBar({ filters, setFilters, industries, locations, onClear }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <TextField
          size="small"
          placeholder="Search by name or industry..."
          value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          select
          size="small"
          label="Industry"
          value={filters.industry}
          onChange={(e) => setFilters(f => ({ ...f, industry: e.target.value }))}
        >
          <MenuItem value="">All</MenuItem>
          {industries.map(i => <MenuItem key={i} value={i}>{i}</MenuItem>)}
        </TextField>

        <TextField
          select
          size="small"
          label="Location"
          value={filters.location}
          onChange={(e) => setFilters(f => ({ ...f, location: e.target.value }))}
        >
          <MenuItem value="">All</MenuItem>
          {locations.map(l => <MenuItem key={l} value={l}>{l}</MenuItem>)}
        </TextField>

        <TextField
          select
          size="small"
          label="Status"
          value={filters.status}
          onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
        >
          <MenuItem value="">Any</MenuItem>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>
      </Stack>

      <Stack direction="row" spacing={1}>
        <Button variant="outlined" size="small" onClick={onClear}>Clear</Button>
      </Stack>
    </Stack>
  )
}
