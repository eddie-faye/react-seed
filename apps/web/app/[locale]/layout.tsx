import type {Metadata} from 'next';
import '../globals.css';
import Providers from '../providers';

export const metadata: Metadata = {
  title: 'Cross-platform React App'
};

export function generateStaticParams() {
  return [{locale: 'zh'}, {locale: 'en'}];
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  // No server-side i18n provider needed; handled on client via react-i18next

  return (
    <html lang={locale}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
