import React from 'react';
import './error.css';

function ErrorC() {
  return (
    <div className="error-container">
      <h1 className="error-title">Ой! Что-то пошло не так...</h1>
      <p className="error-text">
        Страница, которую вы ищете, не существует или временно недоступна.
      </p>
      
      <div className="error-images">
        <img 
          src="https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Ошибка+404" 
          alt="Декоративное изображение ошибки 404" 
          className="error-image"
        />
        <img 
          src="https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Вернуться+на+главную" 
          alt="Кнопка возврата на главную страницу" 
          className="error-image"
        />
        <img 
          src="https://via.placeholder.com/300x200/FFD166/FFFFFF?text=Свяжитесь+с+нами" 
          alt="Изображение для связи с поддержкой" 
          className="error-image"
        />
      </div>
      
      <div className="error-actions">
        <button 
          className="error-button primary"
          onClick={() => window.location.href = '/'}
        >
          Вернуться на главную
        </button>
        <button 
          className="error-button secondary"
          onClick={() => window.history.back()}
        >
          Назад
        </button>
      </div>
      
      <p className="error-help">
        Если проблема повторяется, пожалуйста, свяжитесь с поддержкой.
      </p>
    </div>
  );
}

export default ErrorC;