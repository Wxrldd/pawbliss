import { Link } from 'react-router-dom'
import './Policy.css'

export default function RefundPolicy() {
  return (
    <div className="policy-page">

      <nav className="policy-nav">
        <Link to="/" className="logo">🐾 PawBliss</Link>
        <Link to="/" className="back-link">← Retour à la boutique</Link>
      </nav>

      <header className="policy-header">
        <div>
          <h1>Politique de remboursement</h1>
          <p className="policy-date">En vigueur à compter du 8 mai 2026</p>
        </div>
      </header>

      <main className="policy-content">

        <p>
          Votre satisfaction est notre priorité. Nous appliquons une politique de retour de 30 jours
          à compter de la réception de votre commande. Passé ce délai, nous ne pouvons malheureusement
          pas vous proposer de remboursement ni d'échange.
        </p>

        <section>
          <h2>Conditions de retour</h2>
          <p>Pour être éligible à un retour, votre article doit :</p>
          <ul>
            <li>Être dans son état d'origine — non utilisé, non porté.</li>
            <li>Être accompagné de ses étiquettes et dans son emballage d'origine.</li>
            <li>Être accompagné du reçu ou de la preuve d'achat.</li>
          </ul>
          <p>
            Pour initier un retour, contactez-nous à{' '}
            <a href="mailto:contact@pawbliss.fr">contact@pawbliss.fr</a> avant de renvoyer l'article.
            Les retours envoyés sans demande préalable ne seront pas acceptés. Si votre retour est
            validé, nous vous transmettrons une étiquette d'expédition et les instructions d'envoi.
            L'adresse de retour est : <strong>17 Bis Rue Boileau, 45210, France</strong>.
          </p>
        </section>

        <section>
          <h2>Produits endommagés ou incorrects</h2>
          <p>
            Inspectez votre commande dès réception. Si votre article est défectueux, endommagé ou
            incorrect, contactez-nous immédiatement à{' '}
            <a href="mailto:contact@pawbliss.fr">contact@pawbliss.fr</a> avec une photo du problème.
            Nous évaluerons la situation et vous proposerons une solution adaptée (remplacement ou
            remboursement complet) sans frais supplémentaires de votre part.
          </p>
        </section>

        <section>
          <h2>Articles non retournables</h2>
          <p>Les catégories suivantes ne sont pas éligibles au retour :</p>
          <ul>
            <li>Produits périssables (aliments, plantes).</li>
            <li>Commandes sur mesure ou articles personnalisés.</li>
            <li>Produits de soins personnels déjà ouverts.</li>
            <li>Articles en promotion ou cartes-cadeaux.</li>
          </ul>
          <p>
            En cas de doute sur l'éligibilité d'un article, n'hésitez pas à nous contacter avant
            de passer commande.
          </p>
        </section>

        <section>
          <h2>Échanges</h2>
          <p>
            Vous souhaitez un autre article ? Le moyen le plus rapide est de retourner votre article
            actuel et, une fois le retour accepté, de passer une nouvelle commande séparée pour
            l'article souhaité.
          </p>
        </section>

        <section>
          <h2>Droit de rétractation — Union européenne (14 jours)</h2>
          <p>
            Conformément à la législation européenne, si vous résidez dans l'Union européenne, vous
            disposez d'un délai de <strong>14 jours</strong> à compter de la réception de votre
            commande pour exercer votre droit de rétractation, sans avoir à vous justifier. L'article
            doit être retourné dans son état d'origine, non utilisé, avec ses étiquettes et son
            emballage d'origine, accompagné de la preuve d'achat.
          </p>
        </section>

        <section>
          <h2>Traitement des remboursements</h2>
          <p>
            Dès réception et inspection de votre retour, nous vous informerons de l'approbation ou du
            refus de votre remboursement. En cas d'approbation, le remboursement sera effectué
            automatiquement sur votre moyen de paiement d'origine dans un délai de{' '}
            <strong>10 jours ouvrables</strong>. Votre banque peut mettre un délai supplémentaire pour
            afficher la transaction.
          </p>
          <p>
            Si vous n'avez pas reçu votre remboursement après 15 jours ouvrables, contactez-nous à{' '}
            <a href="mailto:contact@pawbliss.fr">contact@pawbliss.fr</a>.
          </p>
        </section>

        <section className="policy-contact">
          <h2>Nous contacter</h2>
          <p>Pour toute question relative aux retours et remboursements :</p>
          <ul>
            <li><strong>E-mail :</strong> <a href="mailto:contact@pawbliss.fr">contact@pawbliss.fr</a></li>
            <li><strong>Téléphone :</strong> 07 81 70 96 54</li>
            <li><strong>Adresse :</strong> 17 Bis Rue Boileau, 45210, France</li>
          </ul>
        </section>

      </main>

      <footer className="policy-footer">
        <p>© 2026 PawBliss — Fait avec ❤️ pour les chiens</p>
        <div className="policy-footer-links">
          <Link to="/">Accueil</Link>
          <Link to="/policies/privacy-policy">Confidentialité</Link>
          <Link to="/policies/terms-of-service">CGV</Link>
          <Link to="/policies/refund-policy">Remboursements</Link>
        </div>
      </footer>

    </div>
  )
}