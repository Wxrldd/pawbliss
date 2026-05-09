import { Link } from 'react-router-dom'
import './Policy.css'

export default function TermsOfService() {
  return (
    <div className="policy-page">

      <nav className="policy-nav">
        <Link to="/" className="logo">🐾 PawBliss</Link>
        <Link to="/" className="back-link">← Retour à la boutique</Link>
      </nav>

      <header className="policy-header">
        <div>
          <h1>Conditions générales de vente</h1>
          <p className="policy-date">En vigueur à compter du 8 mai 2026</p>
        </div>
      </header>

      <main className="policy-content">

        <p>
          Bienvenue chez PawBliss. Les présentes Conditions générales de vente (« CGV ») régissent
          votre utilisation de notre boutique en ligne et de l'ensemble des services associés. En
          accédant à nos Services, vous acceptez d'être lié(e) par ces CGV ainsi que par notre{' '}
          <Link to="/policies/privacy-policy">Politique de confidentialité</Link>. Si vous n'acceptez
          pas ces conditions, veuillez ne pas utiliser nos Services.
        </p>

        <section>
          <h2>Article 1 — Accès et compte</h2>
          <p>
            En acceptant ces CGV, vous déclarez avoir atteint l'âge de la majorité légale dans votre
            pays de résidence. Pour utiliser les Services, il peut vous être demandé de fournir des
            informations exactes, à jour et complètes (adresse e-mail, facturation, livraison). Vous
            êtes seul(e) responsable de la sécurité de vos identifiants de compte et de toute
            activité qui en découle. Vous n'êtes pas autorisé(e) à transférer, vendre ou céder votre
            compte à un tiers.
          </p>
        </section>

        <section>
          <h2>Article 2 — Nos produits</h2>
          <p>
            Nous veillons à présenter fidèlement nos produits. Cependant, les couleurs ou l'apparence
            peuvent légèrement différer selon votre écran et ses paramètres. Nous ne garantissons pas
            que les produits répondront en tous points à vos attentes. Toutes les descriptions sont
            susceptibles d'être modifiées à tout moment, et nous nous réservons le droit de retirer
            un produit de la vente ou d'en limiter les quantités disponibles.
          </p>
        </section>

        <section>
          <h2>Article 3 — Commandes</h2>
          <p>
            Toute commande constitue une offre d'achat. PawBliss se réserve le droit d'accepter ou
            de refuser toute commande à sa discrétion. La commande n'est considérée comme confirmée
            qu'après réception d'une confirmation écrite de notre part et traitement du paiement.
            Veuillez vérifier votre commande avant de la soumettre : les demandes d'annulation ne
            peuvent être garanties une fois la commande confirmée. Vos achats sont soumis à notre{' '}
            <Link to="/policies/refund-policy">Politique de remboursement</Link>.
          </p>
        </section>

        <section>
          <h2>Article 4 — Prix et facturation</h2>
          <p>
            Les prix sont susceptibles d'être modifiés sans préavis. Le prix facturé est celui en
            vigueur au moment de la commande, tel qu'indiqué dans l'e-mail de confirmation. Sauf
            mention contraire, les prix n'incluent pas les taxes, frais de livraison ou droits de
            douane. En passant commande, vous garantissez que vos informations de paiement sont
            exactes et que vous êtes autorisé(e) à utiliser le moyen de paiement renseigné.
          </p>
        </section>

        <section>
          <h2>Article 5 — Expédition et livraison</h2>
          <p>
            Les délais de livraison indiqués sont des estimations et ne sont pas garantis. Nous
            déclinons toute responsabilité pour les retards causés par les transporteurs, les
            formalités douanières ou tout événement hors de notre contrôle. Dès que les produits
            sont remis au transporteur, la propriété et les risques de perte vous sont transférés.
          </p>
        </section>

        <section>
          <h2>Article 6 — Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus présents sur nos Services (marques, textes, images, vidéos,
            graphiques, designs) est la propriété exclusive de PawBliss ou de ses concédants de
            licence, protégé par les lois applicables en matière de propriété intellectuelle. Vous
            êtes autorisé(e) à utiliser ces contenus uniquement à des fins personnelles et non
            commerciales. Toute reproduction, distribution ou utilisation commerciale sans accord
            écrit préalable est strictement interdite.
          </p>
        </section>

        <section>
          <h2>Article 7 — Outils tiers optionnels</h2>
          <p>
            Certains outils ou services tiers peuvent être accessibles via nos Services. Nous n'avons
            aucun contrôle sur ces outils et les mettons à disposition « en l'état », sans garantie
            d'aucune sorte. Leur utilisation se fait sous votre entière responsabilité.
          </p>
        </section>

        <section>
          <h2>Article 8 — Liens vers des sites tiers</h2>
          <p>
            Nos Services peuvent contenir des liens vers des sites tiers. Nous ne sommes pas
            responsables de leur contenu, de leur exactitude ni de leurs pratiques. Vous accédez à
            ces sites à vos propres risques.
          </p>
        </section>

        <section>
          <h2>Article 9 — Relation avec Shopify</h2>
          <p>
            PawBliss utilise la plateforme Shopify pour vous proposer ses Services. Toute vente est
            réalisée directement avec PawBliss. Shopify n'est responsable d'aucun aspect des
            transactions entre vous et PawBliss, y compris tout dommage ou préjudice résultant des
            produits achetés.
          </p>
        </section>

        <section>
          <h2>Article 10 — Politique de confidentialité</h2>
          <p>
            Toutes les informations personnelles collectées sont régies par notre{' '}
            <Link to="/policies/privacy-policy">Politique de confidentialité</Link>, ainsi que par
            la{' '}
            <a href="https://www.shopify.com/legal/privacy/app-users" target="_blank" rel="noreferrer">
              Politique de confidentialité de Shopify
            </a>
            . En utilisant nos Services, vous reconnaissez avoir lu ces politiques.
          </p>
        </section>

        <section>
          <h2>Article 11 — Avis et retours d'expérience</h2>
          <p>
            En soumettant un avis, une suggestion ou tout autre retour d'expérience, vous accordez
            à PawBliss une licence mondiale, perpétuelle et non exclusive pour l'utiliser à toute
            fin commerciale ou promotionnelle. Vous garantissez que vos contributions sont exactes,
            originales et ne violent aucun droit de tiers. PawBliss se réserve le droit de modérer
            ou supprimer tout contenu jugé inapproprié.
          </p>
        </section>

        <section>
          <h2>Article 12 — Erreurs et inexactitudes</h2>
          <p>
            Nos Services peuvent occasionnellement contenir des erreurs (prix, disponibilité,
            descriptions). Nous nous réservons le droit de corriger ces erreurs et, le cas échéant,
            d'annuler des commandes passées sur la base d'informations incorrectes, sans préavis.
          </p>
        </section>

        <section>
          <h2>Article 13 — Utilisations interdites</h2>
          <p>Vous vous engagez à ne pas utiliser nos Services pour :</p>
          <ul>
            <li>Des activités illicites, frauduleuses ou malveillantes.</li>
            <li>Violer des droits de propriété intellectuelle.</li>
            <li>Harceler, menacer ou nuire à autrui.</li>
            <li>Transmettre des virus, spams ou contenus malveillants.</li>
            <li>Collecter des données personnelles d'autres utilisateurs.</li>
            <li>Utiliser des outils automatisés (robots, scrapers) sans autorisation écrite.</li>
            <li>Contourner les mesures de sécurité de nos Services.</li>
          </ul>
          <p>
            Tout manquement à ces règles peut entraîner la suspension ou résiliation de votre
            compte sans préavis.
          </p>
        </section>

        <section>
          <h2>Article 14 — Agents automatisés</h2>
          <p>
            Tout agent logiciel autonome souhaitant accéder à nos Services doit s'identifier
            clairement dans ses requêtes HTTP, ne pas simuler un comportement humain, et se
            conformer à toutes les restrictions techniques que nous mettons en place. Nous pouvons
            bloquer tout agent qui ne respecterait pas ces conditions.
          </p>
        </section>

        <section>
          <h2>Article 15 — Résiliation</h2>
          <p>
            Nous nous réservons le droit de résilier votre accès aux Services à tout moment et sans
            préavis en cas de violation des présentes CGV. Les articles relatifs à la propriété
            intellectuelle, la limitation de responsabilité, l'indemnisation et la loi applicable
            restent en vigueur après toute résiliation.
          </p>
        </section>

        <section>
          <h2>Article 16 — Exclusion de garanties</h2>
          <p>
            Nos Services et produits sont fournis « en l'état » et « selon disponibilité », sans
            garantie expresse ou implicite d'aucune sorte, notamment en ce qui concerne la
            qualité marchande ou l'aptitude à un usage particulier. Nous ne garantissons pas que
            l'accès aux Services sera ininterrompu ou exempt d'erreurs.
          </p>
        </section>

        <section>
          <h2>Article 17 — Limitation de responsabilité</h2>
          <p>
            Dans la mesure maximale autorisée par la loi, PawBliss et ses partenaires ne pourront
            être tenus responsables de dommages directs, indirects, accessoires ou consécutifs
            résultant de votre utilisation des Services ou de tout produit acheté via ces derniers.
          </p>
        </section>

        <section>
          <h2>Article 18 — Indemnisation</h2>
          <p>
            Vous vous engagez à indemniser PawBliss pour toute perte, dommage ou réclamation
            découlant de votre violation des présentes CGV, de la loi applicable ou des droits d'un
            tiers.
          </p>
        </section>

        <section>
          <h2>Articles 19 à 24 — Dispositions générales</h2>
          <ul>
            <li><strong>Divisibilité :</strong> si une clause est jugée inapplicable, les autres restent en vigueur.</li>
            <li><strong>Accord intégral :</strong> ces CGV constituent l'intégralité de l'accord entre vous et PawBliss.</li>
            <li><strong>Cession :</strong> vous ne pouvez pas céder vos droits sans notre accord écrit préalable.</li>
            <li><strong>Loi applicable :</strong> ces CGV sont régies par les lois applicables dans la juridiction du siège de PawBliss.</li>
            <li><strong>Modifications :</strong> nous pouvons mettre à jour ces CGV à tout moment. La version en vigueur est celle publiée sur cette page.</li>
          </ul>
        </section>

        <section className="policy-contact">
          <h2>Article 25 — Nous contacter</h2>
          <p>Pour toute question relative aux présentes CGV :</p>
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