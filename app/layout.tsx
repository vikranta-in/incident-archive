import '@fontsource-variable/inter';
import './globals.css';
import Nav from '@/components/Nav';
import { CONTACT_EMAIL } from '@/lib/constants';

export const metadata = { title: 'Incident Archive', description: 'An evidence-first archive of documented public controversies' };

const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-line px-5 py-14">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-6 text-sm text-muted md:flex-row md:justify-between">
            <p className="max-w-xl leading-relaxed">
              Entries summarise publicly available sources and do not represent findings of fact or law.
              Claims are allegations unless stated, and no claim is made about anyone&apos;s intent.
            </p>
            <p>
              Corrections and responses:{' '}
              <a className="text-fg underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
