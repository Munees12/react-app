import React from 'react'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import ButtonGroup from '@mui/material/ButtonGroup'

export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <Stack direction="row" justifyContent="center" sx={{ mt: 2 }}>
      <ButtonGroup variant="outlined" aria-label="pagination">
        <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</Button>
        {pages.map(p => (
          <Button key={p} onClick={() => setPage(p)} variant={p === page ? 'contained' : 'outlined'}>{p}</Button>
        ))}
        <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</Button>
      </ButtonGroup>
    </Stack>
  )
}
