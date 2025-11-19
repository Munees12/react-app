import React from 'react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'

export default function CompanyTable({ companies, view }) {
  if (!companies.length) return <Typography sx={{ p: 2 }}>No companies match the selected filters.</Typography>

  if (view === 'table') {
    return (
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Industry</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Employees</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {companies.map(c => (
              <TableRow key={c.id} hover>
                <TableCell>{c.name}</TableCell>
                <TableCell>{c.industry}</TableCell>
                <TableCell>{c.location}</TableCell>
                <TableCell>{c.employees}</TableCell>
                <TableCell>
                  <Chip label={c.status} color={c.status === 'Active' ? 'success' : 'default'} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    )
  }

  // Card view
  return (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      {companies.map(c => (
        <Grid key={c.id} item xs={12} sm={6} md={4}>
          <Card elevation={1}>
            <CardContent>
              <Typography variant="h6">{c.name}</Typography>
              <Typography variant="body2" color="text.secondary">{c.industry} • {c.location}</Typography>
              <Typography sx={{ mt: 1 }}>Employees: <strong>{c.employees}</strong></Typography>
              <Chip label={c.status} color={c.status === 'Active' ? 'success' : 'default'} size="small" sx={{ mt: 1 }} />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
