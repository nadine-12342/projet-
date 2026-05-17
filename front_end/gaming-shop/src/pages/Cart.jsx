import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, decreaseQty, increaseQty, totalPrice } = useCart();

  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  const CartItem = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-center gap-6 bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
    >
      {/* Product Image */}
      <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
        🎮
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-white truncate">{item.name}</h3>
        <p className="text-gaming-purple font-bold">${item.price}</p>
        <p className="text-sm text-gray-400">{item.category}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => decreaseQty(item.id)}
          className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition-colors"
        >
          −
        </button>
        <span className="w-8 text-center font-semibold text-white">{item.qty}</span>
        <button
          onClick={() => increaseQty(item.id)}
          className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition-colors"
        >
          +
        </button>
      </div>

      {/* Subtotal */}
      <div className="text-right min-w-[80px]">
        <p className="text-lg font-bold text-white">${(item.price * item.qty).toFixed(2)}</p>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="w-8 h-8 bg-red-600/20 hover:bg-red-600/40 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 transition-colors"
      >
        ×
      </button>
    </motion.div>
  );

  const EmptyCart = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center py-20"
    >
      <div className="text-8xl mb-6">🛒</div>
      <h2 className="text-3xl font-gaming font-bold text-white mb-4">
        Your cart is empty
      </h2>
      <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
        Looks like you haven't added any gaming gear to your cart yet.
        Let's change that and level up your setup!
      </p>
      <Link to="/products" className="btn-primary text-lg px-8 py-4">
        Start Shopping 🎮
      </Link>
    </motion.div>
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-gaming font-bold text-white mb-4">
            Your <span className="text-gaming-purple">Cart</span>
          </h1>
          <p className="text-gray-400 text-lg">
            {cart.length > 0
              ? `${cart.length} item${cart.length > 1 ? 's' : ''} in your cart`
              : 'Ready to add some gaming gear?'
            }
          </p>
        </motion.div>

        {cart.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-white">Cart Items</h2>
                <button
                  onClick={clearCart}
                  className="text-red-400 hover:text-red-300 text-sm transition-colors"
                >
                  Clear Cart
                </button>
              </div>

              {cart.map((item, index) => (
                <CartItem key={item.id} item={item} index={index} />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="card sticky top-24"
              >
                <h3 className="text-xl font-semibold text-white mb-6">Order Summary</h3>

                <div className="space-y-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal ({cart.length} items)</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-400' : ''}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-300">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>

                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between text-xl font-bold text-white">
                      <span>Total</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {totalPrice < 100 && (
                  <div className="mt-4 p-3 bg-gaming-purple/10 border border-gaming-purple/20 rounded-lg">
                    <p className="text-sm text-gaming-purple">
                      Add ${(100 - totalPrice).toFixed(2)} more for FREE shipping! 🚚
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  <button className="w-full btn-primary text-lg py-4">
                    Proceed to Checkout 💳
                  </button>

                  <Link to="/products" className="block w-full">
                    <button className="w-full btn-secondary text-lg py-4">
                      Continue Shopping
                    </button>
                  </Link>
                </div>

                {/* Promo Code */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 input-field text-sm"
                    />
                    <button className="btn-secondary text-sm px-4">
                      Apply
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}