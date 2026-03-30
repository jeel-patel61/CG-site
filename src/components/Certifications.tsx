import { Award, Calendar, Building, FileCheck } from 'lucide-react';
import type { Certificate } from '../lib/database.types';

interface CertificationsProps {
  certificates: Certificate[];
}

export function Certifications({ certificates }: CertificationsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white py-16 sm:py-24" id="certifications">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
            <Award className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Certifications
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fully certified and compliant with international standards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {cert.name}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Building className="w-4 h-4 mr-2 text-gray-500" />
                    <span>{cert.issuing_authority}</span>
                  </div>
                </div>
                <div className="flex-shrink-0 bg-green-100 p-2 rounded-lg">
                  <FileCheck className="w-6 h-6 text-green-600" />
                </div>
              </div>

              {cert.certificate_number && (
                <div className="bg-gray-100 rounded-lg px-3 py-2 mb-3">
                  <span className="text-xs font-medium text-gray-600">Cert. No:</span>
                  <span className="ml-2 text-sm font-mono text-gray-900">
                    {cert.certificate_number}
                  </span>
                </div>
              )}

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                  <span className="font-medium">Issued:</span>
                  <span className="ml-1">{formatDate(cert.issue_date)}</span>
                </div>

                {cert.expiry_date && (
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">Expires:</span>
                    <span className="ml-1">{formatDate(cert.expiry_date)}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="inline-flex items-center text-green-700 text-sm font-semibold">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Active & Valid
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 text-center border border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Why Certifications Matter
          </h3>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our comprehensive certifications ensure that every product meets international quality standards,
            regulatory requirements, and safety protocols. This guarantees smooth customs clearance,
            product authenticity, and peace of mind for our global partners.
          </p>
        </div>
      </div>
    </div>
  );
}
