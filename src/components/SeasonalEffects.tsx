import { useEffect } from 'react';

declare global {
  interface Window {
    InitSeasonalConfig?: Record<string, unknown>;
    __initseasonal_instance__?: {
      destroy: () => void;
    };
  }
}

export function SeasonalEffects() {
  useEffect(() => {
    window.InitSeasonalConfig = {
      themes: ['christmas', 'newyear'], 
      amount: 36,
      decor: true,       
      interactive: true, 
      topOffset: 'header', 
    };

    const scriptId = 'init-seasonal-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://r2.inithtml.com/init-seasonal/init-seasonal.min.js';
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      window.__initseasonal_instance__?.destroy();
      document.getElementById(scriptId)?.remove();
    };
  }, []);

  return null;
}
