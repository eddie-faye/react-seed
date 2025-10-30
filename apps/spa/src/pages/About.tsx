import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  return (
    <div>
      <Typography variant="h5" gutterBottom>
        {t('about')}
      </Typography>
      <Typography>{t('aboutDetail')}</Typography>
    </div>
  );
}
