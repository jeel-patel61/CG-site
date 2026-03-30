import { ShieldCheck, Truck, Headphones as HeadphonesIcon, FileCheck, Globe as Globe2, Clock } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Quality Assurance',
      description: 'All products undergo rigorous quality checks and meet international standards',
    },
    {
      icon: FileCheck,
      title: 'Full Documentation',
      description: 'Complete paperwork and certification for seamless customs clearance',
    },
    {
      icon: Truck,
      title: 'Reliable Logistics',
      description: 'Global shipping network ensuring timely delivery to your destination',
    },
    {
      icon: Globe2,
      title: 'Worldwide Coverage',
      description: 'Export and import services across 45+ countries and growing',
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Quick turnaround times from order to delivery with real-time tracking',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Dedicated customer service team ready to assist you anytime',
    },
  ];

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for reliable, compliant, and efficient international trade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-100 group-hover:bg-blue-600 p-3 rounded-lg transition-colors">
                    <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
