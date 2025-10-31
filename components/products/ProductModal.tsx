import React, { useState, useEffect } from 'react';
import { Product } from '../../types';

interface ProductModalProps {
  onClose: () => void;
  onSave: (product: Product) => void;
  productToEdit?: Product | null;
}

const ProductModal: React.FC<ProductModalProps> = ({ onClose, onSave, productToEdit }) => {
  const [name, setName] = useState('');
  const [bannerImageUrl, setBannerImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [brochureUrl, setBrochureUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [earningText, setEarningText] = useState('');
  const [iconUrl, setIconUrl] = useState('');
  const [tag, setTag] = useState('');
  const [error, setError] = useState('');
  
  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setBannerImageUrl(productToEdit.bannerImageUrl);
      setDescription(productToEdit.description);
      setBrochureUrl(productToEdit.brochureUrl);
      setIsFeatured(productToEdit.isFeatured || false);
      setEarningText(productToEdit.earningText || '');
      setIconUrl(productToEdit.iconUrl || '');
      setTag(productToEdit.tag || '');
    }
  }, [productToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !bannerImageUrl || !description) {
      setError('Please fill out Name, Banner Image URL and Description.');
      return;
    }
    
    const productData: Product = {
      id: productToEdit ? productToEdit.id : `prod-${new Date().getTime()}`,
      name,
      bannerImageUrl,
      description,
      brochureUrl: brochureUrl || '#',
      isFeatured,
      earningText,
      iconUrl,
      tag,
    };
    
    onSave(productData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-[95%] sm:w-full sm:max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
          </div>
          <div>
            <label htmlFor="bannerImageUrl" className="block text-sm font-medium text-gray-700">Banner Image URL</label>
            <input type="text" id="bannerImageUrl" value={bannerImageUrl} onChange={e => setBannerImageUrl(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
          </div>
          <div>
            <label htmlFor="brochureUrl" className="block text-sm font-medium text-gray-700">Brochure PDF URL (Optional)</label>
            <input type="text" id="brochureUrl" value={brochureUrl} onChange={e => setBrochureUrl(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
          </div>
           <hr />
           <div className="space-y-4">
             <div>
                <label htmlFor="earningText" className="block text-sm font-medium text-gray-700">Earning Text (e.g., Earn upto ₹4000)</label>
                <input type="text" id="earningText" value={earningText} onChange={e => setEarningText(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
              </div>
               <div>
                <label htmlFor="iconUrl" className="block text-sm font-medium text-gray-700">Icon URL (for category cards)</label>
                <input type="text" id="iconUrl" value={iconUrl} onChange={e => setIconUrl(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
              </div>
               <div>
                <label htmlFor="tag" className="block text-sm font-medium text-gray-700">Tag (e.g., Rupay UPI)</label>
                <input type="text" id="tag" value={tag} onChange={e => setTag(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
              </div>
              <div className="flex items-center">
                  <input id="isFeatured" type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-accent"/>
                  <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-900">Set as Featured Product</label>
              </div>
           </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end pt-2 space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;