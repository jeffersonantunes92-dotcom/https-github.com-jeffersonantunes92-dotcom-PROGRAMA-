import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-flex items-center space-x-2 text-2xl font-display font-bold text-indigo-600 mb-4">
              <span className="p-2 bg-indigo-600 text-white rounded-lg">P+</span>
              <span>Programa+</span>
            </Link>
            <p className="text-gray-500 max-w-sm mb-6">
              Aprenda programação de forma inteligente. Do zero ao profissional com auxílio de tutor inteligente e trilhas verificadas.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-6">Plataforma</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link href="#" className="hover:text-indigo-600 transition-colors">Cursos Gratuitos</Link></li>
              <li><Link href="#" className="hover:text-indigo-600 transition-colors">Hub de Guias</Link></li>
              <li><Link href="#" className="hover:text-indigo-600 transition-colors">Comunidade</Link></li>
              <li><Link href="#" className="hover:text-indigo-600 transition-colors">Ranking</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link href="/privacidade" className="hover:text-indigo-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="hover:text-indigo-600 transition-colors">Termos de Uso</Link></li>
              <li><Link href="#" className="hover:text-indigo-600 transition-colors">Contato</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Programa+ — Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Brasil</span>
            <span>Estude menos, aprenda mais.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
