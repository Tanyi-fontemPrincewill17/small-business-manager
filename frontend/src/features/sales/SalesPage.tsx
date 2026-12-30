
import { useEffect, useState } from 'react'
import { db, type Product } from '../../database/db'

export default function SalesPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [productId, setProductId] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [amountPaid, setAmountPaid] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadProducts() {
    const allProducts = await db.products.toArray()
    setProducts(allProducts)
  }

  useEffect(() => {
    void loadProducts()
  }, [])

  const selectedProduct = products.find(
    (product) => product.id === Number(productId),
  )

  const saleQuantity = Number(quantity)
  const totalAmount = selectedProduct
    ? selectedProduct.sellingPrice * saleQuantity
    : 0

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!selectedProduct || selectedProduct.id === undefined) {
      setError('Please select a product.')
      return
    }

    if (!Number.isInteger(saleQuantity) || saleQuantity <= 0) {
      setError('Enter a valid quantity.')
      return
    }

    if (saleQuantity > selectedProduct.quantity) {
      setError('The requested quantity exceeds available stock.')
      return
    }

    const paid = Number(amountPaid)

    if (
      amountPaid.trim() === '' ||
      !Number.isFinite(paid) ||
      paid < 0 ||
      paid > totalAmount
    ) {
      setError('Enter a valid payment amount.')
      return
    }

    const balance = totalAmount - paid
    const paymentStatus =
      balance === 0 ? 'paid' : paid > 0 ? 'partial' : 'unpaid'

    try {
      await db.transaction('rw', db.products, db.sales, async () => {
        const currentProduct = await db.products.get(selectedProduct.id!)

        if (!currentProduct || currentProduct.quantity < saleQuantity) {
          throw new Error('Insufficient stock. Please refresh and try again.')
        }

        await db.sales.add({
          clientId: crypto.randomUUID(),
          productId: currentProduct.id!,
          productName: currentProduct.name,
          quantity: saleQuantity,
          unitPrice: currentProduct.sellingPrice,
          costPrice: currentProduct.costPrice,
          totalAmount,
          amountPaid: paid,
          balance,
          paymentStatus,
          createdAt: new Date().toISOString(),
        })

        await db.products.update(currentProduct.id!, {
          quantity: currentProduct.quantity - saleQuantity,
          updatedAt: new Date().toISOString(),
        })
      })

      setMessage('Sale recorded successfully!')
      setQuantity('1')
      setAmountPaid('')
      await loadProducts()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to record sale.',
      )
    }
  }

  return (
    <section className="sales-page">
      <div className="sales-header">
        <div>
          <h2>Sales Management</h2>
          <p>Record sales and manage customer payments.</p>
        </div>
      </div>

      <div className="panel sales-form-panel">
        <h3>Record a New Sale</h3>

        <form onSubmit={handleSubmit} className="sales-form">
          <label htmlFor="sale-product">Select Product</label>
          <select
            id="sale-product"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            required
          >
            <option value="">Choose a product</option>
            {products.map((product) => (
              <option
                key={product.id}
                value={product.id}
                disabled={product.quantity <= 0}
              >
                {product.name} ({product.quantity} available)
              </option>
            ))}
          </select>

          <label htmlFor="sale-quantity">Quantity Sold</label>
          <input
            id="sale-quantity"
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            required
          />

          {selectedProduct && (
            <div className="sale-calculation">
              <p>
                Selling price: {selectedProduct.sellingPrice.toLocaleString()} FCFA
              </p>
              <p>
                Available stock: {selectedProduct.quantity}
              </p>
              <h3>
                Total: {totalAmount.toLocaleString()} FCFA
              </h3>
            </div>
          )}

          <label htmlFor="sale-paid">Amount Paid (FCFA)</label>
          <input
            id="sale-paid"
            type="number"
            min="0"
            step="any"
            value={amountPaid}
            onChange={(event) => setAmountPaid(event.target.value)}
            placeholder="Enter amount received"
            required
          />

          {selectedProduct && amountPaid !== '' && (
            <p>
              Outstanding balance:{' '}
              {Math.max(0, totalAmount - Number(amountPaid)).toLocaleString()} FCFA
            </p>
          )}

          <button type="submit">Record Sale</button>
        </form>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    </section>
  )
}
