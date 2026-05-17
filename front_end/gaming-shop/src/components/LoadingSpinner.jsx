import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'md', color = 'gaming-purple' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const colorClasses = {
    'gaming-purple': 'border-gaming-purple',
    'white': 'border-white',
    'gray': 'border-gray-400'
  };

  return (
    <div className="flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`${sizeClasses[size]} border-2 border-transparent ${colorClasses[color]} border-t-current rounded-full`}
      />
    </div>
  );
};

export default LoadingSpinner;