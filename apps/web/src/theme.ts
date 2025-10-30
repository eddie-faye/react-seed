import {createTheme} from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {main: '#6366f1'}
  },
  typography: {
    fontFamily: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial'].join(',')
  },
  shape: {borderRadius: 10}
});
