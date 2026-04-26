'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  Code2, 
  Terminal, 
  Lightbulb, 
  Trophy, 
  CheckCircle2, 
  ArrowRight,
  ChevronRight,
  Users
} from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-xl font-display font-bold text-indigo-600">
            <span className="p-1 px-2 bg-indigo-600 text-white rounded">P+</span>
            <span className="hidden sm:inline">Programa+</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <Link href="#cursos" className="hover:text-indigo-600 transition-colors">Cursos</Link>
            <Link href="#como-funciona" className="hover:text-indigo-600 transition-colors">Como Funciona</Link>
            <Link href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors px-4 py-2">
              Entrar
            </button>
            <button className="bg-indigo-600 text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
              Começar Grátis
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-36">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-xl"
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  <span>Tutor virtual para tirar dúvidas na hora</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-display font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-8">
                  Aprenda a programar de forma <span className="text-indigo-600">inteligente.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                  Cursos com aulas claras, exercícios práticos e trilhas que acompanham o seu ritmo. Do zero ao profissional com ajuda contextual sempre que você travar.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-xl shadow-indigo-200 flex items-center justify-center">
                    Começar Agora Grátis <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                  <button className="bg-white text-gray-700 border-2 border-gray-100 px-8 py-4 rounded-xl font-bold text-lg hover:border-indigo-200 transition-all flex items-center justify-center">
                    Ver hub de guias
                  </button>
                </div>
                <div className="mt-12 flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden ring-2 ring-indigo-50">
                        <img 
                          src={`https://picsum.photos/seed/${i + 20}/100/100`} 
                          alt="Student" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm font-medium text-gray-500">
                    <span className="text-gray-900 font-bold">10.000+</span> Alunos Globais
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="hidden lg:block relative"
              >
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                  <div className="h-full w-full rounded-[22px] bg-slate-900 overflow-hidden border border-slate-700 flex flex-col">
                    <div className="h-8 bg-slate-800 border-b border-slate-700 px-4 flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-grow p-6 font-mono text-sm leading-relaxed text-indigo-300">
                      <p className="text-indigo-400 capitalize mb-4">// Bem-vindo ao Programa+</p>
                      <p><span className="text-pink-400">function</span> <span className="text-blue-400">aprender</span>(conceito) {"{"}</p>
                      <p className="ml-4 text-emerald-400">if (estudante.travado()) {"{"}</p>
                      <p className="ml-8 text-white">tutor.pedirAjuda(contexto);</p>
                      <p className="ml-4">{"}"}</p>
                      <p className="ml-4"><span className="text-pink-400">const</span> progresso = <span className="text-blue-400">praticar</span>(exercicio);</p>
                      <p className="ml-4"><span className="text-pink-400">return</span> progresso.avançar();</p>
                      <p>{"}"}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cursos */}
        <section id="cursos" className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 my-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Cursos Verificados</h2>
              <p className="text-slate-400">Trilhas completas com foco em lógica, exemplos e projetos reais.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'JavaScript para Iniciantes', desc: 'Aprenda do zero com lógica e prática.', slug: 'javascript' },
                { title: 'Python para Dados', desc: 'Linguagem simples para problemas reais.', slug: 'python' },
                { title: 'React Moderno', desc: 'Interfaces com componentização e hooks.', slug: 'react' },
                { title: 'Backend com Node.js', desc: 'Arquitetura de APIs para o mercado.', slug: 'node' },
              ].map((c, i) => (
                <div key={i} className="p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-all">
                  <h3 className="font-bold text-lg mb-2">{c.title}</h3>
                  <p className="text-sm text-slate-400 mb-4">{c.desc}</p>
                  <Link href={`/cursos/${c.slug}`} className="text-indigo-400 text-sm font-bold flex items-center group">
                    Ver detalhes <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section (SEO Magnet) */}
        <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-16">Perguntas Frequentes</h2>
          <div className="space-y-6">
            {[
              { q: 'Qual o melhor curso gratuito para aprender programação do zero?', a: 'O curso de Lógica com JavaScript é o ponto de partida ideal para quem nunca codou.' },
              { q: 'As aulas são voltadas para iniciantes absolutos?', a: 'Sim! Nossas trilhas explicam desde o que é uma variável até a construção de APIs complexas.' },
              { q: 'Esses cursos ajudam a entrar no mercado de tecnologia?', a: 'Sim, focamos em projetos reais que podem ser usados no seu portfólio para vagas explorando o mercado.' }
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl">
                <h4 className="font-bold mb-2">{faq.q}</h4>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
