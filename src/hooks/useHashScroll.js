import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const NAV_OFFSET = 84;

const useHashScroll = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.replace('#', '');
    if (!id) return undefined;

    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [hash]);
};

export default useHashScroll;
