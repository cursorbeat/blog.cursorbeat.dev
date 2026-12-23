import { useEffect, useState } from 'react';

const useScrollListener = (pixels = 30) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(
        document.body.scrollTop > pixels ||
          document.documentElement.scrollTop > pixels
      );
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pixels]);

  return isScrolled;
};

export default useScrollListener;
