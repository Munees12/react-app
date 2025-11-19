import React from 'react'
import Box from '@mui/material/Box'

export default function Layout({ children }) {
  return (
    <Box sx={{ bgcolor: 'background.paper', p: 3, borderRadius: 2, boxShadow: 2 }}>
      {children}
    </Box>
  )
}

