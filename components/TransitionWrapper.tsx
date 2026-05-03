'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function TransitionWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  // Initial site load preloader
  useEffect(() => {
    // Wait until document fully parsed, then fade out preloader smoothly
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <div className={`global-preloader ${loading ? '' : 'hidden'}`}>
        <div className="preloader-logo">
           <div className="preloader-mark">J</div>
           <span className="preloader-text">job<span>andu</span></span>
        </div>
        <div className="preloader-progress"></div>
      </div>
      
      {/* Route change wrapper */}
      <div key={pathname} className="page-transition-wrapper">
        {children}
      </div>
    </>
  );
}
