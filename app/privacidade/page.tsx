import React from 'react';

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-display font-bold mb-8">Política de Privacidade</h1>
      <div className="prose prose-gray max-w-none space-y-6">
        <p>A sua privacidade é importante para nós. É política do <strong>Programa+</strong> respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Programa+, e outros sites que possuímos e operamos.</p>
        
        <h2 className="text-2xl font-display font-semibold mt-8">1. Coleta de Informações</h2>
        <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.</p>
        
        <h2 className="text-2xl font-display font-semibold mt-8">2. Uso de Dados</h2>
        <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei. Nosso site utiliza autenticação do Google (Firebase Auth) para gerenciar seu progresso nos cursos de forma segura.</p>
        
        <h2 className="text-2xl font-display font-semibold mt-8">3. Cookies e AdSense</h2>
        <p>Utilizamos cookies apenas para melhorar sua experiência de navegação. O Google AdSense, como fornecedor de terceiros, utiliza cookies para exibir anúncios em nosso site. Os usuários podem desativar o uso do cookie DART visitando a Política de Privacidade da rede de conteúdo e anúncios do Google.</p>
        
        <h2 className="text-2xl font-display font-semibold mt-8">4. Links para Terceiros</h2>
        <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.</p>
        
        <h2 className="text-2xl font-display font-semibold mt-8">5. Compromisso do Usuário</h2>
        <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Programa+ oferece no site.</p>
        
        <p className="mt-12 text-sm text-gray-500 italic">Esta política é efetiva a partir de Abril de 2026.</p>
      </div>
    </main>
  );
}
