import { products } from '../content/products'
import { Arrow, GitHub } from './Icons'
import { MemePreview } from './MemePreview'
import { Section } from './Section'
import './Products.css'

export function Products() {
  return (
    <Section id="products" index={1} title="产品" en="Products">
      {products.length === 0 && <p>新产品正在开发中。</p>}
      {products.map(product => (
        <article className="product" key={product.name}>
          <div className="product-info">
            <p className="product-meta">
              <span className="eyebrow">{product.status}</span>
              <span>{product.platform}</span>
            </p>
            <h3>{product.name}</h3>
            <p className="product-desc">{product.desc}</p>
            {product.url && (
              <a
                className="action"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`在 GitHub 查看 ${product.name}`}
              >
                <GitHub /> GitHub <span className="action-icon"><Arrow angle={-45} /></span>
              </a>
            )}
          </div>
          {product.name === 'MeMeMio' && <MemePreview />}
        </article>
      ))}
    </Section>
  )
}
