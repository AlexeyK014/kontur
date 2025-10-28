import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import heroimg from "../../../public/img/Layer 2.png";
import { Hero2 } from "./hero2";
import { Hero3 } from "./hero3";
import { CallBackModal } from "../form/CallBackModal ";

export const Hero = () => {
    const swiperRef = useRef<any>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleOpenModal = () => {
        openModal();
    };

    return (
        <>
            <section
                className="
                w-[294px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px]
                xl:h-[481px] relative
                bg-linear-to-b from-[#FFFFFF] to-[#EAF2F5]
                xl:bg-linear-to-r xl:from-[#FFFFFF] xl:to-[#EAF2F5]
                lg:bg-linear-to-r lg:from-[#FFFFFF] lg:to-[#EAF2F5]
                md:bg-linear-to-r md:from-[#FFFFFF] md:to-[#EAF2F5]
                sm:bg-linear-to-b sm:from-[#FFFFFF] sm:to-[#EAF2F5]
                flex justify-center overflow-hidden mt-[23px] rounded-[48px]
            "
            >
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    onSwiper={(swiper) => (swiperRef.current = swiper)} // заменили onBeforeInit
                    className="w-full h-full"
                >
                    {/* ← стрелка */}
                    <div
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="hidden sm:flex w-[37px] h-[37px] absolute rounded-full bg-[#F15525] ml-6 top-[42%] flex justify-center items-center cursor-pointer z-20"
                    >
                        <ArrowLeft className="text-[#FFFFFF]" />
                    </div>

                    {/* → стрелка */}
                    <div
                        onClick={() => swiperRef.current?.slideNext()}
                        className="hidden sm:flex w-[37px] h-[37px] absolute right-5.5 rounded-full bg-[#FFFFFF] ml-6 top-[42%] flex justify-center items-center cursor-pointer z-20"
                    >
                        <ArrowRight className="text-[#22253B]" />
                    </div>

                    {/* Слайд 1 */}
                    <SwiperSlide>
                        <div className="container flex flex-col md:flex-row w-full justify-between gap-10 sm:px-6 md:px-0 relative">


                            {/* Левая часть */}
                            <div className="flex flex-col w-full max-w-[500px] z-10 mt-8 xl:mt-10 xl:ml-[98px] lg:mt-5 lg:ml-20 md:mt-[30px] md:ml-[70px] sm:mt-5 items-center sm:items-center md:items-start">

                                <h1
                                    className="
                                    text-[#22253B] text-[24px] xl:text-[46px] lg:text-[30px] md:text-[20px] sm:text-[25px]
                                    font-medium
                                    w-[288px] lg:w-[638px]
                                    leading-6 xl:leading-[46px] lg:leading-10 md:leading-[25px]
                                    text-center xl:text-left lg:text-left md:text-left sm:text-center
                                "
                                >
                                    Школа <span className="hidden sm:inline text-[#F15525]">{'{'}</span>
                                    <span className="font-bold">программирования</span>
                                    <span className="hidden sm:inline text-[#F15525]">{'}'}</span>
                                    <br />
                                    для тех, кому нужны реальные навыки, <br />
                                    а не просто сертификат
                                </h1>

                                <div
                                    className="
                                    w-[280px]
                                    xl:w-[365px] lg:w-[365px] md:w-[250px] sm:w-[450px]
                                    h-0.5 xl:h-px lg:h-px md:h-px sm:h-px
                                    bg-[#DEDEDE]
                                    mt-4 xl:mt-6 mb-4 xl:mb-6 lg:mt-[15px] lg:mb-[15px] sm:mt-[15px] sm:mb-[15px] md:mt-2.5 md:mb-2.5
                                "
                                ></div>

                                <div className="hidden xl:block lg:block md:block sm:flex sm:justify-center">
                                    <p
                                        className="
                                        text-[12px] text-[#555] xl:text-[14px] lg:text-[12px] md:text-[10px]
                                        xl:mb-6 lg:mb-3 md:mb-2.5 sm:mb-[15px]
                                        w-[365px]
                                        text-center xl:text-left lg:text-left md:text-left sm:text-center
                                    "
                                    >
                                        Закажите звонок, и наш специалист свяжется с вами в ближайшее время
                                    </p>
                                </div>

                                <div className="block sm:hidden mb-6 w-[270px]">
                                    <p className="text-[12px] text-center ">
                                        Пройдите тестирование, чтобы получить доступ к бесплатным вводным урокам
                                    </p>
                                </div>

                                <div className="block xl:block lg:block md:block sm:flex sm:justify-center items-center">
                                    <button
                                        onClick={handleOpenModal}
                                        className="
                                        flex flex-row items-center justify-center 
                                        bg-[#F15525] hover:bg-[#38BFF2] text-white font-light
                                        text-[20px] xl:text-[20px] lg:text-[16px] md:text-[12px] sm:text-[20px]
                                        xl:px-8 xl:py-3 lg:px-6 lg:py-1 md:px-3 md:py-1
                                        rounded-full
                                        w-[265px] xl:w-[265px] lg:w-[215px] md:w-[155px] sm:w-[265px]
                                        h-[70px] lg:h-[55px] md:h-10 sm:h-[70px]
                                        shadow-md transition md:mb-6
                                    "
                                    >
                                        Заказать звонок <ArrowUpRight size={23} className="ml-3 mt-0.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Правая часть */}
                            <div
                                className="
                                relative xl:bottom-[-5px] md:bottom-[5px] sm:bottom-[5px] xl:left-[-90px] md:left-[-90px]
                                flex justify-center items-center
                                pb-[45px] xl:pb-0 lg:pb-0 md:pb-[30px] sm:pb-[30px]
                            "
                            >
                                <div className="absolute rounded-full xl:w-[321px] w-[224px] lg:w-[270px] md:w-[200px] sm:w-[220px] h-[224px] xl:h-[321px] lg:h-[270px] md:h-[200px] sm:h-[220px] border-2 border-[#FFFFFF] shadow-[0_0_20px_rgba(0,0,0,0.02)] bg-linear-to-r from-transparent to-white/70"></div>
                                <div className="absolute rounded-full w-[354px] xl:w-[506px] lg:w-[470px] md:w-[350px] sm:w-[460px] h-[354px] xl:h-[506px] lg:h-[470px] md:h-[350px] sm:h-[460px] border-2 border-[#FFFFFF] shadow-[0_0_15px_rgba(0,0,0,0.03)]"></div>
                                <div className="absolute rounded-full xl:w-[729px] lg:w-[695px] md:w-[480px] sm:w-[650px] xl:h-[729px] lg:h-[695px] md:h-[480px] sm:h-[650px] border-2 border-[#FFFFFF] shadow-[0_0_12px_rgba(0,0,0,0.02)]"></div>
                                <div className="absolute rounded-full xl:w-[995px] xl:h-[995px] md:w-[600px] md:h-[600px] border-2 border-[#FFFFFF]"></div>

                                <img
                                    src={heroimg}
                                    className="w-[210px] xl:w-[306px] lg:w-[180px] md:w-[165px] h-[219px] xl:h-[320px] lg:h-[250px] md:h-[170px] sm:h-[200px] relative z-10 top-[-5px] xl:top-[-13px] lg:top-[5px] md:top-[10px] left-[5px]"
                                />
                            </div>


                        </div>
                    </SwiperSlide>

                    {/* Слайд 2 */}
                    <SwiperSlide>
                        <Hero2 onOpenModal={handleOpenModal}/>
                    </SwiperSlide>
                    {/* Слайд 3 */}
                    <SwiperSlide>
                        <Hero3 onOpenModal={handleOpenModal}/>
                    </SwiperSlide>
                </Swiper>
            </section >

            <CallBackModal isOpen={isModalOpen} onClose={closeModal} />
        </>
    );
};


