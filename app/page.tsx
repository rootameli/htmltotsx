import App from '../src/App';
import { getCurrencyContext } from '../src/lib/getCurrencyContext';

export default async function HomePage() {
  const { country, currency } = await getCurrencyContext();
  return (
    <App
      initialStep={1}
      initialFlow="annulation"
      initialCountry={country}
      initialCurrency={currency}
    />
  );
}