import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';

interface Props {
    product: {
        id: number;
        name: string;
        slug: string;
        price: number;
        original_price?: number;
        rating: number;
        review_count: number;
        affiliate_link: string;
        main_image?: string;
        gallery_images?: string[];
        description: string;
        meta_title?: string;
        meta_description?: string;
        status: string;
        sort_order: number;
        tags: Array<{
            id: number;
            name: string;
            color: string;
        }>;
    };
    tags: Array<{
        id: number;
        name: string;
        color: string;
    }>;
    [key: string]: unknown;
}

export default function EditProduct({ product, tags }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Admin Dashboard',
            href: '/admin',
        },
        {
            title: 'Products',
            href: '/admin/products',
        },
        {
            title: product.name,
            href: `/admin/products/${product.id}`,
        },
        {
            title: 'Edit',
            href: `/admin/products/${product.id}/edit`,
        },
    ];

    const [data, setData] = useState({
        name: product.name,
        slug: product.slug,
        price: product.price.toString(),
        original_price: product.original_price?.toString() || '',
        rating: product.rating.toString(),
        review_count: product.review_count.toString(),
        affiliate_link: product.affiliate_link,
        main_image: product.main_image || '',
        gallery_images: product.gallery_images || [''],
        description: product.description,
        meta_title: product.meta_title || '',
        meta_description: product.meta_description || '',
        status: product.status,
        sort_order: product.sort_order.toString(),
        tags: product.tags.map(tag => tag.id),
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        // Filter out empty gallery images
        const cleanedData = {
            ...data,
            gallery_images: data.gallery_images.filter(img => img.trim() !== ''),
        };

        router.put(`/admin/products/${product.id}`, cleanedData, {
            onSuccess: () => {
                setProcessing(false);
            },
            onError: (errors) => {
                setErrors(errors);
                setProcessing(false);
            }
        });
    };

    const addGalleryImage = () => {
        setData(prev => ({
            ...prev,
            gallery_images: [...prev.gallery_images, '']
        }));
    };

    const removeGalleryImage = (index: number) => {
        setData(prev => ({
            ...prev,
            gallery_images: prev.gallery_images.filter((_, i) => i !== index)
        }));
    };

    const updateGalleryImage = (index: number, value: string) => {
        setData(prev => ({
            ...prev,
            gallery_images: prev.gallery_images.map((img, i) => i === index ? value : img)
        }));
    };

    const toggleTag = (tagId: number) => {
        setData(prev => ({
            ...prev,
            tags: prev.tags.includes(tagId)
                ? prev.tags.filter(id => id !== tagId)
                : [...prev.tags, tagId]
        }));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Product: ${product.name}`} />
            
            <div className="p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">✏️ Edit Product</h1>
                    <p className="text-gray-600 mt-2">
                        Update the product details and settings.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content - Same as create form but with existing data */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Basic Information */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-semibold mb-4">📝 Basic Information</h2>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Product Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData(prev => ({ ...prev, name: e.target.value }))}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            required
                                        />
                                        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Slug
                                        </label>
                                        <input
                                            type="text"
                                            value={data.slug}
                                            onChange={(e) => setData(prev => ({ ...prev, slug: e.target.value }))}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        />
                                        {errors.slug && <p className="text-red-600 text-sm mt-1">{errors.slug}</p>}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Current Price * ($)
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                value={data.price}
                                                onChange={(e) => setData(prev => ({ ...prev, price: e.target.value }))}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Original Price ($)
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                value={data.original_price}
                                                onChange={(e) => setData(prev => ({ ...prev, original_price: e.target.value }))}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Shopee Affiliate Link *
                                        </label>
                                        <input
                                            type="url"
                                            value={data.affiliate_link}
                                            onChange={(e) => setData(prev => ({ ...prev, affiliate_link: e.target.value }))}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Images */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-semibold mb-4">📸 Product Images</h2>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Main Product Image
                                        </label>
                                        <input
                                            type="url"
                                            value={data.main_image}
                                            onChange={(e) => setData(prev => ({ ...prev, main_image: e.target.value }))}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Gallery Images
                                        </label>
                                        {data.gallery_images.map((image, index) => (
                                            <div key={index} className="flex gap-2 mb-2">
                                                <input
                                                    type="url"
                                                    value={image}
                                                    onChange={(e) => updateGalleryImage(index, e.target.value)}
                                                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => removeGalleryImage(index)}
                                                    className="text-red-600 hover:text-red-700"
                                                >
                                                    Remove
                                                </Button>
                                            </div>
                                        ))}
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={addGalleryImage}
                                        >
                                            + Add Gallery Image
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-semibold mb-4">📄 Product Description</h2>
                                
                                <div>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) => setData(prev => ({ ...prev, description: e.target.value }))}
                                        rows={15}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono text-sm"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Publish Settings */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="font-semibold mb-4">🚀 Publish Settings</h3>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Status
                                        </label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData(prev => ({ ...prev, status: e.target.value }))}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        >
                                            <option value="draft">Draft</option>
                                            <option value="published">Published</option>
                                            <option value="archived">Archived</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="font-semibold mb-4">🏷️ Product Tags</h3>
                                
                                <div className="space-y-2">
                                    {tags.map((tag) => (
                                        <label key={tag.id} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={data.tags.includes(tag.id)}
                                                onChange={() => toggleTag(tag.id)}
                                                className="mr-2"
                                            />
                                            <span
                                                className="px-2 py-1 text-sm rounded-full text-white mr-2"
                                                style={{ backgroundColor: tag.color }}
                                            >
                                                {tag.name}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Save Actions */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="space-y-3">
                                    <Button
                                        type="submit"
                                        className="w-full bg-green-600 hover:bg-green-700"
                                        disabled={processing}
                                    >
                                        {processing ? 'Updating...' : '💾 Update Product'}
                                    </Button>
                                    
                                    <Link href={`/admin/products/${product.id}`}>
                                        <Button variant="outline" className="w-full">
                                            Cancel
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}