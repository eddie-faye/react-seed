"use client";
export const dynamic = 'force-dynamic';
import {useState, useTransition} from 'react';
import Link from 'next/link';
import {useTranslation} from 'react-i18next';
import {usePathname} from 'next/navigation';
import {Button, Container, Stack, Typography} from '@mui/material';
import {AnimatedDialog} from '@acme/ui';

export default function HomePage() {
  const {t, i18n} = useTranslation();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const currentLocale = (pathname?.split('/')[1] || 'zh') as 'zh' | 'en';
  const otherLocale = currentLocale === 'zh' ? 'en' : 'zh';
  // Sync i18n language with route segment
  if (i18n.language !== currentLocale) {
    void i18n.changeLanguage(currentLocale);
  }

  return (
    <Container sx={{py: 6}}>
      <Stack spacing={3} alignItems="flex-start">
        <Typography variant="h4" className="font-semibold text-brand-600">
          {t('title')}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
            {t('openDialog')}
          </Button>
          <Button variant="outlined" component={Link} href={`/${otherLocale}`} disabled={isPending} onClick={() => startTransition(() => {})}>
            {t('switchLocale')}
          </Button>
        </Stack>
      </Stack>

      <AnimatedDialog open={open} onClose={() => setOpen(false)} title={t('dialogTitle')}>
        <Typography sx={{mb: 2}}>{t('dialogContent')}</Typography>
        <Button onClick={() => setOpen(false)}>{t('close')}</Button>
      </AnimatedDialog>
    </Container>
  );
}
