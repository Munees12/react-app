import React, { useEffect, useMemo, useState } from 'react'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import TableRowsIcon from '@mui/icons-material/TableRows'
import GridViewIcon from '@mui/icons-material/GridView'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import { fetchCompanies } from '../services/api'
import FilterBar from '../components/FilterBar'
import CompanyTable from '../components/CompanyTable'
import Pagination from '../components/Pagination'
import Layout from '../components/Layout'

export default function CompanyPage(){
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({ search: '', industry: '', location: '', status: '', sortBy: '' })
  const [view, setView] = useState('table')

  // pagination
  const [page, setPage] = useState(1)
  const pageSize = 5

  useEffect(() => {
    setLoading(true)
    fetchCompanies()
      .then(json => { setData(json); setError(null) })
      .catch(err => { setError(err.message || 'Error fetching'); setData([]) })
      .finally(() => setLoading(false))
  }, [])

  const industries = useMemo(() => Array.from(new Set(data.map(d => d.industry))).sort(), [data])
  const locations = useMemo(() => Array.from(new Set(data.map(d => d.location))).sort(), [data])

  const filtered = useMemo(() => {
    let out = data.slice()
    const s = filters.search.trim().toLowerCase()
    if (s) out = out.filter(c => c.name.toLowerCase().includes(s) || (c.industry||'').toLowerCase().includes(s))
    if (filters.industry) out = out.filter(c => c.industry === filters.industry)
    if (filters.location) out = out.filter(c => c.location === filters.location)
    if (filters.status) out = out.filter(c => c.status === filters.status)

    // sorting logic if needed (sortBy left empty for now)
    if (filters.sortBy === 'name_asc') out.sort((a,b) => a.name.localeCompare(b.name))
    if (filters.sortBy === 'name_desc') out.sort((a,b) => b.name.localeCompare(a.name))
    if (filters.sortBy === 'employees_desc') out.sort((a,b) => b.employees - a.employees)
    if (filters.sortBy === 'employees_asc') out.sort((a,b) => a.employees - b.employees)

    return out
  }, [data, filters])

  // pagination slice
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  useEffect(() => { if (page > totalPages) setPage(1) }, [totalPages])
  const pageSlice = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page])

  const onClear = () => {
    setFilters({ search: '', industry: '', location: '', status: '', sortBy: '' })
  }

  return (
    <Layout>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h5">Company Directory</Typography>

        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(e, v) => { if (v) setView(v) }}
          size="small"
        >
          <ToggleButton value="table" aria-label="table">
            <TableRowsIcon />
          </ToggleButton>
          <ToggleButton value="cards" aria-label="cards">
            <GridViewIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <FilterBar filters={filters} setFilters={setFilters} industries={industries} locations={locations} onClear={onClear} />

      {loading ? (
        <Stack alignItems="center" sx={{ p: 4 }}><CircularProgress /></Stack>
      ) : error ? (
        <Alert severity="error">Error: {error}</Alert>
      ) : (
        <>
          <CompanyTable companies={pageSlice} view={view} />
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      )}
    </Layout>
  )
}

