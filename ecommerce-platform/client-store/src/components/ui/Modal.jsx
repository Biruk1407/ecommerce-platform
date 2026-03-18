import React, { useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FocusTrap } from 'focus-trap-react';
import Button from './Button';
import IconButton from './IconButton';
import { useKeyPress } from '../../hooks/useKeyPress';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  position = 'center',
  animation = 'fade',
  closeOnClickOutside = true,
  closeOnEsc = true,
  showCloseButton = true,
  showHeader = true,
  showFooter = false,
  footerContent,
  footerActions,
  className = '',
  overlayClassName = '',
  contentClassName = '',
  onAfterOpen,
  onAfterClose,
  preventScroll = true,
  initialFocusRef,
  returnFocusRef,
  zIndex = 50,
}) => {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Lock body scroll when modal is open
  useLockBodyScroll(isOpen && preventScroll);

  // Close on escape key
  useKeyPress('Escape', () => {
    if (isOpen && closeOnEsc) {
      onClose();
    }
  });

  // Handle click outside
  const handleOverlayClick = useCallback((e) => {
    if (closeOnClickOutside && e.target === overlayRef.current) {
      onClose();
    }
  }, [closeOnClickOutside, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    }
  }, [isOpen, initialFocusRef]);

  // Animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const modalVariants = {
    fade: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 }
    },
    slideUp: {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 50 }
    },
    slideDown: {
      hidden: { opacity: 0, y: -50 },
      visible: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -50 }
    },
    slideLeft: {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 50 }
    },
    slideRight: {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -50 }
    },
    zoom: {
      hidden: { opacity: 0, scale: 0.3 },
      visible: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.3 }
    },
    rotate: {
      hidden: { opacity: 0, rotate: -90, scale: 0.5 },
      visible: { opacity: 1, rotate: 0, scale: 1 },
      exit: { opacity: 0, rotate: 90, scale: 0.5 }
    },
    flip: {
      hidden: { opacity: 0, rotateX: -90 },
      visible: { opacity: 1, rotateX: 0 },
      exit: { opacity: 0, rotateX: 90 }
    }
  };

  // Size classes
  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    full: 'max-w-[90vw] w-full',
    screen: 'max-w-[95vw] w-full h-[95vh]'
  };

  // Position classes
  const positionClasses = {
    center: 'items-center justify-center',
    top: 'items-start justify-center pt-10',
    bottom: 'items-end justify-center pb-10',
    left: 'items-center justify-start',
    right: 'items-center justify-end'
  };

  // Modal content
  const modalContent = (
    <FocusTrap
      active={isOpen}
      focusTrapOptions={{
        initialFocus: initialFocusRef || closeButtonRef.current,
        returnFocus: returnFocusRef,
        escapeDeactivates: closeOnEsc,
        clickOutsideDeactivates: closeOnClickOutside,
        fallbackFocus: modalRef.current || 'body',
        allowOutsideClick: true
      }}
    >
      <motion.div
        ref={overlayRef}
        className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex ${positionClasses[position]} p-4 z-${zIndex} ${overlayClassName}`}
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ duration: 0.2 }}
        onClick={handleOverlayClick}
      >
        <motion.div
          ref={modalRef}
          className={`
            relative bg-white dark:bg-gray-800 rounded-lg shadow-xl
            ${sizeClasses[size]} w-full max-h-[90vh] overflow-hidden
            flex flex-col ${className} ${contentClassName}
          `}
          variants={modalVariants[animation]}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 300,
            duration: 0.3
          }}
        >
          {/* Header */}
          {showHeader && (
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              {showCloseButton && (
                <IconButton
                  ref={closeButtonRef}
                  icon="times"
                  label="Close modal"
                  onClick={onClose}
                  variant="ghost"
                  size="sm"
                />
              )}
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>

          {/* Footer */}
          {showFooter && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              {footerContent || (
                <div className="flex items-center justify-end space-x-3">
                  {footerActions ? (
                    footerActions
                  ) : (
                    <>
                      <Button variant="outline" onClick={onClose}>
                        Cancel
                      </Button>
                      <Button variant="primary">
                        Confirm
                      </Button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Close button when no header */}
          {!showHeader && showCloseButton && (
            <IconButton
              ref={closeButtonRef}
              icon="times"
              label="Close modal"
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10"
            />
          )}
        </motion.div>
      </motion.div>
    </FocusTrap>
  );

  // Portal
  return createPortal(
    <AnimatePresence
      onExitComplete={onAfterClose}
    >
      {isOpen && modalContent}
    </AnimatePresence>,
    document.body
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', 'full', 'screen']),
  position: PropTypes.oneOf(['center', 'top', 'bottom', 'left', 'right']),
  animation: PropTypes.oneOf(['fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoom', 'rotate', 'flip']),
  closeOnClickOutside: PropTypes.bool,
  closeOnEsc: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  showHeader: PropTypes.bool,
  showFooter: PropTypes.bool,
  footerContent: PropTypes.node,
  footerActions: PropTypes.node,
  className: PropTypes.string,
  overlayClassName: PropTypes.string,
  contentClassName: PropTypes.string,
  onAfterOpen: PropTypes.func,
  onAfterClose: PropTypes.func,
  preventScroll: PropTypes.bool,
  initialFocusRef: PropTypes.object,
  returnFocusRef: PropTypes.object,
  zIndex: PropTypes.number,
};

export default Modal;

// ============================================================================
// CONFIRM MODAL
// ============================================================================

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmVariant = 'primary',
  size = 'sm',
  icon = 'question-circle',
  ...props
}) => {
  const iconColors = {
    primary: 'text-blue-500',
    danger: 'text-red-500',
    success: 'text-green-500',
    warning: 'text-yellow-500'
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      showFooter
      footerContent={
        <div className="flex items-center justify-end space-x-3">
          <Button variant="outline" onClick={onClose}>
            {cancelText}
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      }
      {...props}
    >
      <div className="text-center">
        <div className={`mb-4 ${iconColors[confirmVariant] || 'text-blue-500'}`}>
          <i className={`fas fa-${icon} text-5xl`} />
        </div>
        <p className="text-gray-600 dark:text-gray-300">{message}</p>
      </div>
    </Modal>
  );
};

ConfirmModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.node,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  confirmVariant: PropTypes.oneOf(['primary', 'danger', 'success', 'warning']),
  size: PropTypes.string,
  icon: PropTypes.string,
};

// ============================================================================
// ALERT MODAL
// ============================================================================

export const AlertModal = ({
  isOpen,
  onClose,
  title = 'Alert',
  message,
  type = 'info',
  buttonText = 'OK',
  ...props
}) => {
  const icons = {
    info: { icon: 'info-circle', color: 'text-blue-500' },
    success: { icon: 'check-circle', color: 'text-green-500' },
    warning: { icon: 'exclamation-triangle', color: 'text-yellow-500' },
    error: { icon: 'times-circle', color: 'text-red-500' }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      showFooter
      footerContent={
        <div className="flex justify-center">
          <Button variant="primary" onClick={onClose}>
            {buttonText}
          </Button>
        </div>
      }
      {...props}
    >
      <div className="text-center">
        <div className={`mb-4 ${icons[type].color}`}>
          <i className={`fas fa-${icons[type].icon} text-5xl`} />
        </div>
        <p className="text-gray-600 dark:text-gray-300">{message}</p>
      </div>
    </Modal>
  );
};

AlertModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.node.isRequired,
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error']),
  buttonText: PropTypes.string,
};

// ============================================================================
// FORM MODAL
// ============================================================================

export const FormModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitText = 'Submit',
  cancelText = 'Cancel',
  submitVariant = 'primary',
  size = 'md',
  loading = false,
  ...props
}) => {
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formRef.current.checkValidity()) {
      onSubmit(formRef.current);
    } else {
      formRef.current.reportValidity();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      showFooter
      footerContent={
        <div className="flex items-center justify-end space-x-3">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {cancelText}
          </Button>
          <Button
            variant={submitVariant}
            onClick={handleSubmit}
            loading={loading}
            type="submit"
          >
            {submitText}
          </Button>
        </div>
      }
      {...props}
    >
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        {children}
      </form>
    </Modal>
  );
};

FormModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  submitText: PropTypes.string,
  cancelText: PropTypes.string,
  submitVariant: PropTypes.string,
  size: PropTypes.string,
  loading: PropTypes.bool,
};

// ============================================================================
// DRAWER COMPONENT (Side Modal)
// ============================================================================

export const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  size = 'md',
  closeOnClickOutside = true,
  closeOnEsc = true,
  showCloseButton = true,
  className = '',
  ...props
}) => {
  const positionClasses = {
    left: 'left-0 top-0 bottom-0',
    right: 'right-0 top-0 bottom-0',
    top: 'top-0 left-0 right-0',
    bottom: 'bottom-0 left-0 right-0'
  };

  const sizeClasses = {
    left: {
      sm: 'w-64',
      md: 'w-80',
      lg: 'w-96',
      xl: 'w-[32rem]',
      full: 'w-full'
    },
    right: {
      sm: 'w-64',
      md: 'w-80',
      lg: 'w-96',
      xl: 'w-[32rem]',
      full: 'w-full'
    },
    top: {
      sm: 'h-32',
      md: 'h-48',
      lg: 'h-64',
      xl: 'h-96',
      full: 'h-full'
    },
    bottom: {
      sm: 'h-32',
      md: 'h-48',
      lg: 'h-64',
      xl: 'h-96',
      full: 'h-full'
    }
  };

  const slideVariants = {
    left: {
      hidden: { x: '-100%' },
      visible: { x: 0 },
      exit: { x: '-100%' }
    },
    right: {
      hidden: { x: '100%' },
      visible: { x: 0 },
      exit: { x: '100%' }
    },
    top: {
      hidden: { y: '-100%' },
      visible: { y: 0 },
      exit: { y: '-100%' }
    },
    bottom: {
      hidden: { y: '100%' },
      visible: { y: 0 },
      exit: { y: '100%' }
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOnClickOutside ? onClose : undefined}
          />
          <motion.div
            className={`fixed ${positionClasses[position]} bg-white dark:bg-gray-800 shadow-xl z-50 flex flex-col ${sizeClasses[position][size]} ${className}`}
            variants={slideVariants[position]}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {title && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {title}
                </h3>
                {showCloseButton && (
                  <IconButton
                    icon="times"
                    label="Close drawer"
                    onClick={onClose}
                    variant="ghost"
                    size="sm"
                  />
                )}
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

Drawer.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  position: PropTypes.oneOf(['left', 'right', 'top', 'bottom']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'full']),
  closeOnClickOutside: PropTypes.bool,
  closeOnEsc: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  className: PropTypes.string,
};