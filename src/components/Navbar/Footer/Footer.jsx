import React from 'react';
import Container from '../container';

const Footer = () => {
    return (
        <footer className="bg-black text-white">
            <Container>
                <div className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
                        {/* Logo / Brand */}
                        <div className="flex-1">
                            <a href="#" className="text-2xl font-bold tracking-tight inline-block">
                                YourBrand
                            </a>
                            <p className="mt-3 text-sm text-gray-300 max-w-sm">
                                Short tagline or a one-liner about your site. Keep it concise and friendly.
                            </p>
                        </div>

                        {/* Links */}
                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6">
                            <div>
                                <h3 className="font-semibold mb-3">Product</h3>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li><a href="#" className="hover:text-white">Features</a></li>
                                    <li><a href="#" className="hover:text-white">Pricing</a></li>
                                    <li><a href="#" className="hover:text-white">Docs</a></li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-3">Company</h3>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li><a href="#" className="hover:text-white">About</a></li>
                                    <li><a href="#" className="hover:text-white">Careers</a></li>
                                    <li><a href="#" className="hover:text-white">Contact</a></li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-3">Help</h3>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li><a href="#" className="hover:text-white">Support</a></li>
                                    <li><a href="#" className="hover:text-white">Privacy</a></li>
                                    <li><a href="#" className="hover:text-white">Terms</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row md:items-center md:justify-center gap-4">
                        <p className="text-sm text-gray-400">
                            © <span id="year"></span> YourBrand. All rights reserved.
                        </p>

                        <div className="flex items-center gap-4">
                            {/* social icons (simple SVGs) */}
                            <a href="#" className="text-gray-300 hover:text-white" aria-label="Twitter" title="Twitter">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M22 5.92c-.64.28-1.32.48-2.04.57.73-.44 1.29-1.14 1.55-1.98-.68.4-1.44.68-2.24.83C18.7 4.3 17.5 3.8 16.2 3.8c-2.04 0-3.69 1.65-3.69 3.69 0 .29.03.57.09.84-3.07-.15-5.8-1.62-7.63-3.85-.32.55-.5 1.18-.5 1.85 0 1.28.65 2.4 1.64 3.06-.6-.02-1.16-.18-1.65-.46v.05c0 1.78 1.27 3.26 2.95 3.59-.31.08-.64.12-.98.12-.24 0-.47-.02-.7-.06.47 1.46 1.84 2.53 3.46 2.56-1.27.99-2.87 1.58-4.61 1.58-.3 0-.6-.02-.89-.05 1.65 1.06 3.6 1.67 5.7 1.67 6.83 0 10.56-5.66 10.56-10.56v-.48c.72-.52 1.34-1.17 1.83-1.91-.66.29-1.37.49-2.1.58z" />
                                </svg>
                            </a>

                            <a href="#" className="text-gray-300 hover:text-white" aria-label="GitHub" title="GitHub">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 .5C5.7.5.9 5.3.9 11.6c0 4.7 3 8.7 7.2 10.1.53.1.72-.23.72-.5v-1.77c-2.93.64-3.55-1.1-3.55-1.1-.48-1.22-1.17-1.55-1.17-1.55-.96-.66.07-.65.07-.65 1.06.08 1.62 1.09 1.62 1.09.94 1.62 2.47 1.15 3.07.88.09-.7.37-1.15.67-1.42-2.34-.27-4.8-1.17-4.8-5.2 0-1.15.41-2.09 1.08-2.83-.11-.27-.47-1.36.1-2.83 0 0 .88-.28 2.88 1.08.84-.23 1.74-.34 2.63-.34.89 0 1.79.11 2.63.34 2-.36 2.88-1.08 2.88-1.08.57 1.47.21 2.56.1 2.83.67.74 1.08 1.68 1.08 2.83 0 4.04-2.47 4.92-4.82 5.18.38.33.71.98.71 1.98v2.94c0 .27.19.6.73.5 4.22-1.45 7.2-5.39 7.2-10.1C23.1 5.3 18.3.5 12 .5z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
