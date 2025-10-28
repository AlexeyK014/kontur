import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    ymaps: any;
  }
}

export const MapsPage = () => {
  const mapRef = useRef(null);
  const apiKey = import.meta.env.YANDEX_MAPS_API_KEY;
  // const apiKey = '02b2a2dd-1112-4d37-b5a6-7af6cbbe4107';
  const center = [55.0289, 82.9265];

  useEffect(() => {
    const createMap = () => {
      window.ymaps.ready(() => {
        const map = new window.ymaps.Map(mapRef.current, {
          center: center,
          zoom: 15,
          behaviors: ['default', 'scrollZoom']
        });

        // Определяем мобильный размер
        const isMobile = window.innerWidth < 640;
        
        // Красная геометка
        const placemark = new window.ymaps.Placemark(center, {}, {
          preset: 'islands#redIcon',
        });

        // Подпись - адаптивные настройки
        const addressLabel = new window.ymaps.Placemark(
          center,
          {
            iconContent: `<div style="color: black; font-size: ${isMobile ? '9px' : '13px'}; font-weight: bold; text-align: center; line-height: ${isMobile ? '26px' : '30px'}; white-space: nowrap;">Депутатская улица, 46</div>`
          }, 
          {
            iconLayout: 'default#imageWithContent',
            iconImageHref: 'data:image/svg+xml;base64,' + btoa(`
              <svg width="${isMobile ? 130 : 180}" height="${isMobile ? 26 : 30}" xmlns="http://www.w3.org/2000/svg">
                <rect width="${isMobile ? 105 : 180}" height="${isMobile ? 26 : 30}" fill="#fff"/>
              </svg>
            `),
            iconImageSize: [isMobile ? 140 : 160, isMobile ? 20 : 30],
            iconImageOffset: [isMobile ? 20 : 30, isMobile ? -35 : -50],
            iconContentOffset: [7, isMobile ? -3 : 0],
          }
        );

        map.geoObjects.add(placemark);
        map.geoObjects.add(addressLabel);

        map.behaviors.disable('scrollZoom');
      });
    };

    if (window.ymaps) {
      createMap();
    } else {
      const script = document.createElement('script');
      script.src = `https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU`;
      script.async = true;
      script.onload = createMap;
      document.head.appendChild(script);
    }

    // Обработчик изменения размера окна
    const handleResize = () => {
      if (window.ymaps && mapRef.current) {
        // Можно пересоздать карту при изменении размера
        // или добавить другую логику обновления
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="w-[320px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px] mt-[24px] xl:mt-[60px] lg:mt-[50px] md:mt-[40px] sm:mt-[30px]">
      <div className="
        w-[300px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px]
        h-[415px] xl:h-[400px] lg:h-[380px] md:h-[350px] sm:h-[320px]
        rounded-[30px] overflow-hidden shadow-md
        "
      >
        <div ref={mapRef} className="w-full h-full" />
      </div>
    </section>
  );
};
