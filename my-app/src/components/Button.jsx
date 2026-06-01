import React from 'react';

/**
 * Button Component - Centralized button styles
 * @param {string} variant - 'primary' | 'secondary' | 'ghost' | 'icon'
 * @param {string} size - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {string} children - Button text or content
 * @param {function} onClick - Click handler
 * @param {string} className - Additional custom classes
 * @param {boolean} disabled - Disabled state
 * @param {object} props - Other HTML button attributes
 */
const Button = ({
  variant = 'secondary',
  size = 'md',
  children,
  onClick,
  className = '',
  disabled = false,
  ...props
}) => {
  const baseClasses = 'cursor-pointer font-inherit hover:opacity-95 transition-opacity duration-150 border-none';

  // Size variants
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm rounded-lg',
    md: 'px-[18px] py-[10px] rounded-full',
    lg: 'px-6 py-3 text-lg rounded-xl',
  };

  // Variant styles
  const variantClasses = {
    primary: 'bg-[#5a3278]  text-white shadow-[0_12px_24px_rgba(67,56,202,0.18)]',
    secondary: 'border border-gray-300 bg-[#f8fafc] text-gray-900',
    ghost: 'bg-transparent text-gray-700 border border-gray-200',
    icon: 'w-9 h-9 bg-[#f8fafc] text-gray-900 rounded-full inline-flex items-center justify-center text-lg',
    danger: 'bg-red-600 text-white shadow-[0_12px_24px_rgba(220,38,38,0.18)]',
    success: 'bg-green-600 text-white shadow-[0_12px_24px_rgba(22,163,74,0.18)]',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed hover:opacity-50' : '';

  const finalClassName = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${className}`;

  return (
    <button
      className={finalClassName}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
