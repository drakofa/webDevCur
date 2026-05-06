import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
        <p>© 2026 Marketplace. Учебный проект Никиты.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-blue-600">Помощь</a>
          <a href="#" className="hover:text-blue-600">Правила</a>
          <a href="#" className="hover:text-blue-600">Контакты</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;