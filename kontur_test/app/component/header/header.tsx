import { Menu, X } from 'lucide-react';
import React, { useState } from 'react'

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-[320px] xl:w-[1160px] lg:w-[980px] md:w-[720px] sm:w-[530px] pt-[24px] bg-[#F9F8FD] flex justify-center items-center flex-row">
      <div
        className="
          w-full
          max-w-[1160px] 
          bg-white
          rounded-[75px]
          flex items-center justify-between
          h-[51px]
          transition-all duration-300
          mx-auto
      "
      >
        {/* Левая часть — логотип + меню */}
        <div className="flex items-center flex-1 justify-start gap-10 md:gap-4 ml-[17px] xl:ml-[33px]">
          {/* Логотип */}
          <div
            className="flex items-center font-medium text-[24px] text-base sm:text-lg md:text-lg lg:text-[1.375rem] xl:text-2xl mr-[20px] sm:mr-[5px]"
          >
            <span className="text-[#38BFF2]">C</span>o
            <span className="text-[#F15525]">D</span>e
          </div>

          {/* Навигация */}
          <nav
            className="
              hidden sm:flex
              gap-4 md:gap-2 lg:gap-4 xl:gap-10
              text-[11px] sm:text-[9px] md:text-[12px] lg:text-[13px] xl:text-[13px]
              text-[#222]
              font-normal
            "
          >
            <a href="#" className="hover:text-[#F15525] transition">
              Чему вы научитесь
            </a>
            <a href="#" className="hover:text-[#F15525] transition">
              Процесс обучения
            </a>
            <a href="#" className="hover:text-[#F15525] transition">
              Стоимость
            </a>
            <a href="#" className="hover:text-[#F15525] transition">
              Контакты
            </a>
          </nav>
        </div>

        {/* Правая часть — телефон + бургер */}
        <div className="flex items-center justify-end gap-4">
          <div
            className="
              text-[14px] sm:text-[10px] md:text-[16px] lg:text-[16px] xl:text-[16px]
              text-[#38BFF2]
              font-medium
              mr-[90px] sm:mr-[33px] md:mr-[33px] lg:mr-[33px] xl:mr-[33px]
            "
          >
            +7 (499) 348 93 96
          </div>

          {/* Кнопка меню (мобильная версия) */}
          <button
            className="sm:hidden text-[#BCBCBC] mr-[30px] xl:mr-[33px] absolute z-100"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} className='text-[#F15525]' />}
          </button>
        </div>
      </div>

      {/* Выпадающее меню на мобильных */}
      {
        open && (
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[320px] max-w-[1160px] bg-white shadow-md rounded-b-2xl flex flex-col items-start gap-4 py-[80px] pl-[43px] sm:hidden z-50">
            <a href="#" className="text-[20px] font-medium text-[#222] hover:text-[#F15525] transition">Чему вы научитесь</a>
            <a href="#" className="text-[20px] font-medium text-[#222] hover:text-[#F15525] transition">Процесс обучения</a>
            <a href="#" className="text-[20px] font-medium text-[#222] hover:text-[#F15525] transition">Стоимость</a>
            <a href="#" className="text-[20px] font-medium text-[#222] hover:text-[#F15525] transition">Контакты</a>
          </div>
        )
      }
    </header >
  )
}