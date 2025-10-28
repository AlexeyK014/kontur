import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface CallBackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallBackModal: React.FC<CallBackModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Закрытие по ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Блокируем скролл body при открытой модалке
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь будет логика отправки формы
    console.log('Form data:', formData);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-[#0000008f] bg-opacity-30 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-[300px] xl:w-[400px] lg:w-[400px] md:w-[400px] sm:w-[400px] xl:h-[550px] shadow-xl max-w-md relative animate-in zoom-in-95 duration-200">
        {/* Заголовок  */}
        <div className="flex justify-center items-center text-center mt-[20px] xl:mt-[30px] lg:mt-[25px] md:mt-[20px] sm:mt-[20px]">
          <h2 className="xl:text-[22px] font-regular text-[#22253B]">Заказать звонок</h2>
          
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Поле Имя */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#22253B] mb-2 xl:text-[14px]">
              Имя
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="ваше имя"
              className="w-full xl:h-[35px] px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F15525] focus:border-transparent transition-colors duration-200"
              required
            />
          </div>

          {/* Поле Телефон */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#22253B] mb-2">
              Телефон
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+7 XXX – XXX – XX – XX"
              className="w-full xl:h-[35px] px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F15525] focus:border-transparent transition-colors duration-200"
              required
            />
          </div>

          {/* Поле Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#22253B] mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="mail@site.com"
              className="w-full xl:h-[35px] px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F15525] focus:border-transparent transition-colors duration-200"
              required
            />
          </div>

          {/* Поле Сообщение */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#22253B] mb-2">
              Сообщение
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Ваше сообщение ..."
              rows={4}
              className="w-full xl:h-[70px] px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F15525] focus:border-transparent transition-colors duration-200 resize-none"
            />
          </div>

          {/* Кнопка отправки */}
          <button
            type="submit"
            className="w-full xl:h-[35px] flex items-center justify-center bg-[#F15525] hover:bg-[#d94a20] text-white font-medium py-4 rounded-xl transition-colors duration-200 shadow-md"
          >
            Отправить
          </button>

          {/* Текст о политике конфиденциальности */}
          <p className="text-xs text-gray-500 text-center mt-4">
            Нажимая кнопку "Отправить", соглашаясь с политикой конфиденциальности
          </p>
        </form>
      </div>
    </div>
  );
};