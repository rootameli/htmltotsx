import Image from 'next/image';
import primeImage from '../../assets/images/product_image.jpg';
import { CurrentDate } from './CurrentDate';
import { useCurrency } from './CurrencyProvider';

const PRICE = 69.9;

export function OrderChoice({ onCancel, onRefund }: { onCancel: () => void; onRefund: () => void }) {
  const { format } = useCurrency();
  const price = format(PRICE);

  return (
    <>
      <h1 className="amz-prime-title">Que souhaitez-vous faire ?</h1>
      <div className="amz-confirm-banner" role="status">
        <span className="amz-confirm-banner__icon" aria-hidden="true">✓</span>
        <div>
          <p className="amz-confirm-banner__title">Commande confirmée</p>
          <p className="amz-confirm-banner__text">Votre abonnement Amazon Prime est en cours d&apos;activation.</p>
        </div>
      </div>
      <div className="amz-order-box">
        <div className="amz-order-box__head">
          <div className="amz-order-box__product">
            <Image className="amz-order-box__product-img" src={primeImage} width={72} height={72} alt="Amazon Prime" />
            <p className="amz-order-box__name">Amazon Prime — 12 mois</p>
          </div>
          <strong className="amz-order-box__price">{price}</strong>
        </div>
        <dl className="amz-order-meta">
          <div><dt>N° de commande</dt><dd>701-4716423-0050892</dd></div>
          <div><dt>Date</dt><dd><CurrentDate /></dd></div>
        </dl>
        <p className="amz-order-status">Statut : <strong>Activation en cours</strong></p>
        <button className="amz-link-detail" type="button">Voir le détail</button>
      </div>
      <div className="amz-choice-grid">
        <button className="amz-choice-card amz-choice-card--primary" type="button" onClick={onCancel}>
          <strong className="amz-choice-card__title">Annuler l&apos;abonnement</strong>
          <span className="amz-choice-card__text">Je ne souhaite plus d&apos;abonnement Amazon Prime.</span>
        </button>
        <button className="amz-choice-card" type="button" onClick={onRefund}>
          <strong className="amz-choice-card__title">Demander un remboursement</strong>
          <span className="amz-choice-card__text">Je souhaite être remboursé de {price}.</span>
        </button>
      </div>
    </>
  );
}