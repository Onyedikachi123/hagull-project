import React from 'react';
import { ArrowLeft, ArrowRight, X, ChevronRight } from 'lucide-react';

interface Vendor {
  id: number;
  name: string;
  avatar: string;
  rating: number;
}

const vendors: Vendor[] = [
  { id: 1, name: 'Kachi', avatar: '👨🏾', rating: 5 },
  { id: 2, name: 'Lancelot', avatar: '👨🏻', rating: 5 },
  { id: 3, name: 'John', avatar: '👨🏿', rating: 5 },
  { id: 4, name: 'Samurai', avatar: '⚔️', rating: 5 },
  { id: 5, name: 'Chen', avatar: '👨🏻‍💼', rating: 5 },
  // { id: 6, name: 'Hilger', avatar: '👨🏼', rating: 5 },
];

const CryptoTransfer: React.FC = () => {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition">
            <ArrowRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition">
          <X className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Promotional Section */}
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Transfer your crypto into Hagull
        </h1>
        <p className="text-gray-600 mb-4">
          Hagull is the safest place to store your crypto
        </p>
        <button className="flex items-center gap-2 text-cyan-500 font-semibold hover:text-cyan-600 transition">
          Store your crypto
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Top Vendors Section */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Top Vendors</h2>
          <button className="text-gray-900 font-semibold hover:text-gray-700 transition">
            See all
          </button>
        </div>

        {/* Vendor List */}
        <div className="space-y-4">
          {vendors.map((vendor) => (
            <div
              key={vendor.id}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-2xl">
                  {vendor.avatar}
                </div>
                <span className="text-gray-900 font-medium">{vendor.name}</span>
              </div>
              <div className="flex gap-1">
                {[...Array(vendor.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3">
  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
</svg>


                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CryptoTransfer;