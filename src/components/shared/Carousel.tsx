import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

type CarouselProps = {
    items: React.ReactNode[];
};

const Carousel = ({ items }: CarouselProps) => {
    return (
        <div className="w-full max-w-[468px] mx-auto overflow-hidden shadow-md bg-black relative">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                modules={[Navigation, Pagination]}
                pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
                navigation
                className="relative"
            >
                {items.map((item, idx) => (
                    <SwiperSlide key={idx}>
                        <div className="flex items-center justify-center bg-black">
                            {item}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="custom-swiper-pagination flex justify-center mt-2"></div>
        </div>
    );
};

export default Carousel;
