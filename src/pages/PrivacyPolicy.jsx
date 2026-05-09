import { Link } from 'react-router-dom'
import './Policy.css'

export default function PrivacyPolicy() {
  return (
    <div className="policy-page">

      <nav className="policy-nav">
        <Link to="/" className="logo">🐾 PawBliss</Link>
        <Link to="/" className="back-link">← Retour à la boutique</Link>
      </nav>

      <header className="policy-header">
        <div>
          <h1>Politique de confidentialité</h1>
          <p className="policy-date">Dernière mise à jour : 8 mai 2026</p>
        </div>
      </header>

      <main className="policy-content">

        <p>
          PawBliss exploite cette boutique et ce site web afin de vous fournir une expérience
          d'achat personnalisée (ci-après les « Services »). La présente Politique décrit la façon
          dont nous collectons, utilisons et divulguons vos informations personnelles. En cas de
          contradiction avec nos Conditions de service, la présente Politique prévaut.
        </p>
        <p>
          En utilisant nos Services, vous reconnaissez avoir lu et compris la présente Politique de
          confidentialité.
        </p>

        <section>
          <h2>Informations personnelles collectées</h2>
          <p>Nous pouvons collecter les catégories suivantes selon votre utilisation des Services :</p>
          <ul>
            <li><strong>Coordonnées :</strong> nom, adresse postale, adresse de facturation et de livraison, numéro de téléphone, adresse e-mail.</li>
            <li><strong>Informations financières :</strong> numéros de carte bancaire, informations de paiement, détails de transaction.</li>
            <li><strong>Informations de compte :</strong> identifiants, mot de passe, préférences et paramètres.</li>
            <li><strong>Informations de transaction :</strong> articles consultés, ajoutés au panier, achetés, retournés ou annulés.</li>
            <li><strong>Communications :</strong> messages envoyés à notre service client.</li>
            <li><strong>Informations sur l'appareil :</strong> type d'appareil, navigateur, adresse IP, identifiants uniques.</li>
            <li><strong>Données d'utilisation :</strong> comment et quand vous accédez aux Services et interagissez avec eux.</li>
          </ul>
        </section>

        <section>
          <h2>Sources des informations</h2>
          <ul>
            <li><strong>Directement auprès de vous</strong> lors de la création d'un compte, d'une commande ou d'une prise de contact.</li>
            <li><strong>Automatiquement</strong> via cookies et technologies similaires lors de votre navigation.</li>
            <li><strong>Auprès de nos prestataires</strong> qui collectent certaines informations en notre nom.</li>
            <li><strong>Auprès de partenaires ou tiers</strong> avec lesquels nous travaillons.</li>
          </ul>
        </section>

        <section>
          <h2>Utilisation de vos informations</h2>
          <ul>
            <li><strong>Fournir et améliorer les Services :</strong> traitement des commandes, gestion du compte, expédition, retours, personnalisation de l'expérience d'achat.</li>
            <li><strong>Marketing et publicité :</strong> envoi de communications promotionnelles, affichage de publicités ciblées basées sur votre activité.</li>
            <li><strong>Sécurité et prévention de la fraude :</strong> authentification, détection et prévention des activités frauduleuses.</li>
            <li><strong>Communication :</strong> service client, réponses à vos demandes, entretien de notre relation commerciale.</li>
            <li><strong>Obligations légales :</strong> conformité aux lois applicables, réponses aux demandes judiciaires, application de nos conditions.</li>
          </ul>
        </section>

        <section>
          <h2>Partage de vos informations</h2>
          <p>Nous pouvons divulguer vos informations personnelles dans les circonstances suivantes :</p>
          <ul>
            <li><strong>Shopify et prestataires de services :</strong> traitement des paiements, analyse, logistique, service client, stockage cloud.</li>
            <li><strong>Partenaires marketing :</strong> pour vous adresser des publicités personnalisées.</li>
            <li><strong>Sur votre instruction :</strong> expédition de produits, intégrations de connexion tierces.</li>
            <li><strong>Affiliés et groupe de sociétés.</strong></li>
            <li><strong>Obligations légales :</strong> transactions commerciales, injonctions judiciaires, application de nos politiques.</li>
          </ul>
        </section>

        <section>
          <h2>Relation avec Shopify</h2>
          <p>
            Les Services sont hébergés par Shopify, qui collecte et traite certaines informations vous
            concernant afin de fournir et améliorer les Services. Pour en savoir plus, consultez la{' '}
            <a href="https://www.shopify.com/legal/privacy/app-users" target="_blank" rel="noreferrer">
              Politique de confidentialité des consommateurs de Shopify
            </a>
            . Vous pouvez exercer vos droits relatifs aux données traitées par Shopify via le{' '}
            <a href="https://privacy.shopify.com/fr" target="_blank" rel="noreferrer">
              portail de confidentialité Shopify
            </a>.
          </p>
        </section>

        <section>
          <h2>Liens vers des sites tiers</h2>
          <p>
            Nos Services peuvent contenir des liens vers des sites tiers. Nous vous recommandons de
            consulter leurs politiques de confidentialité. Nous ne sommes pas responsables de leur
            contenu ni de leurs pratiques en matière de protection des données.
          </p>
        </section>

        <section>
          <h2>Protection des enfants</h2>
          <p>
            Nos Services ne sont pas destinés aux mineurs. Nous ne collectons sciemment aucune
            information personnelle les concernant. Si vous êtes parent ou tuteur d'un enfant qui
            nous a transmis ses données, contactez-nous pour en demander la suppression.
          </p>
        </section>

        <section>
          <h2>Sécurité et conservation</h2>
          <p>
            Nous mettons en œuvre des mesures raisonnables pour protéger vos informations, mais aucune
            méthode de transmission ou de stockage n'est infaillible. La durée de conservation de vos
            données dépend des besoins liés à votre compte, à nos obligations légales et à la résolution
            d'éventuels litiges.
          </p>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>Selon votre lieu de résidence, vous disposez des droits suivants :</p>
          <ul>
            <li><strong>Droit d'accès :</strong> demander l'accès aux informations personnelles que nous détenons sur vous.</li>
            <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données.</li>
            <li><strong>Droit de rectification :</strong> demander la correction d'informations inexactes.</li>
            <li><strong>Droit à la portabilité :</strong> recevoir une copie de vos données dans un format structuré.</li>
            <li><strong>Gestion des communications :</strong> vous désabonner de nos e-mails promotionnels à tout moment via le lien inclus dans chaque message.</li>
          </ul>
          <p>
            Si vous résidez dans l'EEE ou au Royaume-Uni, vous bénéficiez également du droit d'opposition
            au traitement, de limitation et de retrait du consentement. Pour exercer vos droits, contactez-nous
            ou consultez{' '}
            <a href="https://privacy.shopify.com/fr" target="_blank" rel="noreferrer">privacy.shopify.com/fr</a>.
          </p>
        </section>

        <section>
          <h2>Plaintes</h2>
          <p>
            Pour toute plainte relative à notre traitement de vos données, contactez-nous aux coordonnées
            ci-dessous. Si vous résidez dans l'EEE, vous pouvez également saisir l'
            <a href="https://edpb.europa.eu/about-edpb/about-edpb/members" target="_blank" rel="noreferrer">
              autorité de protection des données compétente de votre pays
            </a>.
          </p>
        </section>

        <section>
          <h2>Transferts internationaux</h2>
          <p>
            Vos informations peuvent être transférées et traitées en dehors de votre pays de résidence.
            Pour les transferts depuis l'EEE ou le Royaume-Uni, nous nous appuyons sur des mécanismes
            reconnus tels que les clauses contractuelles types de la Commission européenne.
          </p>
        </section>

        <section>
          <h2>Modifications de cette politique</h2>
          <p>
            Nous pouvons mettre à jour cette Politique à tout moment. La date de « Dernière mise à jour »
            en haut de page sera modifiée en conséquence. Nous vous informerons des changements significatifs
            conformément à la législation applicable.
          </p>
        </section>

        <section className="policy-contact">
          <h2>Nous contacter</h2>
          <p>Pour toute question ou pour exercer vos droits :</p>
          <ul>
            <li><strong>E-mail :</strong> <a href="mailto:contact@pawbliss.fr">contact@pawbliss.fr</a></li>
            <li><strong>Adresse :</strong> 17 Bis Rue Boileau, 45210, France</li>
            <li><strong>Téléphone :</strong> 07 81 70 9§ 54</li>

          </ul>
          <p className="policy-controller">
            PawBliss est le responsable du traitement de vos informations personnelles au sens de la
            législation applicable en matière de protection des données.
          </p>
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