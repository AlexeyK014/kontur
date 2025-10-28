import React from 'react';
import circle from '../../../public/img/circle.svg'
import inst from '../../../public/img/inst.svg'
import vk from '../../../public/img/vk.svg'
import fb from '../../../public/img/fb.svg'
import ytb from '../../../public/img/ytb.svg'

export const Footer = () => {
    return (
        <footer className='w-[320px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px] mt-[30px] xl:mt-[60px] lg:mt-[50px] md:mt-[40px] sm:mt-[30px] mb-[26px] '>
            <div className='grid sm:grid-cols-2 grid-cols-1 gap-1'>
                <div className='flex flex-col items-center sm:items-start sm:justify-start'>
                    <div className='flex flex-row sm:flex-col md:flex-row space-x-3 md:text-left sm:text-center items-center sm:items-center sm:ml-5 md:ml-0'>
                        <div className="
                            flex items-center
                            font-medium
                            sm:text-lg md:text-lg
                            text-[36px] xl:text-[36px] lg:text-[30px] md:text-[25px] sm:text-[20px]  
                            mr-[20px] md:mr-[10px] sm:mr-0
                            "
                        >
                            <span className="text-[#38BFF2]">C</span>o
                            <span className="text-[#F15525]">D</span>e
                        </div>
                        <div className='w-[151px] xl:w-[161px] lg:w-[140px] md:w-[130px] leading-[19px] xl:leading-[19px] lg:leading-[15px] md:leading-[15px] sm:leading-[12px] xl:ml-[10px] text-[15px]'>
                            <p className=' text-[#8E8E8E]'>Школа программирования</p>
                        </div>
                    </div>

                    <div className='flex flex-row mt-[23px] sm:mt-[37px] md:ml-0 sm:ml-[35px] h-[35px]'>
                        <div className='relative group w-[35px] h-[35px]'>
                            <div className="
                                w-[35px] h-[35px] sm:w-[35px] sm:h-[35px] 
                                bg-[#22253B] 
                                group-hover:bg-[#F15525] 
                                rounded-full 
                                transition-colors 
                                duration-300
                                flex items-center justify-center
                            ">
                                <img
                                    src={inst}
                                    className='xl:w-[18px] z-50'
                                />
                            </div>
                        </div>

                        <div className='relative group ml-[16px] md:ml-[16px] sm:ml-[10px]'>
                            <div className="
                                w-[35px] h-[35px] sm:w-[35px] sm:h-[35px]  
                                bg-[#22253B] 
                                group-hover:bg-[#F15525] 
                                rounded-full 
                                transition-colors 
                                duration-300
                                flex items-center justify-center
                            ">
                                <img
                                    src={vk}
                                    className='xl:w-[18px] z-50'
                                />
                            </div>
                        </div>

                        <div className='relative group ml-[16px] md:ml-[16px] sm:ml-[10px]'>
                            <div className="
                                w-[35px] h-[35px] sm:w-[35px] sm:h-[35px]  
                                bg-[#22253B] 
                                group-hover:bg-[#F15525] 
                                rounded-full 
                                transition-colors 
                                duration-300
                                flex items-center justify-center
                            ">
                                <img
                                    src={fb}
                                    className='xl:w-[10px] z-50'
                                />
                            </div>
                        </div>

                        <div className='relative group ml-[16px] md:ml-[16px] sm:ml-[10px]'>
                            <div className="
                                w-[35px] h-[35px] sm:w-[35px] sm:h-[35px]  
                                bg-[#22253B] 
                                group-hover:bg-[#F15525] 
                                rounded-full 
                                transition-colors 
                                duration-300
                                flex items-center justify-center
                            ">
                                <img
                                    src={ytb}
                                    className='xl:w-[18px] z-50'
                                />
                            </div>
                        </div>
                    </div>

                </div>

                <div className='order-2 sm:order-2 grid sm:grid-cols-2 gap-1'>
                    <div className="flex flex-col items-center sm:items-start text-gray-700 text-sm md:text-[13px] sm:text-[12px] space-y-2 mt-[43px]">
                        <a href="#" className="hover:text-[#F15525] mb-[25px] xl:mb-[25px] lg:mb-[20px] md:mb-[15px]">Чему вы научитесь</a>
                        <a href="#" className="hover:text-[#F15525] mb-[25px] xl:mb-[25px] lg:mb-[20px] md:mb-[15px]">Процесс обучения</a>
                        <a href="#" className="hover:text-[#F15525] mb-[25px] xl:mb-[25px] lg:mb-[20px] md:mb-[15px]">Стоимость</a>
                        <a href="#" className="hover:text-[#F15525] mb-[25px] xl:mb-[25px] lg:mb-[20px] md:mb-[15px]">Контакты</a>
                        <a href="#" className="hover:text-[#F15525] xl:mb-[25px] lg:mb-[20px] md:mb-[15px]">Регистрация</a>
                    </div>

                    <div className="flex flex-col items-center sm:items-start justify-start space-y-2 mt-[43px]">
                        <a href="tel:+79999999999" className="text-sky-400 hover:underline md:text-[16px] sm:text-[11px]">
                            +7 (999) 999-99-99
                        </a>
                        <a href="mailto:info@code.ru" className="text-gray-700 hover:text-[#F15525] md:text-[16px] sm:text-[11px] mt-[4px]">
                            info@code.ru
                        </a>
                    </div>
                </div>
            </div>

            <div className='mt-[32px] xl:mt-[52px] lg:mt-[40px] md:mt-[25px] sm:mt-[16px]'>
                <div className='w-[320px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px] h-[1px] bg-[#D8D8D8]'>
                </div>

                <div className='grid sm:grid-cols-2 grid-cols-1 mt-[25px] xl:mt-[28px] lg:mt-[22px] md:mt-[20px] sm:mt-[18px] sm:text-start text-center'>
                    <p className='text-[12px] xl:text-[16px] lg:text-[14px] md:text-[12px] sm:text-[10px] xl:w-[270px] text-[#8E8E8E] mb-[13px] sm:mb-0'>
                        © 2023 — Все права защищены
                    </p>

                    <div className='text-[12px] xl:text-[16px] lg:text-[14px] md:text-[11px] sm:text-[10px] order-1 sm:order-2 grid grid-cols-1 sm:grid-cols-2 gap-1  text-[#F15525] sm:text-[#8E8E8E]'>
                        <p className='mb-[13px] sm:mb-0'>
                            Пользовательское соглашение
                        </p>

                        <p>
                            Политика конфиденциальности
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    )
}
