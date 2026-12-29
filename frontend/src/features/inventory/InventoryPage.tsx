import { useEffect, useState, type FormEvent } from 'react'
import { db, type Product } from '../../database/db'

const emptyForm = {
  name: '',
  unit: 'Pieces',
  costPrice: '',
  sellingPrice: '',
  quantity: '',
  threshold: '5',
}

const units = ['Pieces', 'Bags', 'Bottles', 'Cartons', 'Kilograms', 'Litres']

const formatMoney = (amount: number) => `${amount.toLocaleString('en-US')} FCFA`

function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  async function loadProducts() {
    setProducts(await db.products.toArray())
  }

  useEffect(() => {
    loadProducts().catch(() => setError('Could not load products.'))
  }, [])

  function updateField(field: keyof typeof emptyForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function closeForm() {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
    setError('')
  }

  function startEdit(product: Product) {
    setForm({
      name: product.name,
      unit: product.unit,
      costPrice: String(product.costPrice),
      sellingPrice: String(product.sellingPrice),
      quantity: String(product.quantity),
      threshold: String(product.lowStockThreshold),
    })
    setEditingId(product.clientId)
    setShowForm(true)
    setError('')
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return

    try {
      await db.products.filter((p) => p.clientId === product.clientId).delete()
      if (editingId === product.clientId) closeForm()
      await loadProducts()
    } catch {
      setError('Could not delete the product. Please try again.')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const details = {
      name: form.name.trim(),
      unit: form.unit,
      costPrice: Number(form.costPrice),
      sellingPrice: Number(form.sellingPrice),
      quantity: Number(form.quantity),
      lowStockThreshold: Number(form.threshold),
    }

    if (
      !details.name ||
      !(details.costPrice >= 0) ||
      !(details.sellingPrice > 0) ||
      !(details.quantity >= 0) ||
      !(details.lowStockThreshold >= 0)
    ) {
      setError('Please enter valid product details and prices.')
      return
    }

    try {
      const now = new Date().toISOString()

      if (editingId) {
        await db.products
          .filter((p) => p.clientId === editingId)
          .modify({ ...details, updatedAt: now })
      } else {
        await db.products.add({
          clientId: crypto.randomUUID(),
          ...details,
          createdAt: now,
          updatedAt: now,
        })
      }

      closeForm()
      await loadProducts()
    } catch {
      setError('Could not save the product. Please try again.')
    }
  }

  const numberInput = (
    label: string,
    field: 'costPrice' | 'sellingPrice' | 'quantity' | 'threshold',
    min = '0',
    step = '1',
  ) => (
    <label>
      {label}
      <input
        type="number"
        min={min}
        step={step}
        value={form[field]}
        onChange={(event) => updateField(field, event.target.value)}
        required
      />
    </label>
  )

  const lowStockCount = products.filter(
    (p) => p.quantity <= p.lowStockThreshold,
  ).length

  return (
    <section className="inventory-page">
      <div className="inventory-header">
        <div>
          <h2>Product inventory</h2>
          <p>Manage your products and monitor available stock.</p>
        </div>
        <button
          className="primary-button"
          onClick={() => (showForm ? closeForm() : setShowForm(true))}
        >
          {showForm ? 'Cancel' : '+ Add product'}
        </button>
      </div>

      {showForm && (
        <form className="product-form panel" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit product' : 'Add a new product'}</h3>

          <label>
            Product name
            <input
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="e.g. Rice"
              required
            />
          </label>

          <label>
            Unit
            <select
              value={form.unit}
              onChange={(event) => updateField('unit', event.target.value)}
            >
              {units.map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          </label>

          {numberInput('Cost price (FCFA)', 'costPrice')}
          {numberInput('Selling price (FCFA)', 'sellingPrice', '1')}
          {numberInput('Available quantity', 'quantity', '0', 'any')}
          {numberInput('Low-stock threshold', 'threshold', '0', 'any')}

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button" type="submit">
            {editingId ? 'Save changes' : 'Save product'}
          </button>
        </form>
      )}

      {error && !showForm && <p className="form-error">{error}</p>}

      <div className="inventory-summary">
        <article className="stat-card">
          <span>Total products</span>
          <strong className="stat-value">{products.length}</strong>
        </article>
        <article className="stat-card">
          <span>Low-stock products</span>
          <strong className="stat-value">{lowStockCount}</strong>
        </article>
      </div>

      <div className="panel inventory-table-panel">
        <h3>Registered products</h3>

        {products.length === 0 ? (
          <p className="empty-inventory">
            No products have been added yet. Select Add product to get started.
          </p>
        ) : (
          <div className="table-scroll">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Cost price</th>
                  <th>Selling price</th>
                  <th>Quantity</th>
                  <th>Stock status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const isLow = product.quantity <= product.lowStockThreshold

                  return (
                    <tr key={product.clientId}>
                      <td>
                        <strong>{product.name}</strong>
                        <small>{product.unit}</small>
                      </td>
                      <td>{formatMoney(product.costPrice)}</td>
                      <td>{formatMoney(product.sellingPrice)}</td>
                      <td>{product.quantity}</td>
                      <td>
                        <span className={isLow ? 'stock-warning' : 'stock-good'}>
                          {isLow ? 'Low stock' : 'In stock'}
                        </span>
                      </td>
                      <td>
                        <button className="text-button" onClick={() => startEdit(product)}>
                          Edit
                        </button>
                        <button className="text-button" onClick={() => handleDelete(product)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default InventoryPage
