"use client";

import { Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { Button } from '@acme/ui';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next-intl/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useCallback } from 'react';

export default function HomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations('home');
  const open = searchParams.get('dialog') === 'open';

  const openDialog = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('dialog', 'open');
    router.push(url.pathname + '?' + url.searchParams.toString(), { scroll: false });
  }, [router]);

  const closeDialog = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-4 flex gap-3 justify-end">
        <Link href="/" locale="en" className="text-sm underline">EN</Link>
        <Link href="/" locale="zh" className="text-sm underline">中文</Link>
      </div>

      <motion.h1
        className="text-2xl font-bold mb-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {t('title')}
      </motion.h1>

      <Button variant="contained" color="primary" onClick={openDialog}>
        {t('openDialog')}
      </Button>

      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {t('dialogTitle')}
          <IconButton onClick={closeDialog} aria-label="close">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-gray-700 dark:text-gray-200">{t('dialogContent')}</p>
          </motion.div>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDialog}>{t('close')}</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
