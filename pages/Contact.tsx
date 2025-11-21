import React from 'react';
import { MessageCircle, Mail, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-heading font-bold mb-12">Fale Conosco</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <a href="https://wa.me/5588988505323" target="_blank" rel="noreferrer" className="group bg-surface hover:bg-green-900/20 border border-gray-800 hover:border-green-500/50 p-8 rounded-2xl transition-all">
            <div className="flex justify-center mb-4 text-green-500 group-hover:scale-110 transition-transform">
                <MessageCircle size={48} />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-gray-400 text-sm">Falar com Alex</p>
        </a>

        <a href="mailto:ecommerceomniavirtual@gmail.com" className="group bg-surface hover:bg-blue-900/20 border border-gray-800 hover:border-blue-500/50 p-8 rounded-2xl transition-all">
             <div className="flex justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                <Mail size={48} />
            </div>
            <h3 className="text-xl font-bold mb-2">E-mail</h3>
            <p className="text-gray-400 text-sm">ecommerceomniavirtual@gmail.com</p>
        </a>

        <a href="https://www.instagram.com/alexecomm___/" target="_blank" rel="noreferrer" className="group bg-surface hover:bg-purple-900/20 border border-gray-800 hover:border-purple-500/50 p-8 rounded-2xl transition-all">
             <div className="flex justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                <Instagram size={48} />
            </div>
            <h3 className="text-xl font-bold mb-2">Instagram</h3>
            <p className="text-gray-400 text-sm">@alexecomm___</p>
        </a>
      </div>
    </div>
  );
};

export default Contact;