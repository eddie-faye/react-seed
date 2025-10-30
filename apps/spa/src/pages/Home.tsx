import { Button } from '@mui/material';
import { Button as SharedButton } from '@acme/ui';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t, i18n } = useTranslation();
  return (
    <div>
      <div className="flex gap-2 mb-4">
        <SharedButton size="small" onClick={() => i18n.changeLanguage('en')}>EN</SharedButton>
        <Button size="small" variant="outlined" onClick={() => i18n.changeLanguage('zh')}>中文</Button>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {t('welcome')}
      </motion.h2>
      <p className="text-gray-600 dark:text-gray-300">{t('homeDetail')}</p>
    </div>
  );
}
