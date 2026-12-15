import './globals.css';
import { CLASSES_FONTES } from '../lib/fontes';
import Cookies from '../components/site/Cookies';
import dados from '../site.data.json';

export const metadata = {
  icons: { icon: '/logos/rbauto-ricardo-baptista-reparacao-41405716.png', shortcut: '/logos/rbauto-ricardo-baptista-reparacao-41405716.png', apple: '/logos/rbauto-ricardo-baptista-reparacao-41405716.png' },
};

export default function RootLayout({ children }) {
  const pixel = dados.servico?.metaPixel;
  return (
    <html lang="pt-PT" className={CLASSES_FONTES}>
      <body>
        {children}
        {pixel ? <Cookies pixel={pixel} /> : null}
      </body>
    </html>
  );
}
