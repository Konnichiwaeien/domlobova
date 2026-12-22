'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import Image from 'next/image';

declare global {
  interface Window {
    ym?: (id: number, action: 'hit', url: string) => void;
  }
}

export function Metrika() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    window.ym?.(107278981, 'hit', window.location.href);
  }, [pathname, searchParams]);

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`
          (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
          m[i].l=1*new Date();
          for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
          k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
          (window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=107278981", "ym");

          ym(107278981, "init", {
            ssr:true, 
            webvisor:true, 
            clickmap:true, 
            ecommerce:"dataLayer", 
            referrer: document.referrer, 
            url: location.href, 
            accurateTrackBounce:true, 
            trackLinks:true,
            defer: true
          });
        `}
      </Script>
      <noscript>
        <div>
          <Image width={1} height={1} unoptimized loading="eager"
            src="https://mc.yandex.ru/watch/107278981"
            style={{ position: 'absolute', left: '-9999px' }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
