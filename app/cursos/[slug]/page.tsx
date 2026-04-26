import React from 'react';
import Link from 'next/link';
import { ChevronLeft, Terminal, BookOpen, CheckCircle } from 'lucide-react';
import { Footer } from '@/components/Footer';

// Simulating course data that AdSense can index
const COURSE_DATA: Record<string, any> = {
  'javascript': {
    title: 'Curso Gratuito de JavaScript para Iniciantes',
    desc: 'Domine a linguagem mais popular do mundo, do absoluto zero até a manipulação do DOM e APIs modernas.',
    syllabus: [
      'Introdução à Lógica de Programação',
      'Variáveis, Tipos de Dados e Operadores',
      'Estruturas de Controle (If, Else, Switch)',
      'Laços de Repetição (While, For)',
      'Funções e Escopo',
      'Arrays e Objetos',
      'Manipulação do DOM (O que é e como usar)',
      'Consumo de APIs com Fetch'
    ],
    content: "O JavaScript é a base da web moderna. Neste curso gratuito, focamos em ensinar não apenas a sintaxe, mas o raciocínio lógico necessário para resolver problemas reais. Você aprenderá como criar inteligência para sites, validar formulários e criar interfaces interativas."
  },
  'python': {
    title: 'Curso Gratuito de Python para Ciência de Dados',
    desc: 'Aprenda a linguagem que domina o mundo da Inteligência Artificial e Ciência de Dados.',
    syllabus: [
      'Configuração do Ambiente Python',
      'Sintaxe Básica e Identação',
      'Tipos de Dados Dinâmicos',
      'Manipulação de Strings e Listas',
      'Dicionários e Sets',
      'Tratamento de Exceções',
      'Introdução ao Pandas e NumPy',
      'Visualização de Dados Básica'
    ],
    content: "Python é conhecido por sua legibilidade e poder. Este guia completo leva você desde os primeiros passos até a manipulação de grandes volumes de dados. Ideal para quem quer entrar em IA, Automação ou Data Science."
  }
};

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = COURSE_DATA[slug] || COURSE_DATA['javascript'];

  return (
    <div className="flex flex-col min-h-screen">
      <nav className="border-b border-gray-100 py-4 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center text-indigo-600 font-bold">
            <ChevronLeft className="w-5 h-5 mr-1" /> Voltar
          </Link>
          <span className="font-display font-bold text-gray-900">Programa+</span>
          <div className="w-10"></div>
        </div>
      </nav>

      <main className="flex-grow py-16">
        <article className="max-w-4xl mx-auto px-6">
          <header className="mb-12">
            <div className="inline-block px-3 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-bold mb-4">
              CURSO GRATUITO
            </div>
            <h1 className="text-4xl lg:text-5xl font-display font-extrabold mb-6 leading-tight">
              {course.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {course.desc}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-2xl font-display font-bold mb-6 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-indigo-600" /> Sobre este curso
                </h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {course.content}
                </p>
                <div className="bg-amber-50 border-l-4 border-amber-400 p-4 text-amber-900 text-sm italic">
                  "O segredo de aprender a programar não é decorar código, mas sim entender como as máquinas processam informações."
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-display font-bold mb-8 flex items-center">
                  <Terminal className="w-6 h-6 mr-3 text-indigo-600" /> Grade Curricular
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.syllabus.map((item: string, i: number) => (
                    <div key={i} className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors">
                      <CheckCircle className="w-5 h-5 mr-3 text-green-500 shrink-0" />
                      <span className="text-sm font-medium text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="md:col-span-1">
              <div className="sticky top-24 bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
                <h4 className="font-display font-bold text-xl mb-4">Comece agora!</h4>
                <p className="text-indigo-100 text-sm mb-8">
                  Acesse aulas em texto, exercícios interativos e conte com nosso tutor virtual.
                </p>
                <button className="w-full bg-white text-indigo-600 py-4 rounded-xl font-bold flex items-center justify-center hover:bg-gray-50 transition-colors">
                  Entrar com Google
                </button>
                <p className="text-center text-[10px] text-indigo-300 mt-4">
                  Ao entrar, você concorda com nossos Termos de Uso.
                </p>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
