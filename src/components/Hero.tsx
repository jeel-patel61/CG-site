import { Globe, TrendingUp, Award } from 'lucide-react';
import type { CompanyInfo } from '../lib/database.types';

interface HeroProps {
  companyInfo: CompanyInfo | null;
}

export function Hero({ companyInfo }: HeroProps) {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMy4zMTQtMi42ODYtNi02LTZzLTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2IDYtMi42ODYgNi02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            {companyInfo?.company_name || 'Global Trade Solutions'}
          </h1>
          <p className="text-xl sm:text-2xl text-blue-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            {companyInfo?.tagline || 'Your Trusted Partner in International Trade'}
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
            {companyInfo?.description}
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all">
            <Globe className="w-12 h-12 mx-auto mb-4 text-blue-300" />
            <div className="text-4xl font-bold mb-2">{companyInfo?.countries_exported || 0}+</div>
            <div className="text-gray-300">Countries Served</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-green-300" />
            <div className="text-4xl font-bold mb-2">{companyInfo?.total_clients || 0}+</div>
            <div className="text-gray-300">Happy Clients</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all">
            <Award className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <div className="text-4xl font-bold mb-2">{new Date().getFullYear() - (companyInfo?.established_year || new Date().getFullYear())}+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
        </div>
      </div>
    </div>
  );
}
