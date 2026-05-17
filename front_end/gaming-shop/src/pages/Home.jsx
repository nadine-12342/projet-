import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProducts } from '../services/productService';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const { addToCart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadFeatured = async () => {
      setIsLoading(true);
      setError('');

      try {
        const data = await fetchProducts();
        if (!active) return;
        setFeaturedProducts((data || []).slice(0, 3).map((product) => ({
          id: product.id || product._id,
          name: product.name || 'Untitled Product',
          price: product.price ?? 0,
          category: product.category || 'Accessories',
          image: product.image || '🎮',
        })));
      } catch (loadError) {
        console.error(loadError);
        setError('Unable to load featured products right now.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    { name: 'Gaming PCs', icon: '🖥️', count: 25 },
    { name: 'Consoles', icon: '🎮', count: 12 },
    { name: 'Accessories', icon: '🎧', count: 45 },
    { name: 'PC Components', icon: '⚙️', count: 38 },
  ];

  const stats = [
    { label: 'Happy Gamers', value: '10K+', icon: '👥' },
    { label: 'Products', value: '500+', icon: '📦' },
    { label: 'Countries', value: '50+', icon: '🌍' },
    { label: 'Support', value: '24/7', icon: '🛠️' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gaming-dark via-gray-900 to-gaming-darker">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-gaming font-bold text-white mb-6"
            >
              Level Up Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gaming-purple to-gaming-cyan animate-glow">
                Gaming Experience
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
            >
              Discover premium gaming gear, cutting-edge accessories, and the latest consoles.
              Gear up for victory with our curated collection of gaming essentials.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/products" className="btn-primary text-lg px-8 py-4">
                🛒 Shop Now
              </Link>
              <button className="btn-secondary text-lg px-8 py-4">
                🎮 Explore Categories
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-6xl opacity-20"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 text-6xl opacity-20"
        >
          🚀
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-gaming font-bold text-gaming-purple mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-gaming font-bold text-white mb-4">
              Shop by <span className="text-gaming-purple">Category</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Find exactly what you're looking for with our organized gaming categories
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="card group cursor-pointer"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:animate-float">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gaming-purple font-semibold">
                    {category.count} Products
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-gaming font-bold text-white mb-4">
              Featured <span className="text-gaming-purple">Products</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Check out our handpicked selection of premium gaming products
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <LoadingSpinner size="lg" color="white" />
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-300">{error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card group"
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg mb-4 flex items-center justify-center text-6xl group-hover:animate-float">
                    {product.image}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-gaming-purple/20 text-gaming-purple px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                      <span className="text-gaming-purple font-bold">
                        ${product.price}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white group-hover:text-gaming-purple transition-colors">
                      {product.name}
                    </h3>

                    <button
                      onClick={() => addToCart(product)}
                      className="w-full btn-primary text-sm"
                    >
                      Add to Cart 🛒
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/products" className="btn-secondary">
              View All Products →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gaming-purple to-gaming-cyan">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-gaming font-bold text-white mb-6">
              Ready to Level Up?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of gamers who trust Gaming Shop for their gaming needs.
              Get exclusive deals and early access to new releases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="bg-white text-gaming-purple font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors">
                Start Shopping
              </Link>
              <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-gaming-purple transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}