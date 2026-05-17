import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { createProduct, deleteProduct, fetchProducts, updateProduct } from '../../services/productService';
import LoadingSpinner from '../../components/LoadingSpinner';

const categories = ['Accessories', 'Hardware', 'Peripherals', 'Games', 'Consoles'];

export default function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: categories[0], stock: 0, imageUrl: '', description: '' });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await fetchProducts();
        if (!active) return;
        setProducts(data || []);
      } catch (loadError) {
        console.error(loadError);
        setError('Unable to load products.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const term = search.toLowerCase();
      const matchSearch = product.name?.toLowerCase().includes(term) || product.category?.toLowerCase().includes(term) || product.description?.toLowerCase().includes(term);
      const matchFilter = filter === 'All' || product.category === filter;
      return matchSearch && matchFilter;
    });
  }, [products, search, filter]);

  const resetForm = () => {
    setSelectedProduct(null);
    setForm({ name: '', price: '', category: categories[0], stock: 0, imageUrl: '', description: '' });
    setError('');
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: name === 'stock' || name === 'price' ? Number(value) : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.price) {
      setError('Name and price are required.');
      return;
    }

    setFormLoading(true);
    try {
      if (selectedProduct) {
        const updated = await updateProduct(selectedProduct._id || selectedProduct.id, {
          ...selectedProduct,
          ...form,
          images: form.imageUrl ? [form.imageUrl] : selectedProduct.images || [],
        });
        setProducts((prev) => prev.map((item) => (item._id === updated._id || item.id === updated.id ? updated : item)));
      } else {
        const created = await createProduct({ ...form, images: form.imageUrl ? [form.imageUrl] : [] });
        setProducts((prev) => [created, ...prev]);
      }
      resetForm();
    } catch (submitError) {
      console.error(submitError);
      setError('Unable to save product.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setForm({
      name: product.name || '',
      price: product.price || 0,
      category: product.category || categories[0],
      stock: product.stock ?? 0,
      imageUrl: product.images?.[0] || '',
      description: product.description || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (product) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(product._id || product.id);
      setProducts((prev) => prev.filter((item) => (item._id || item.id) !== (product._id || product.id)));
    } catch (deleteError) {
      console.error(deleteError);
      setError('Unable to remove product.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.4fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card border border-gray-800 bg-gray-900/80"
        >
          <h2 className="text-2xl font-semibold text-white mb-2">Product Editor</h2>
          <p className="text-sm text-gray-400 mb-6">Create new inventory items or update existing product details.</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-gray-300">Product Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  className="input-field mt-2"
                  placeholder="Shadow Blade"
                />
              </label>
              <label className="block">
                <span className="text-sm text-gray-300">Price</span>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleFormChange}
                  className="input-field mt-2"
                  placeholder="199.99"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-gray-300">Category</span>
                <select name="category" value={form.category} onChange={handleFormChange} className="input-field mt-2">
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-gray-300">Stock</span>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleFormChange}
                  className="input-field mt-2"
                  placeholder="25"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-gray-300">Image URL</span>
                <input
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleFormChange}
                  className="input-field mt-2"
                  placeholder="https://..."
                />
              </label>
              <label className="block">
                <span className="text-sm text-gray-300">Description</span>
                <input
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  className="input-field mt-2"
                  placeholder="Add a short product description"
                />
              </label>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" disabled={formLoading} className="btn-primary w-full sm:w-auto">
                {formLoading ? 'Saving...' : selectedProduct ? 'Update Product' : 'Add Product'}
              </button>
              {selectedProduct && (
                <button type="button" onClick={resetForm} className="btn-secondary w-full sm:w-auto">
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="card border border-gray-800 bg-gray-900/80"
        >
          <h2 className="text-2xl font-semibold text-white mb-2">Inventory Filters</h2>
          <p className="text-sm text-gray-400 mb-6">Search, filter, and manage stock across all listings.</p>
          <div className="space-y-4">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="input-field w-full"
              placeholder="Search products..."
            />
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="input-field w-full">
              <option>All</option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
        </motion.div>
      </div>

      <div className="card border border-gray-800 bg-gray-900/80 overflow-x-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Product Catalog</h3>
            <p className="text-gray-400 text-sm">Manage your product catalog and stock levels.</p>
          </div>
          <span className="rounded-2xl bg-gaming-purple/10 px-4 py-2 text-sm text-gaming-purple">{filteredProducts.length} items</span>
        </div>

        {isLoading ? (
          <div className="py-12 text-center">
            <LoadingSpinner size="lg" color="white" />
          </div>
        ) : (
          <table className="min-w-full text-left text-sm text-gray-300">
            <thead className="border-b border-gray-800 text-xs uppercase tracking-[0.2em] text-gray-500">
              <tr>
                <th className="px-4 py-4">Product</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Stock</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredProducts.map((product, index) => (
                <motion.tr
                  key={product._id || product.id || index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className="hover:bg-gray-900/80"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-gray-800 overflow-hidden flex items-center justify-center text-lg text-white">
                        {product.images?.[0] ? (
                          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                        ) : (
                          '🎮'
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.description || 'No description'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-300">{product.category || 'Other'}</td>
                  <td className="px-4 py-4 font-semibold text-gaming-purple">${product.price?.toFixed(2) ?? 0}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${product.stock > 10 ? 'bg-green-500/20 text-green-300' : product.stock > 0 ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300'}`}>
                      {product.stock} in stock
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => handleEdit(product)} className="text-cyan-300 hover:text-cyan-200">Edit</button>
                      <button onClick={() => handleDelete(product)} className="text-red-400 hover:text-red-300">Delete</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
