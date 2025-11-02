export default function ProductCard({ product }) {
  const isNew = product.id % 7 === 0
  const out = product.id % 5 === 0

  return (
    <article className="card" aria-labelledby={'t-' + product.id}>
      <div className="media">
        {isNew && <span className="tag new">NEW PRODUCT</span>}
        {out && <span className="tag out">OUT OF STOCK</span>}
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="info">
        <h3 id={'t-' + product.id}>PRODUCT NAME</h3>
        <p className="price">Sign in or Create an account to see pricing</p>
      </div>

      <style jsx>{`
        .card {
          border: 1px solid #f0f0f0;
          background: #fff;
          border-radius: 2px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .media {
          position: relative;
          padding-top: 80%;
          background: #fafafa;
        }
        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .tag {
          position: absolute;
          top: 8px;
          left: 8px;
          padding: 6px 8px;
          font-size: 11px;
          border-radius: 2px;
          background: #fff;
          border: 1px solid #ddd;
        }
        .tag.out {
          left: auto;
          right: 8px;
          background: rgba(0, 0, 0, 0.7);
          color: #fff;
          border: none;
        }
        .info {
          padding: 10px;
        }
        .info h3 {
          font-family: 'Poppins', sans-serif;
          font-weight: 500;
          font-size: 13px;
          margin: 0 0 6px;
        }
        .price {
          font-size: 12px;
          color: #777;
          margin: 0;
        }
      `}</style>
    </article>
  )
}
