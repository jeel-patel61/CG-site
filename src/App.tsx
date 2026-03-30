import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import type { Certificate, CompanyInfo, ProductWithCertificates } from './lib/database.types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Products } from './components/Products';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Loader } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [products, setProducts] = useState<ProductWithCertificates[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [companyResult, productsResult, certificatesResult, productCertsResult] =
        await Promise.all([
          supabase.from('company_info').select('*').maybeSingle(),
          supabase.from('products').select('*').order('name'),
          supabase.from('certificates').select('*').order('name'),
          supabase.from('product_certificates').select('product_id, certificate_id'),
        ]);

      if (companyResult.data) {
        setCompanyInfo(companyResult.data);
      }

      if (certificatesResult.data) {
        setCertificates(certificatesResult.data);
      }

      if (productsResult.data && certificatesResult.data && productCertsResult.data) {
        const productsWithCerts: ProductWithCertificates[] = productsResult.data.map(product => {
          const productCertIds = productCertsResult.data
            .filter(pc => pc.product_id === product.id)
            .map(pc => pc.certificate_id);

          const productCertificates = certificatesResult.data.filter(cert =>
            productCertIds.includes(cert.id)
          );

          return {
            ...product,
            certificates: productCertificates,
          };
        });

        setProducts(productsWithCerts);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero companyInfo={companyInfo} />
      <Features />
      <Products products={products} />
      <Certifications certificates={certificates} />
      <Contact companyInfo={companyInfo} />
      <Footer />
    </div>
  );
}

export default App;
