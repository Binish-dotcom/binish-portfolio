import { useEffect } from 'react';

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Binish Fatima` : 'Binish Fatima | Full Stack MERN Developer';
  }, [title]);
};

export default usePageTitle;
