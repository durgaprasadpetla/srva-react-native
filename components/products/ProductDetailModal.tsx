import React from 'react';
import { Product } from '../../types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-[95%] sm:w-full sm:max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="relative flex-shrink-0">
          <img src={product.bannerImageUrl} alt={product.name} className="w-full h-72 object-cover rounded-t-xl" />
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/70 backdrop-blur-sm rounded-full p-2 text-gray-800 hover:bg-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 flex-1 overflow-y-auto">
          <h2 className="text-3xl font-bold text-gray-800">{product.name}</h2>
          {product.earningText && <p className="mt-2 text-lg text-brand-accent">{product.earningText}</p>}
          <p className="mt-4 text-gray-600 whitespace-pre-wrap">{product.description}</p>
        </div>
        <div className="p-6 border-t border-gray-200 mt-auto flex-shrink-0">
          {product.brochureUrl && product.brochureUrl !== '#' ? (
            <a
              href={product.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center px-4 py-3 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors"
            >
              Download Brochure
            </a>
          ) : (
            <button
              disabled
              className="w-full block text-center px-4 py-3 bg-gray-300 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
            >
              Brochure Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;