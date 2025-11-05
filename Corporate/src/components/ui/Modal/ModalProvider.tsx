import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import ModalComponent from './Modal';
import { checkImage } from '@/utils/ModalHelpers';
import { useRouter } from 'next/router';

interface ModalContextType {
  openModal: (url: string, theme?: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

// URL validation functions
const checkInternal = (url: string): boolean => {
  try {
    // Handle relative URLs by prepending origin
    const absoluteUrl = url.startsWith('/') ? `${window.location.origin}${url}` : url;

    const urlHostname = new URL(absoluteUrl).hostname;
    return urlHostname === location.hostname;
  } catch (error) {
    return false;
  }
};

const isAcceptedExternalSite = (url: string): boolean => {
  try {
    // Handle relative URLs by prepending origin
    const absoluteUrl = url.startsWith('/') ? `${window.location.origin}${url}` : url;

    // Hardcoded list of accepted external sites for security
    const acceptedSites = ['gpnprodsxavideo.azureedge.net', 'videos.globalpayments.com'];
    const hostname = new URL(absoluteUrl).hostname;
    return acceptedSites.includes(hostname);
  } catch (error) {
    return false;
  }
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const router = useRouter(); // Add this line to get access to router
  const [isOpen, setIsOpen] = useState(false);
  const [modalUrl, setModalUrl] = useState('');
  const [modalTheme, setModalTheme] = useState('');

  // Initialize overlay links on mount
  useEffect(() => {
    const handleOverlayClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a.overlay-source, .overlay-source a');

      if (link) {
        e.preventDefault();
        e.stopPropagation();

        const overlayTarget = link.getAttribute('data-overlay-target');
        const href = link.getAttribute('href');
        const targetUrl = overlayTarget || href;

        if (targetUrl) {
          // Extract theme from URL parameters if present
          const urlParams = new URLSearchParams(targetUrl.split('?')[1] || '');
          const theme = urlParams.get('theme') || '';

          openModal(targetUrl, theme);
        }
      }
    };

    document.addEventListener('click', handleOverlayClick);
    return () => {
      document.removeEventListener('click', handleOverlayClick);
    };
  }, []);

  const openModal = (url: string, theme = '') => {
    // Validate URL before opening modal
    if (!url) return;

    // Get current locale from router
    const currentLocale = router.locale;

    // Handle relative URLs and add locale
    let targetUrl = url;
    if (url.startsWith('/')) {
      // Add locale to the path if it's a relative URL and doesn't already have locale
      targetUrl = `/${currentLocale}${url.startsWith('/') ? url : `/${url}`}`;
      targetUrl = `${window.location.origin}${targetUrl}`;
    } else if (url.startsWith(window.location.origin)) {
      // If it's a full URL to our domain but missing locale, add it after origin
      const urlPath = url.substring(window.location.origin.length);
      if (!urlPath.startsWith(`/${currentLocale}/`)) {
        targetUrl = `${window.location.origin}/${currentLocale}${urlPath}`;
      }
    }

    // Check if URL is internal or from accepted external sites
    const isInternal = checkInternal(targetUrl);
    const isAcceptedExternal = isAcceptedExternalSite(targetUrl);
    const isImageContent = checkImage(targetUrl);

    if (!isInternal && !isAcceptedExternal && !isImageContent) return;

    setModalUrl(targetUrl);
    setModalTheme(theme);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalUrl('');
    setModalTheme('');
  };

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <ModalComponent isOpen={isOpen} url={modalUrl} modalTheme={modalTheme} onClose={closeModal} />
    </ModalContext.Provider>
  );
};
