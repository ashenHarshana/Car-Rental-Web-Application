import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', mt: 4, py: 2, textAlign: 'center' }}>
      <Container>
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} Go Rentals. All rights reserved.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 1 }}>
          <Link href="/about" sx={{ color: 'white', textDecoration: 'none' }}>About</Link>
          <Link href="/contact" sx={{ color: 'white', textDecoration: 'none' }}>Contact</Link>
          <Link href="/terms" sx={{ color: 'white', textDecoration: 'none' }}>Terms & Conditions</Link>
          <Link href="/privacy" sx={{ color: 'white', textDecoration: 'none' }}>Privacy Policy</Link>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
