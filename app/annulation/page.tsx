import App from '../../src/App';
import { getCurrencyContext } from '../../src/lib/getCurrencyContext';

export default async function AnnulationPage() {
  const { country, currency } = await getCurrencyContext();
  return (
    <App
      initialStep={2}
      initialFlow="annulation"
      initialCountry={country}
      initialCurrency={currency}
    />
  );
}