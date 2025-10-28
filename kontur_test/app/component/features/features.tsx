import React, { useEffect } from 'react';
import features1 from '../../../public/img/features1.svg'
import features2 from '../../../public/img/features2.svg'
import gallary1 from '../../../public/img/Gallary1.png'
import gallary2 from '../../../public/img/Gallary2.png'
import gallary3 from '../../../public/img/Gallary3.png'
import gallary4 from '../../../public/img/Gallary4.png'
import gallary5 from '../../../public/img/Gallary5.png'
import gallarySvg1 from '../../../public/img/Gallary1.svg'
import gallarySvg2 from '../../../public/img/Gallary2.svg'
import gallarySvg3 from '../../../public/img/Gallary3.svg'
import gallarySvg4 from '../../../public/img/Gallary4.svg'
import gallarySvg5 from '../../../public/img/Gallary5.svg'
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";


export const Features = () => {
    useEffect(() => {
        Fancybox.bind("[data-fancybox='gallery']", {});
        return () => {
            Fancybox.destroy();
        };
    }, []);

    return (
        <section className='
            w-[320px] mt-7.5
            sm:w-[530px] sm:mt-7.5
            md:w-[720px] md:mt-10
            lg:w-[980px] lg:mt-12.5
            xl:w-[1160px] xl:mt-15
        '>
            <div className='flex flex-col sm:flex-row  justify-center items-center'>
                <div className='mb-[12px] sm:mb-[0px]'>
                    <img src={features1} className=' 
                        w-[300px] h-[234px]
                        sm:h-[200px]
                        md:h-[230px]
                        lg:w-[397px] lg:h-[305px]
                        xl:w-[397px] xl:h-[313px]
                    ' />
                </div>
                <div className='
                    flex flex-col 
                    bg-[#EAF2F5] rounded-[40px] 
                    pt-[38px] pl-[20px] 
                    sm:pl-[15px] md:pl-[20px] lg:px-[40px] xl:px-[101px]
                    w-[300px] md:w-[400px] lg:w-[600px] xl:w-[730px]
                    h-[285px] sm:h-[200px] md:h-[230px] lg:h-[305px] xl:h-[313px]
                    ml-[12px] sm:ml-[12px] md:ml-[15px] lg:ml-[25px] xl:ml-[32px]
                    pt-[18px] sm:pt-[18px] md:pt-[25px] lg:pt-[50px] xl:pt-[54px]
                    '
                >
                    <h3 className='w-[155px] sm:w-full text-[20px] md:text-[20px] lg:text-[26px] xl:text-[32px] leading-[19px] xl:leading-[30px]'>Помощь и поддержка</h3>
                    <p className='
                        pt-[18px] sm:pt-[10px] md:pt-[10px] lg:pt-[16px] xl:pt-[18px] pb-[18px] sm:pb-[8px] md:pb-[11px] lg:pb-[15px] xl:pb-[15px]
                        text-[12px] sm:text-[11px] md:text-[14px] lg:text-[16px] xl:text-[16px]
                        leading-[17px] sm:leading-[15px] md:leading-[20px] lg:leading-[25px] xl:leading-[25px]
                        w-[220px] sm:w-[250px] md:w-[350px] lg:w-[430px] xl:w-[430px]'>
                        Если в процессе обучения возникнут сложности, вы всегда сможете задать вопрос своему наставнику.
                    </p>

                    <p className='pb-[37px] text-[12px] sm:text-[10px] md:text-[14px] lg:text-[16px] xl:text-[16px]
                        leading-[17px] sm:leading-[15px] md:leading-[20px] lg:leading-[25px] xl:leading-[25px]
                        w-[257px] sm:w-[245px] md:w-[350px] lg:w-[480px] xl:w-[549px]'>
                        Раз в несколько уроков вы будете получать большое задание, которое нужно будет сдавать на проверку код-ревьюеру. Он внимательно изучит ваш код, найдет ошибки и поможет вам стать лучше.
                    </p>
                </div>
            </div>

            <div className='flex flex-col-reverse sm:flex-row justify-center items-center mt-12px sm:mt-[32px]'>
                <div className='flex flex-col 
                    flex flex-col 
                    bg-[#EAF2F5] rounded-[40px] 
                    pt-[38px] pl-[20px] 
                    sm:pl-[15px] md:pl-[20px] lg:px-[40px] xl:px-[101px]
                    w-[300px] md:w-[400px] lg:w-[600px] xl:w-[730px]
                    h-[285px] sm:h-[200px] md:h-[230px] lg:h-[305px] xl:h-[313px]
                    mr-[12px] sm:mr-[12px] md:mr-[15px] lg:mr-[25px] xl:mr-[32px]
                    pt-[18px] sm:pt-[18px] md:pt-[25px] lg:pt-[50px] xl:pt-[54px]
                    '
                >
                    <h3 className='w-[155px] sm:w-full text-[20px] md:text-[20px] lg:text-[26px] xl:text-[32px] leading-[19px] xl:leading-[30px]'>Методика обучения
                    </h3>
                    <p className='pt-[18px] sm:pt-[10px] md:pt-[10px] lg:pt-[16px] xl:pt-[18px] pb-[18px] sm:pb-[8px]     md:pb-[11px] lg:pb-[15px] xl:pb-[15px]
                        text-[12px] sm:text-[11px] md:text-[14px] lg:text-[16px] xl:text-[16px]
                        leading-[17px] sm:leading-[15px] md:leading-[20px] lg:leading-[25px] xl:leading-[25px]
                        w-[220px] sm:w-[250px] md:w-[350px] lg:w-[430px] xl:w-[430px]'>
                        Весь учебный материал структурирован по принципу «спирального обучения». Сначала вы получаете базовые знания, а затем на каждом витке спирали углубляетесь в изученные темы, доводя их понимание до совершенства. Такой подход упрощает обучение и гарантирует, что вы не пропустите ничего важного.
                    </p>
                </div>
                <div className='mb-[12px] sm:mb-[0px]'>
                    <img src={features2} className='
                        w-[300px] h-[234px]
                        sm:h-[200px]
                        md:h-[230px]
                        lg:w-[397px] lg:h-[305px]
                        xl:w-[397px] xl:h-[313px]
                    ' />
                </div>

            </div>

            <div className="max-w-6xl mx-auto p-4 xl:mt-[60px]">
                <div
                    className="
                        grid 
                        grid-cols-1 md:grid-cols-2 
                        gap-3 md:gap-4
                        rounded-2xl
                    "
                >
                    {/* Левая большая картинка */}
                    <a
                        data-fancybox="gallery"
                        href={gallary1}
                        className="relative block w-full h-full"
                    >
                        <img
                            src={gallarySvg1}
                            alt="Основное фото"
                            className="w-full h-full object-cover rounded-2xl"
                        />
                    </a>

                    {/* Правый блок с 4 изображениями */}
                    <div
                        className="
                            grid 
                            grid-cols-2 
                            grid-rows-2 
                            gap-3 md:gap-4
                        "
                    >
                        <a data-fancybox="gallery" href={gallary2}>
                            <img
                                src={gallarySvg2}
                                alt="Фото 2"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </a>

                        <a data-fancybox="gallery" href={gallary3}>
                            <img
                                src={gallarySvg3}
                                alt="Фото 3"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </a>

                        <a data-fancybox="gallery" href={gallary4}>
                            <img
                                src={gallarySvg4}
                                alt="Фото 4"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </a>

                        <a data-fancybox="gallery" href={gallary5}>
                            <img
                                src={gallarySvg5}
                                alt="Фото 5"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </a>
                    </div>
                </div>
            </div>

        </section>
    )
}
