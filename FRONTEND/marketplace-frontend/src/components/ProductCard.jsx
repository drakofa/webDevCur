import React from 'react';
import { Link } from 'react-router-dom';
import noImage from '../assets/qqqq.jpg'; // Импортируем локальную картинку-заглушку


const ProductCard = ({ product }) => {
  // Заглушка, если фото нет (используем первое фото из списка, если бэкенд его шлет)
  const imageUrl = product.photos && product.photos.length > 0 
    ? `http://localhost:8080/images/${product.photos[0].fileName}` // Проверь эндпоинт раздачи картинок на бэкенде
    : noImage;

  return (
    <Link to={`/products/${product.id}`} className="block h-full">
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col h-full border border-gray-100">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          onError={(e) => { 
            // Дополнительная страховка: если картинка не загрузилась с сервера бэкенда, покажем заглушку
            e.target.src = noImage; 
          }}
        />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold">
          {product.status?.name || 'Активно'}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-medium text-gray-800 line-clamp-2 mb-2">
          {product.title}
        </h3>
        <p className="text-xl font-bold text-black mb-1">
          {product.price?.toLocaleString()} ₽
        </p>
        <p className="text-sm text-gray-400 mb-4">
          {product.category?.name || 'Без категории'}
        </p>
        
        <div className="mt-auto pt-3 border-t border-gray-50 flex justify-between items-center text-xs text-gray-500">
          <span>{product.deliveryMethod?.name || 'Самовывоз'}</span>
          <span className="font-medium text-blue-600">{product.owner?.nickname}</span>
        </div>
      </div>
    </div>
    </Link>
  );
};

export default ProductCard;