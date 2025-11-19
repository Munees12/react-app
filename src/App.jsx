import React from 'react'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import CompanyPage from './pages/CompanyPage'

export default function App(){
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CompanyPage />
      </Container>
    </>
  )
}
