import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Product, Role } from '../types';
import ProductDetailModal from '../components/products/ProductDetailModal';
import ProductModal from '../components/products/ProductModal';

// Icons for admin controls
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

// Fix: Encapsulate stopPropagation logic within the component to fix type mismatch issues.
const AdminControls: React.FC<{ onEdit: () => void; onDelete: () => void }> = ({ onEdit, onDelete }) => (
  <div className="absolute top-2 right-2 z-10 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
    <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-blue-600 hover:bg-blue-100">
      <EditIcon />
    </button>
    <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-red-600 hover:bg-red-100">
      <DeleteIcon />
    </button>
  </div>
);

const FeaturedProductCard: React.FC<{ product: Product; onClick: () => void; onEdit: () => void; onDelete: () => void; isSuperAdmin: boolean; }> = ({ product, onClick, onEdit, onDelete, isSuperAdmin }) => {
    return (
        <div className="relative group rounded-xl shadow-lg overflow-hidden bg-gradient-to-r from-brand-secondary to-brand-primary text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            {isSuperAdmin && <AdminControls onEdit={onEdit} onDelete={onDelete} />}
            <div className="space-y-3 text-center sm:text-left">
                <h3 className="text-xl font-bold uppercase tracking-wide">{product.name}</h3>
                <p className="text-lg">{product.earningText}</p>
                <button
                  onClick={onClick}
                  className="bg-white text-brand-primary font-semibold px-5 py-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
                >
                    View details
                </button>
            </div>
            <div className="flex-shrink-0">
                <img src={product.bannerImageUrl} alt={product.name} className="h-40 w-auto object-contain" />
            </div>
        </div>
    );
};

const CategoryCard: React.FC<{ product: Product; onClick: () => void; onEdit: () => void; onDelete: () => void; isSuperAdmin: boolean; }> = ({ product, onClick, onEdit, onDelete, isSuperAdmin }) => {
    return (
        <div className="relative group bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg p-4 text-center border cursor-pointer" onClick={onClick}>
            {/* Fix: Pass onEdit and onDelete props directly to AdminControls to fix type mismatch. */}
            {isSuperAdmin && <AdminControls onEdit={onEdit} onDelete={onDelete} />}
            {product.tag && (
                <div className="absolute top-0 right-0 bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                    {product.tag}
                </div>
            )}
            {product.iconUrl && <img src={product.iconUrl} alt={`${product.name} icon`} className="h-12 w-12 mx-auto mb-3" />}
            <h4 className="font-semibold text-gray-800">{product.name}</h4>
            <p className="text-sm text-gray-500 mt-1">{product.earningText}</p>
        </div>
    );
};

const Products: React.FC = () => {
    const { user } = useAuth();
    const { products, addProduct, updateProduct, deleteProduct } = useData();
    
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [productToEdit, setProductToEdit] = useState<Product | null>(null);
    const [isProductModalOpen, setProductModalOpen] = useState(false);

    const isSuperAdmin = user?.role === Role.SUPER_ADMIN;

    const featuredProduct = products.find(p => p.isFeatured);
    const categoryProducts = products.filter(p => !p.isFeatured);

    const handleOpenAddModal = () => {
        setProductToEdit(null);
        setProductModalOpen(true);
    };

    const handleOpenEditModal = (product: Product) => {
        setProductToEdit(product);
        setProductModalOpen(true);
    };

    const handleCloseModal = () => {
        setProductToEdit(null);
        setProductModalOpen(false);
    };

    const handleSaveProduct = (product: Product) => {
        if (productToEdit) {
            updateProduct(product);
        } else {
            addProduct(product);
        }
    };
    
    const handleDeleteProduct = (productId: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(productId);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Product Categories</h1>
                {isSuperAdmin && (
                    <button
                        onClick={handleOpenAddModal}
                        className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors flex items-center justify-center space-x-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                        <span>Add Product</span>
                    </button>
                )}
            </div>
            
            <section>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Best Selling Products on ZET</h2>
                {featuredProduct ? (
                    <FeaturedProductCard 
                        product={featuredProduct} 
                        onClick={() => setSelectedProduct(featuredProduct)}
                        onEdit={() => handleOpenEditModal(featuredProduct)}
                        onDelete={() => handleDeleteProduct(featuredProduct.id)}
                        isSuperAdmin={isSuperAdmin}
                    />
                ) : (
                    <p className="text-gray-500">No featured products at the moment.</p>
                )}
            </section>

            <section>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Select from categories to sell</h2>
                {categoryProducts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categoryProducts.map(product => (
                            <CategoryCard 
                                key={product.id} 
                                product={product} 
                                onClick={() => setSelectedProduct(product)}
                                onEdit={() => handleOpenEditModal(product)}
                                onDelete={() => handleDeleteProduct(product.id)}
                                isSuperAdmin={isSuperAdmin}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No product categories available.</p>
                )}
            </section>

            {selectedProduct && (
                <ProductDetailModal 
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

            {isProductModalOpen && (
                <ProductModal
                    productToEdit={productToEdit}
                    onClose={handleCloseModal}
                    onSave={handleSaveProduct}
                />
            )}
        </div>
    );
};

export default Products;