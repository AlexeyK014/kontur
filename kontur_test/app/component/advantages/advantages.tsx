import React from 'react'
import group1 from '../../../public/img/Group1.svg'
import group2 from '../../../public/img/Group2.svg'
import group3 from '../../../public/img/Group3.svg'
import group4 from '../../../public/img/Group4.svg'
import group5 from '../../../public/img/Group5.svg'
import group6 from '../../../public/img/Group6.svg'
import group7 from '../../../public/img/Group7.svg'

export const Advantages = () => {
    return (
        <section className='w-[320px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px] mt-[32px] xl:mt-[60px] lg:mt-[50px] md:mt-[40px] sm:mt-[30px]'>
            <div className='container flex flex-col justify-center items-center'>
                <h1 className='
                    text-[24px]xl:text-[46px] lg:text-[44px] md:text-[44px] sm:text-[30px]
                    xl:w-[598px] md:w-[598px]
                    leading-[26px] xl:leading-[46px] lg:leading-[42px] md:leading-[42px] sm:leading-[35px]
                    font-medium
                    text-center lg:text-center md:text-center sm:text-center
                    '
                >
                    Обучение в CoDe – это удобно и результативно
                </h1>

                <div className='mt-[24px] xl:mt-[34px] md:mt-[34px] sm:mt-[30px]'>
                    <div className="
                        max-w-7xl mx-auto
                        flex flex-row flex-wrap items-center justify-center
                        gap-[10px] xl:gap-[26px] lg:gap-[27px] md:gap-[27px] sm:gap-[27px]
                        "
                    >

                        <div className="
                            w-[145px] xl:w-[270px] lg:w-[220px] md:w-[280px] sm:w-[206px] 
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[190px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            pt-0 sm:pt-[10px] lg:pt-0
                            "
                        >
                            <img
                                src={group1}
                                alt="Code icon"
                                className="
                                    w-10 h-10 mb-2.5 mt-6
                                    sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                    md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                    lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                    xl:mt-12 xl:mb-5 xl:w-12 xl:h-12
                                "
                            />

                            <h3
                                className="
                                    text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[103px] h-[40px] mb-1
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                                "
                            >
                                Огромное количество практики
                            </h3>

                            <p
                                className="
                                    text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                                "
                            >
                                Более 500 самостоятельных заданий и 20 полноценных больших проектов
                            </p>

                        </div>

                        <div className="
                            w-[145px] xl:w-[270px] lg:w-[220px] md:w-[280px] sm:w-[206px] 
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[190px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            pt-0 sm:pt-[10px] lg:pt-0
                            "
                        >
                            <img src={group2} alt="Method icon" className="
                                w-10 h-10 mb-2.5 mt-6
                                sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                xl:mt-12 xl:mb-5 xl:w-12 xl:h-12" />
                            <h3 className="
                                    text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[104px] h-[40px] mb-1
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                                "
                            >
                                Современные методики обучения
                            </h3>
                            <p className="
                                    text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                                "
                            >
                                Спиральное обучение: погружаемся в материал постепенно, виток за витком
                            </p>
                        </div>

                        <div className="
                            w-[145px] xl:w-[270px] lg:w-[220px] md:w-[280px] sm:w-[206px] 
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[190px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            pt-0 sm:pt-[10px] lg:pt-0
                            "
                        >
                            <img src={group3} alt="Monitor icon" className="
                                w-10 h-10 mb-2.5 mt-6
                                sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                xl:mt-12 xl:mb-5 xl:w-12 xl:h-12
                                "
                            />
                            <h3 className="
                                    text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[128px] h-[40px] mb-[5px]
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                                "
                            >
                                Простое и понятное изложение
                            </h3>
                            <p className="
                                text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                                "
                            >
                                Вместо заумных терминов — примеры из реального мира
                            </p>
                        </div>

                        <div className="
                            w-[145px] xl:w-[270px] lg:w-[220px] md:w-[280px] sm:w-[206px] 
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[190px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            pt-0 sm:pt-[10px] lg:pt-0
                            "
                        >
                            <img src={group4} alt="Calendar icon" className="
                                w-10 h-10 mb-2.5 mt-6
                                sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                xl:mt-12 xl:mb-5 xl:w-12 xl:h-12
                                "
                            />
                            <h3 className="
                                    text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[128px] h-[40px] mb-[5px]
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                                "
                            >
                                Гибкий график занятий
                            </h3>
                            <p className="
                                text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                            ">
                                Учитесь в любое время в удобном для вас темпе
                            </p>
                        </div>
                    </div>


                    <div className="
                        max-w-6xl
                        mx-auto flex flex-wrap justify-center
                        gap-[10px] xl:gap-[26px] lg:gap-[27px] md:gap-[27px] sm:gap-[27px]
                        xl:ml-[148px] lg:ml-[50px] xl:mr-[149px] mt-[10px] xl:mt-[27px] lg:mt-[27px] md:mt-[27px] sm:mt-[27px]
                        "
                    >

                        <div className="
                            w-[145px] sm:w-[206px] md:w-[280px] lg:w-[220px] xl:w-[270px]
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[209px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            "
                        >
                            <img src={group5} alt="Chat icon" className="
                                w-10 h-10 mb-2.5 mt-6
                                sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                xl:mt-12 xl:mb-5 xl:w-12 xl:h-12
                                "
                            />
                            <h3 className="
                                text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[128px] h-[40px] mb-[5px]
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                                "
                            >
                                Прямая связь с опытными программистами
                            </h3>
                            <p className="
                                text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                                "
                            >
                                Задавайте вопросы и отправляйте свой код на проверку
                            </p>
                        </div>

                        <div className="
                            w-[145px] sm:w-[206px] md:w-[280px] lg:w-[220px] xl:w-[270px]
                            h-[175px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[209px]
                            bg-[#EAF2F5]
                            rounded-[30px]
                            flex flex-col items-center text-center
                            "
                        >
                            <img src={group6} alt="Payment icon" className="
                                w-10 h-10 mb-2.5 mt-6
                                sm:mt-5 sm:mb-2.5 sm:w-10 sm:h-10
                                md:mt-7 md:mb-2.5 md:w-10 md:h-10
                                lg:mt-7.5 lg:mb-2.5 lg:w-14 lg:h-14
                                xl:mt-12 xl:mb-5 xl:w-12 xl:h-12
                                "
                            />

                            <h3 className="
                                text-[#22253B] font-regular
                                    text-[12px] leading-[12px] w-[128px] h-[40px] mb-[5px]
                                    sm:w-[206px] sm:text-[14px] sm:leading-[18.5px] sm:mb-2.5
                                    md:w-[206px] md:text-[20px] md:leading-[18.5px] md:mb-2.5
                                    lg:w-[166px] lg:text-[14px] lg:leading-[18.5px] lg:mb-2.5
                                    xl:w-[166px] xl:text-[16px] xl:leading-[18.5px] xl:mb-2.5
                            ">
                                Оплата небольшими частями
                            </h3>

                            <p className="
                                text-[#22253B]
                                    text-[9px] leading-[12px] w-[126px] mb-4
                                    sm:w-[200px] sm:text-[13px] sm:leading-[18px] sm:mb-4
                                    md:w-[200px] md:text-[13px] md:leading-[18px] md:mb-4
                                    lg:w-[200px] lg:text-[13px] lg:leading-[15px] lg:mb-4
                                    xl:w-[200px] xl:text-[13px] xl:leading-[15px] xl:mb-4
                            ">
                                Платите только за тот материал, который сейчас изучаете, а не за весь курс сразу
                            </p>
                        </div>


                        <div className="
                            xl:w-[270px] lg:w-[220px] w-full
                            h-[86px] xl:h-[254px] lg:h-[220px] md:h-[220px] sm:h-[150px]
                            bg-[#EAF2F5] rounded-[30px]
                            flex sm:flex-col flex-row items-center
                            justify-center sm:justify-start
                            mx-2 xl:mx-0 lg:mx-0 sm:mx-12 md:mx-16
                        ">
                            {/* Картинка */}
                            <img
                                src={group7}
                                alt="Refund icon"
                                className="
                                    w-[40px] xl:w-12 xl:h-12 lg:w-[55px] 
                                    h-[40px] lg:h-[55px]
                                    mb-[24px] xl:mb-[19px] sm:mb-[10px]
                                    mt-[25px] xl:mt-[50px] lg:mt-[30px] md:mt-[30px] sm:mt-[20px]
                                    mr-[17px] sm:mr-0
                                    flex-shrink-0
                                "
                            />

                            {/* Текст */}
                            <div className="flex flex-col items-center">
                                <h3 className="
                                    text-[#22253B]
                                    w-[154px] lg:w-[166px] sm:w-[206px]
                                    text-[12px] xl:text-[16px] lg:text-[14px] md:text-[20px]
                                    leading-[12px] md:leading-[18.5px]
                                    font-regular
                                    mb-[4px] xl:mb-2.5 lg:mb-2.5 md:mb-2.5 sm:mb-2.5
                                    text-center
                                    "
                                >
                                    Быстрый и легкий возврат
                                </h3>
                                <p className="
                                    text-[#22253B]
                                    w-[154px] md:w-[175px] sm:w-[200px]
                                    h-[26px] 
                                    text-[9px] sm:text-[13px]
                                    leading-[12px] lg:leading-[15px] sm:leading-[18px] lg:mb-[19px]
                                    md:mb-[19px] sm:mb-[19px]
                                    text-center
                                    "
                                >
                                    Если передумаете учиться — вернём деньги за 3 рабочих дня
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}