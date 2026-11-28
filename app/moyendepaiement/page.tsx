import App from '../../src/App';
import { getCurrencyContext } from '../../src/lib/getCurrencyContext';

export default async function MoyenDepaiementPage() {
  const { country, currency } = await getCurrencyContext();
  return (
    <App
      initialStep={5}
      initialFlow="annulation"
      initialCountry={country}
      initialCurrency={currency}
    />
  );
}