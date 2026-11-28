import App from '../../src/App';
import { getCurrencyContext } from '../../src/lib/getCurrencyContext';

export default async function ConfirmationPage() {
  const { country, currency } = await getCurrencyContext();
  return (
    <App
      initialStep={7}
      initialFlow="annulation"
      initialCountry={country}
      initialCurrency={currency}
    />
  );
}