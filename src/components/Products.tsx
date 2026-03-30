import { Package, MapPin, BadgeCheck, FileText } from 'lucide-react';
import type { ProductWithCertificates } from '../lib/database.types';

interface ProductsProps {
  products: ProductWithCertificates[];
}

export function Products({ products }: ProductsProps) {
  return (
    <div className="bg-gray-50 py-16 sm:py-24" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Premium quality products with full compliance and certification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              {product.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 flex-1">
                    {product.name}
                  </h3>
                  <Package className="w-6 h-6 text-blue-600 flex-shrink-0 ml-2" />
                </div>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {product.description}
                </p>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-700">
                    <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">Origin:</span>
                    <span className="ml-1">{product.origin_country}</span>
                  </div>

                  {product.hs_code && (
                    <div className="flex items-center text-gray-700">
                      <FileText className="w-4 h-4 mr-2 text-gray-500" />
                      <span className="font-medium">HS Code:</span>
                      <span className="ml-1 font-mono text-xs">{product.hs_code}</span>
                    </div>
                  )}

                  {product.price_range && (
                    <div className="text-gray-700">
                      <span className="font-medium">Price:</span>
                      <span className="ml-1 text-blue-600 font-semibold">{product.price_range}</span>
                    </div>
                  )}

                  {product.min_order_quantity && (
                    <div className="text-gray-700">
                      <span className="font-medium">MOQ:</span>
                      <span className="ml-1">{product.min_order_quantity}</span>
                    </div>
                  )}
                </div>

                {product.certificates && product.certificates.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex items-center mb-2">
                      <BadgeCheck className="w-4 h-4 mr-2 text-green-600" />
                      <span className="text-sm font-semibold text-gray-700">
                        Certifications:
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.certificates.map((cert) => (
                        <span
                          key={cert.id}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200"
                        >
                          {cert.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="px-6 pb-6">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors">
                  Request Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
