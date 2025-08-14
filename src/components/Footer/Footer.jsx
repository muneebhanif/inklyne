
import React from "react";
const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    <div className="md:col-span-2">
                        <h3 className="font-bold text-lg text-gray-800">inklyne.ai</h3>
                        <p className="mt-2 text-sm text-gray-600">Automated Thought Leadership</p>
                        {/* Social Icons can be added here */}
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Product</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">How it Works</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Pricing</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Features</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Company</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">About</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Blog</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Legal</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; 2025 Inklyne AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;