import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // もし「前回も /admin」「今回も /admin」ならスクロールしない（管理画面内のタブ移動）
    // それ以外（公開ページ間の移動や、公開ページから管理画面への移動）は一番上へ
    const isWithinAdmin = prevPathname.current.startsWith('/admin') && pathname.startsWith('/admin');
    
    if (!isWithinAdmin) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    prevPathname.current = pathname;
  }, [pathname]);

  return null;
};

export default ScrollToTop;
