import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  href = null,
  to = null,
  onClick,
  className = '',
  ariaLabel,
  dataTestId,
  ...props
}, ref) => {
  // Base classes
  const baseClasses = 'btn inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Variant classes
  const variantClasses = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    warning: 'bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-500',
    info: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500',
    light: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
    dark: 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-500',
    link: 'text-primary-600 hover:text-primary-700 underline underline-offset-2 focus:ring-primary-500',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
  };

  // Size classes
  const sizeClasses = {
    xs: 'px-2.5 py-1.5 text-xs rounded',
    sm: 'px-3 py-2 text-sm rounded-md',
    md: 'px-4 py-2.5 text-sm rounded-md',
    lg: 'px-6 py-3 text-base rounded-lg',
    xl: 'px-8 py-4 text-lg rounded-lg',
  };

  // Width class
  const widthClass = fullWidth ? 'w-full' : '';

  // Loading spinner
  const LoadingSpinner = () => (
    <svg
      className={`animate-spin ${size === 'xs' ? 'h-3 w-3' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  // Icon element
  const IconElement = icon && (
    <span className={`inline-flex ${iconPosition === 'left' ? 'mr-2' : 'ml-2'}`}>
      {typeof icon === 'string' ? (
        <i className={`fas fa-${icon}`} />
      ) : (
        icon
      )}
    </span>
  );

  // Content with loading state
  const content = loading ? (
    <>
      <LoadingSpinner />
      <span className="ml-2">Loading...</span>
    </>
  ) : (
    <>
      {iconPosition === 'left' && IconElement}
      {children}
      {iconPosition === 'right' && IconElement}
    </>
  );

  // Animation variants
  const animationVariants = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 },
    disabled: { opacity: 0.5 }
  };

  // Common props
  const commonProps = {
    ref,
    className: `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`,
    disabled: disabled || loading,
    'aria-label': ariaLabel,
    'data-testid': dataTestId,
    ...props
  };

  // Render as link
  if (to) {
    return (
      <motion.div
        whileHover={!disabled && !loading ? 'hover' : undefined}
        whileTap={!disabled && !loading ? 'tap' : undefined}
        variants={animationVariants}
        style={{ display: 'inline-block' }}
      >
        <Link to={to} {...commonProps}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={!disabled && !loading ? 'hover' : undefined}
        whileTap={!disabled && !loading ? 'tap' : undefined}
        variants={animationVariants}
        {...commonProps}
      >
        {content}
      </motion.a>
    );
  }

  // Render as button
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={!disabled && !loading ? 'hover' : undefined}
      whileTap={!disabled && !loading ? 'tap' : undefined}
      variants={animationVariants}
      {...commonProps}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = 'Button';

Button.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf([
    'primary', 'secondary', 'outline', 'danger', 'success',
    'warning', 'info', 'light', 'dark', 'link', 'ghost'
  ]),
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  fullWidth: PropTypes.bool,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  iconPosition: PropTypes.oneOf(['left', 'right']),
  href: PropTypes.string,
  to: PropTypes.string,
  onClick: PropTypes.func,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
  dataTestId: PropTypes.string,
};

export default Button;

// ============================================================================
// BUTTON GROUP COMPONENT
// ============================================================================

export const ButtonGroup = ({
  children,
  variant = 'primary',
  size = 'md',
  orientation = 'horizontal',
  className = '',
  ...props
}) => {
  const orientationClasses = {
    horizontal: 'flex flex-row -space-x-px',
    vertical: 'flex flex-col -space-y-px',
  };

  return (
    <div
      className={`${orientationClasses[orientation]} ${className}`}
      role="group"
      {...props}
    >
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        
        return React.cloneElement(child, {
          variant,
          size,
          className: `
            ${index === 0 && orientation === 'horizontal' ? 'rounded-r-none' : ''}
            ${index === React.Children.count(children) - 1 && orientation === 'horizontal' ? 'rounded-l-none' : ''}
            ${index === 0 && orientation === 'vertical' ? 'rounded-b-none' : ''}
            ${index === React.Children.count(children) - 1 && orientation === 'vertical' ? 'rounded-t-none' : ''}
            ${index !== 0 && index !== React.Children.count(children) - 1 ? 'rounded-none' : ''}
            ${child.props.className || ''}
          `,
        });
      })}
    </div>
  );
};

ButtonGroup.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.string,
  size: PropTypes.string,
  orientation: PropTypes.oneOf(['horizontal', 'vertical']),
  className: PropTypes.string,
};

// ============================================================================
// ICON BUTTON COMPONENT
// ============================================================================

export const IconButton = forwardRef(({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  rounded = true,
  ...props
}, ref) => {
  const sizeClasses = {
    xs: 'p-1',
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2.5',
    xl: 'p-3',
  };

  const iconSizes = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
    xl: 'h-7 w-7',
  };

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={`
        ${sizeClasses[size]}
        ${rounded ? 'rounded-full' : 'rounded-md'}
        !p-0
      `}
      ariaLabel={label}
      {...props}
    >
      {typeof icon === 'string' ? (
        <i className={`fas fa-${icon} ${iconSizes[size]}`} />
      ) : (
        React.cloneElement(icon, { className: iconSizes[size] })
      )}
    </Button>
  );
});

IconButton.displayName = 'IconButton';

IconButton.propTypes = {
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  label: PropTypes.string.isRequired,
  variant: PropTypes.string,
  size: PropTypes.string,
  rounded: PropTypes.bool,
};

// ============================================================================
// FLOATING ACTION BUTTON COMPONENT
// ============================================================================

export const FAB = forwardRef(({
  icon,
  label,
  position = 'bottom-right',
  onClick,
  ...props
}, ref) => {
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  return (
    <motion.button
      ref={ref}
      className={`
        fixed ${positionClasses[position]} z-50
        w-14 h-14 rounded-full bg-primary-600 text-white
        shadow-lg hover:shadow-xl hover:bg-primary-700
        flex items-center justify-center
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        transition-all duration-200
      `}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      {...props}
    >
      {typeof icon === 'string' ? (
        <i className={`fas fa-${icon} text-xl`} />
      ) : (
        icon
      )}
    </motion.button>
  );
});

FAB.displayName = 'FAB';

FAB.propTypes = {
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  label: PropTypes.string.isRequired,
  position: PropTypes.oneOf(['top-left', 'top-right', 'bottom-left', 'bottom-right']),
  onClick: PropTypes.func,
};

// ============================================================================
// SOCIAL BUTTON COMPONENTS
// ============================================================================

export const SocialButton = forwardRef(({
  provider,
  onClick,
  className = '',
  ...props
}, ref) => {
  const providers = {
    google: {
      icon: 'fab fa-google',
      bgColor: 'bg-white hover:bg-gray-50',
      textColor: 'text-gray-900',
      borderColor: 'border-gray-300',
      label: 'Continue with Google'
    },
    facebook: {
      icon: 'fab fa-facebook-f',
      bgColor: 'bg-[#1877f2] hover:bg-[#166fe5]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with Facebook'
    },
    twitter: {
      icon: 'fab fa-twitter',
      bgColor: 'bg-[#1da1f2] hover:bg-[#1a91da]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with Twitter'
    },
    apple: {
      icon: 'fab fa-apple',
      bgColor: 'bg-black hover:bg-gray-900',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with Apple'
    },
    github: {
      icon: 'fab fa-github',
      bgColor: 'bg-[#333] hover:bg-[#24292e]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with GitHub'
    },
    linkedin: {
      icon: 'fab fa-linkedin-in',
      bgColor: 'bg-[#0077b5] hover:bg-[#006699]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with LinkedIn'
    },
    microsoft: {
      icon: 'fab fa-microsoft',
      bgColor: 'bg-[#2f2f2f] hover:bg-[#1f1f1f]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with Microsoft'
    },
    amazon: {
      icon: 'fab fa-amazon',
      bgColor: 'bg-[#ff9900] hover:bg-[#e68a00]',
      textColor: 'text-white',
      borderColor: 'border-transparent',
      label: 'Continue with Amazon'
    }
  };

  const providerConfig = providers[provider];

  if (!providerConfig) return null;

  return (
    <Button
      ref={ref}
      variant="outline"
      className={`
        ${providerConfig.bgColor} ${providerConfig.textColor}
        border ${providerConfig.borderColor} ${className}
      `}
      onClick={onClick}
      icon={providerConfig.icon}
      iconPosition="left"
      fullWidth
      {...props}
    >
      {providerConfig.label}
    </Button>
  );
});

SocialButton.displayName = 'SocialButton';

SocialButton.propTypes = {
  provider: PropTypes.oneOf([
    'google', 'facebook', 'twitter', 'apple', 'github', 'linkedin', 'microsoft', 'amazon'
  ]).isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

// ============================================================================
// DOWNLOAD BUTTON COMPONENT
// ============================================================================

export const DownloadButton = forwardRef(({
  fileUrl,
  fileName,
  onDownloadStart,
  onDownloadComplete,
  onDownloadError,
  children = 'Download',
  ...props
}, ref) => {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      onDownloadStart?.();

      const response = await fetch(fileUrl);
      const contentLength = response.headers.get('content-length');
      const total = parseInt(contentLength, 10);
      let loaded = 0;

      const reader = response.body.getReader();
      const chunks = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunks.push(value);
        loaded += value.length;
        const currentProgress = (loaded / total) * 100;
        setProgress(currentProgress);
      }

      const blob = new Blob(chunks);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setProgress(100);
      onDownloadComplete?.();
    } catch (error) {
      console.error('Download failed:', error);
      onDownloadError?.(error);
      toast.error('Download failed. Please try again.');
    } finally {
      setTimeout(() => {
        setDownloading(false);
        setProgress(0);
      }, 1000);
    }
  };

  return (
    <div className="relative inline-block">
      <Button
        ref={ref}
        onClick={handleDownload}
        disabled={downloading}
        icon={downloading ? 'spinner' : 'download'}
        {...props}
      >
        {downloading ? `Downloading ${Math.round(progress)}%` : children}
      </Button>
      {downloading && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b overflow-hidden">
          <motion.div
            className="h-full bg-primary-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
    </div>
  );
});

DownloadButton.displayName = 'DownloadButton';

DownloadButton.propTypes = {
  fileUrl: PropTypes.string.isRequired,
  fileName: PropTypes.string.isRequired,
  onDownloadStart: PropTypes.func,
  onDownloadComplete: PropTypes.func,
  onDownloadError: PropTypes.func,
  children: PropTypes.node,
};

// ============================================================================
// COPY BUTTON COMPONENT
// ============================================================================

export const CopyButton = forwardRef(({
  text,
  onCopy,
  children = 'Copy',
  successDuration = 2000,
  ...props
}, ref) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopy?.();
      toast.success('Copied to clipboard!');

      setTimeout(() => {
        setCopied(false);
      }, successDuration);
    } catch (error) {
      console.error('Copy failed:', error);
      toast.error('Failed to copy to clipboard');
    }
  };

  return (
    <Button
      ref={ref}
      onClick={handleCopy}
      icon={copied ? 'check' : 'copy'}
      variant={copied ? 'success' : props.variant}
      {...props}
    >
      {copied ? 'Copied!' : children}
    </Button>
  );
});

CopyButton.displayName = 'CopyButton';

CopyButton.propTypes = {
  text: PropTypes.string.isRequired,
  onCopy: PropTypes.func,
  children: PropTypes.node,
  successDuration: PropTypes.number,
};