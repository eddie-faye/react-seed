"use client";
import {ThemeProvider, CssBaseline} from '@mui/material';
import {theme} from '../src/theme';
import React from 'react';
import '../src/i18n';

export default function Providers({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
