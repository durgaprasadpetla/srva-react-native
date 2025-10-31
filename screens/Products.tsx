import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList, SafeAreaView, ViewProps, TextProps, TouchableOpacityProps, ImageProps, FlatListProps } from 'react-native';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Product } from '../types';
// ProductDetailModal and ProductModal would also need to be converted.

// Fix: Add type definitions to allow className prop for NativeWind and prevent TypeScript errors.
const StyledSafeAreaView = SafeAreaView as React.ComponentType<ViewProps & { className?: string }>;
const StyledView = View as React.ComponentType<ViewProps & { className?: string }>;
const StyledText = Text as React.ComponentType<TextProps & { className?: string }>;
const StyledTouchableOpacity = TouchableOpacity as React.ComponentType<TouchableOpacityProps & { className?: string }>;
const StyledImage = Image as React.ComponentType<ImageProps & { className?: string }>;
const StyledFlatList = FlatList as new <T>() => FlatList<T>;

const FeaturedProductCard: React.FC<{ product: Product; onPress: () => void; }> = ({ product, onPress }) => (
    <StyledTouchableOpacity onPress={onPress} className="bg-brand-secondary rounded-xl shadow-lg p-4 m-4 flex-row items-center">
        <StyledView className="flex-1 space-y-2">
            <StyledText className="text-xl font-bold uppercase text-white">{product.name}</StyledText>
            <StyledText className="text-base text-white">{product.earningText}</StyledText>
            <StyledView className="bg-white rounded-lg self-start px-4 py-2 mt-2">
                <StyledText className="text-brand-primary font-semibold">View details</StyledText>
            </StyledView>
        </StyledView>
        <StyledImage source={{ uri: product.bannerImageUrl }} className="h-24 w-24" resizeMode="contain" />
    </StyledTouchableOpacity>
);

const CategoryCard: React.FC<{ product: Product; onPress: () => void; }> = ({ product, onPress }) => (
    <StyledTouchableOpacity onPress={onPress} className="bg-white rounded-xl shadow p-4 m-2 flex-1 items-center justify-center aspect-square">
        {product.iconUrl && <StyledImage source={{ uri: product.iconUrl }} className="h-12 w-12 mb-2" resizeMode="contain" />}
        <StyledText className="font-semibold text-gray-800 text-center">{product.name}</StyledText>
        <StyledText className="text-sm text-gray-500 mt-1 text-center">{product.earningText}</StyledText>
        {product.tag && (
            <StyledView className="absolute top-0 right-0 bg-orange-100 px-2 py-1 rounded-tr-xl rounded-bl-xl">
                <StyledText className="text-orange-600 text-xs font-semibold">{product.tag}</StyledText>
            </StyledView>
        )}
    </StyledTouchableOpacity>
);

const Products = () => {
    const { products } = useData();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const featuredProduct = products.find(p => p.isFeatured);
    const categoryProducts = products.filter(p => !p.isFeatured);

    return (
        <StyledSafeAreaView className="flex-1 bg-brand-bg">
            {/* Fix: Replaced FlatList with StyledFlatList and fixed ListHeaderComponent/ListEmptyComponent props */}
            <StyledFlatList<Product>
                ListHeaderComponent={
                    <>
                        <StyledText className="text-xl font-semibold text-gray-700 p-4">Best Selling Products</StyledText>
                        {featuredProduct && <FeaturedProductCard product={featuredProduct} onPress={() => setSelectedProduct(featuredProduct)} />}
                        <StyledText className="text-xl font-semibold text-gray-700 p-4">Select from categories to sell</StyledText>
                    </>
                }
                data={categoryProducts}
                renderItem={({ item }) => <CategoryCard product={item} onPress={() => setSelectedProduct(item)} />}
                keyExtractor={item => item.id}
                numColumns={2}
                ListEmptyComponent={<StyledText className="text-center text-gray-500 mt-4">No categories available.</StyledText>}
            />

            {/* A native modal would be used here */}
            {/* {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />} */}
        </StyledSafeAreaView>
    );
};

export default Products;
