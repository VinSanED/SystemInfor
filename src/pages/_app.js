import { globalStyles } from '@/shared/styles/globalStyles';

globalStyles();

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
