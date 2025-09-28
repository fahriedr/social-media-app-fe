import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

type CarouselProps = {
    items: React.ReactNode[];
};

const Carousel = ({ items }: CarouselProps) => {
    return (
        <div className="w-full overflow-hidden bg-black relative">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                modules={[Navigation, Pagination]}
                pagination={{ 
                    clickable: true,
                    dynamicBullets: false,
                }}
                navigation
                className="relative pb-10"
                style={{
                    '--swiper-pagination-bottom': '0px',
                } as React.CSSProperties}
            >
                {items.map((item, idx) => (
                    <SwiperSlide key={idx}>
                        <div className="flex items-center justify-center bg-black w-full">
                            {item}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Carousel;
