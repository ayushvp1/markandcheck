'use client';

import Link from 'next/link';
import { getAllServices } from '../../data/services';

export default function ServicesPage() {
    const services = getAllServices();

    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Header */}
            <div className="gradient-green-light text-black py-16">
                <div className="max-w-7xl mx-auto px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto">
                        Comprehensive accounting and financial solutions tailored to your business needs
                    </p>
                </div>
            </div>

            {/* Services Grid */}
            <div className="max-w-7xl mx-auto px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => {
                        const getServiceIcon = (id) => {
                            const icons = {
                                'corporate-legal': (
                                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="12" y="12" width="40" height="40" rx="4" />
                                        <path d="M22 24h20M22 32h20M22 40h12" strokeLinecap="round" />
                                    </svg>
                                ),
                                'intellectual-property-rights': (
                                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="32" cy="24" r="12" />
                                        <path d="M32 36v16M24 44h16" strokeLinecap="round" />
                                    </svg>
                                ),
                                'tax': (
                                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="16" y="16" width="32" height="32" rx="2" />
                                        <path d="M24 24l16 16M40 24L24 40" strokeLinecap="round" />
                                    </svg>
                                ),
                                'strategic-business-advisory': (
                                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 48l12-24 12 16 16-28" strokeLinecap="round" strokeLinejoin="round" />
                                        <circle cx="52" cy="12" r="4" fill="currentColor" />
                                    </svg>
                                ),
                                'audit-assurance': (
                                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="28" cy="28" r="16" />
                                        <path d="M40 40l12 12" strokeLinecap="round" strokeWidth="3" />
                                        <path d="M22 28h12M28 22v12" strokeLinecap="round" />
                                    </svg>
                                ),
                            };
                            return icons[id] || icons['corporate-legal'];
                        };

                        return (
                            <Link
                                key={service.id}
                                href={`/services/${service.id}`}
                                className="group bg-[#8B7355] text-white rounded-2xl p-8 min-h-[280px] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl shadow-lg hover:bg-[#6B5845]"
                            >
                                <div className="mb-6">
                                    {getServiceIcon(service.id)}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-semibold flex-1">
                                            {service.title}
                                        </h3>
                                        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 17L17 7M17 7H7M17 7v10" />
                                            </svg>
                                        </div>
                                    </div>

                                    <p className="text-sm text-white/90 leading-relaxed mb-4">
                                        {service.shortDescription}
                                    </p>

                                    <ul className="space-y-1">
                                        {service.features.slice(0, 4).map((feature, index) => (
                                            <li key={index} className="flex items-start text-xs text-white/80">
                                                <span className="mr-2 mt-1.5 w-1 h-1 rounded-full bg-white/60 flex-shrink-0"></span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                        {service.features.length > 4 && (
                                            <li className="text-xs text-white/60 font-medium">+ More</li>
                                        )}
                                    </ul>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <div className="bg-gray-50 rounded-2xl p-8">
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                            Need a Custom Solution?
                        </h2>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            We understand that every business is unique. Contact us to discuss how we can tailor our services to meet your specific needs.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block text-white px-8 py-3 rounded-lg font-medium transition-colors"
                            style={{ backgroundColor: '#8B7355' }}
                            onMouseEnter={(e) => (e.target.style.backgroundColor = '#6B5845')}
                            onMouseLeave={(e) => (e.target.style.backgroundColor = '#8B7355')}
                        >
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}