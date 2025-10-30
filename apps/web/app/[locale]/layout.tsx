import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import MuiThemeProvider from '../../components/providers/MuiThemeProvider';

export const metadata = {
  title: 'Acme Web',
  description: 'Cross-platform Next.js app with MUI/Tailwind/i18n'
};

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch (e) {
    messages = (await import(`../../messages/en.json`)).default;
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MuiThemeProvider>{children}</MuiThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
