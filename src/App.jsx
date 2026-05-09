import { useState, useEffect } from 'react'
import { client } from './shopify'
import { Link } from 'react-router-dom'

const PRODUCT_QUERY = `
  query {
    products(first: 1) {
      edges {
        node {
          id
          title
          variants(first: 10) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                availableForSale
                image { url altText }
              }
            }
          }
          images(first: 1) {
            edges {
              node { url altText }
            }
          }
        }
      }
    }
  }
`

const CREATE_CART = `
  mutation cartCreate($variantId: ID!) {
    cartCreate(input: {
      lines: [{ quantity: 1, merchandiseId: $variantId }]
    }) {
      cart { checkoutUrl }
    }
  }
`

function getSwatchColor(title) {
  const t = title.toLowerCase()
  // Variant "3 Couleurs" → cercle tricolore
  if (t.includes('3') || t.includes('trois') || t.includes('couleur') || t.includes('pack') || t.includes('all')) {
    return 'conic-gradient(#4A4F5A 0deg 120deg, #52B8C0 120deg 240deg, #7FAD5A 240deg 360deg)'
  }
  if (t.includes('gray') || t.includes('grey') || t.includes('gris') || t.includes('dark') || t.includes('noir')) return '#4A4F5A'
  if (t.includes('blue') || t.includes('bleu') || t.includes('teal') || t.includes('turquoise')) return '#52B8C0'
  if (t.includes('green') || t.includes('vert') || t.includes('olive')) return '#7FAD5A'
  return '#4A4F5A'
}
export default function App() {
  const [product, setProduct] = useState(null)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [buying, setBuying] = useState(false)

  useEffect(() => {
    client.request(PRODUCT_QUERY).then(({ data }) => {
      const p = data.products.edges[0]?.node
      if (p) {
        setProduct(p)
        setSelectedVariant(p.variants.edges[0]?.node)
      }
      setLoading(false)
    })
  }, [])

  const handleBuy = async () => {
    if (!selectedVariant) return
    setBuying(true)
    const { data } = await client.request(CREATE_CART, {
      variables: { variantId: selectedVariant.id }
    })
    window.location.href = data.cartCreate.cart.checkoutUrl
  }

  const mainImage = product?.images.edges[0]?.node.url
  const displayImage = selectedVariant?.image?.url || mainImage


  const scrollToProduct = () => {
  document.getElementById('product').scrollIntoView({ behavior: 'smooth' })
}
  return (
    <div className="app">

      <nav className="nav">
        <span className="logo">🐾 PawBliss</span>
        <button onClick={scrollToProduct} className="nav-cta">Commander</button>
      </nav>

      <section className="hero">
        <div className="hero-bg">
          <video autoPlay muted loop playsInline>
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-tag">⭐ 4.7/5 — Plus de 876 familles satisfaites</p>
          <h1>Ton chien mérite <span className="accent">plus que son bol</span></h1>
          <p className="hero-sub">
            Le Lick Mat PawBliss ralentit les repas, réduit l'anxiété et transforme
            chaque bouchée en moment de plaisir. Résultat visible dès le premier usage.
          </p>
          <button onClick={scrollToProduct} className="btn-primary">Choisir ma couleur →</button>
        </div>
      </section>

      <section className="product" id="product">
        {loading ? (
          <div className="loading">Chargement...</div>
        ) : product ? (
          <div className="product-layout">
            <div className="product-img-wrap">
              {displayImage && (
                <img src={displayImage} alt="PawBliss Lick Mat" />
              )}
            </div>
            <div className="product-info">
              <h2>{product.title}</h2>
              <p className="product-sub">
                Silicone alimentaire · Sans BPA · Lave-vaisselle · Tous chiens
              </p>
              <div className="price">
                {parseFloat(selectedVariant?.price.amount).toFixed(2)} €
              </div>

              <div className="variants-block">
                <p className="variants-label">
                  Couleur sélectionnée : <strong>{selectedVariant?.title}</strong>
                </p>
                <div className="swatches">
                  {product.variants.edges.map(({ node }) => (
                    <button
                      key={node.id}
                      className={`swatch ${selectedVariant?.id === node.id ? 'active' : ''}`}
                      style={{ background: getSwatchColor(node.title) }}
                      onClick={() => setSelectedVariant(node)}
                      title={node.title}
                    />
                  ))}
                </div>
              </div>

              <button
                className="btn-buy"
                onClick={handleBuy}
                disabled={buying || !selectedVariant?.availableForSale}
              >
                {buying ? 'Redirection...' : 'Commander maintenant'}
              </button>

              <div className="guarantees">
                <div className="guarantee-item">
                  <span className="g-icon">🔒</span>
                  <span>Paiement sécurisé</span>
                </div>
                <div className="guarantee-item">
                  <span className="g-icon">🚚</span>
                  <span>Livraison France</span>
                </div>
                <div className="guarantee-item">
                  <span className="g-icon">💰</span>
                  <span>Satisfait ou remboursé</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="loading">Produit non disponible.</p>
        )}
      </section>

      <section className="faq">
        <h2>Questions fréquentes</h2>
        <div className="faq-list">
          <details>
            <summary>C'est adapté à tous les chiens ?</summary>
            <p>Oui — petits, moyens et grands chiens peuvent tous l'utiliser. La texture silicone est adaptée à toutes les tailles.</p>
          </details>
          <details>
            <summary>Qu'est-ce qu'on met dedans ?</summary>
            <p>Du yaourt nature, du beurre de cacahuète sans sel, du fromage frais, ou n'importe quelle friandise que ton chien adore.</p>
          </details>
          <details>
            <summary>Comment le nettoyer ?</summary>
            <p>Passe-le au lave-vaisselle ou rince-le sous l'eau chaude. Le silicone alimentaire résiste parfaitement.</p>
          </details>
          <details>
            <summary>Délai de livraison ?</summary>
            <p>10-18 jours ouvrés pour la France. Tu reçois un numéro de suivi dès l'expédition.</p>
          </details>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 PawBliss — Fait avec ❤️ pour les chiens</p>
        <div className="footer-links">
          <Link to="/policies/privacy-policy">Confidentialité</Link>
          <Link to="/policies/terms-of-service">CGV</Link>
          <Link to="/policies/refund-policy">Remboursements</Link>
        </div>
      </footer>

    </div>
  )
}