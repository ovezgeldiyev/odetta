// swiper.d.ts
declare module 'swiper' {
    import type { SwiperOptions, Swiper as SwiperType } from 'swiper/types';

    export default class Swiper {
        constructor(selector: string | HTMLElement, options?: SwiperOptions);
        // Add commonly used methods (optional, for better IntelliSense)
        slideTo(index: number, speed?: number, runCallbacks?: boolean): void;
        destroy(deleteInstance?: boolean, cleanStyles?: boolean): void;
        // Add more methods as needed
    }

    // Export types for options and modules
    export type { SwiperOptions, Swiper as SwiperType } from 'swiper/types';
}