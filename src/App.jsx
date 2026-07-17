import React, { useState } from 'react';
// Dados fictícios para simular as artes da Cecília
const AQUARELAS = [
  {
    id: 1,
    titulo: "Flor do Cerrado",
    preco: "R$ 149,00",
    tamanho: "A4 (21x29,7cm)",
    corFundo: "bg-orange-50",
    categoria: "Flores"
  },
  {
    id: 2,
    titulo: "Quiriquiqui no Tronco",
    preco: "R$ 199,00",
    tamanho: "A3 (29,7x42cm)",
    corFundo: "bg-purple-50",
    categoria: "Aves"
  },
  {
    id: 3,
    titulo: "Ninho Oculto",
    preco: "R$ 135,00",
    tamanho: "A4 (21x29,7cm)",
    corFundo: "bg-yellow-50",
    categoria: "Aves"
  },
  {
    id: 4,
    titulo: "Canto da Manhã",
    preco: "R$ 220,00",
    tamanho: "A3 (29,7x42cm)",
    corFundo: "bg-stone-50",
    categoria: "Paisagens"
  }
];

function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const aquarelasFiltradas = AQUARELAS.filter((arte) => {
    if (categoriaAtiva === 'Todas') {
      return true; // Se for 'Todas', deixa a arte passar pro HTML
    }
    return arte.categoria === categoriaAtiva; // Só deixa passar se bater com a categoria do botão
  });
  return (
    <div className="min-h-screen bg-fundo-quiri font-sans antialiased">
      
      {/* Barra de Navegação (Header) */}
      <header className="bg-laranja-quiri px-8 py-5 shadow-md flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-white tracking-wide leading-none">
            quiriquiqui
          </h1>
          <h2 className="text-xl text-white tracking-wide">
            do campo
          </h2>
        </div>

        <nav className="hidden md:flex gap-8 text-white font-medium tracking-wider">
          <a href="#" className="hover:text-amarelo-quiri transition-colors">ATELIÊ</a>
          <a href="#" className="hover:text-amarelo-quiri transition-colors">AQUARELAS</a>
          <a href="#" className="hover:text-amarelo-quiri transition-colors">CONTATO</a>
        </nav>

        <button className="bg-amarelo-quiri text-roxo-quiri px-6 py-2 rounded-full font-bold hover:bg-white transition-colors shadow-sm">
          Carrinho (0)
        </button>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-8 py-12">
        
        {/* Título da Seção */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-roxo-quiri tracking-wide">
            Coleção Recente
          </h3>
          <p className="text-gray-500 mt-1">
            Obras originais pintadas em aquarela sobre papel 100% algodão.
          </p>
        </div>
        {/* Botões de Filtro === */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
            {['Todas', 'Aves', 'Flores', 'Paisagens'].map((categoria) => (
              <button
                key={categoria}
                onClick={() => setCategoriaAtiva(categoria)}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-colors whitespace-nowrap ${
                  categoriaAtiva === categoria
                    ? 'bg-laranja-quiri text-white shadow-md'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-laranja-quiri hover:text-laranja-quiri'
                }`}
              >
                {categoria}
              </button>
            ))}
          </div>


        {/* Grade de Produtos (Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {aquarelasFiltradas.map((arte) => (
            <div 
              key={arte.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
            >
              
              {/* Container da Imagem (Placeholder estilizado) */}
              <div className={`h-64 ${arte.corFundo} flex items-center justify-center p-6 border-b border-gray-50`}>
                <div className="text-center text-gray-400">
                  {/* Ícone representando o quadro */}
                  <span className="text-4xl block mb-2">🎨</span>
                  <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">
                    [ Imagem da Aquarela ]
                  </span>
                </div>
              </div>

              {/* Informações do Produto */}
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-laranja-quiri uppercase tracking-wider">
                  {arte.tamanho}
                </span>
                <h4 className="text-lg font-bold text-gray-800 mt-1 flex-grow">
                  {arte.titulo}
                </h4>
                
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                  <span className="text-xl font-extrabold text-gray-900">
                    {arte.preco}
                  </span>
                  <button className="border border-roxo-quiri text-roxo-quiri hover:bg-roxo-quiri hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors">
                    Ver Detalhes
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </main>

          {/* === INÍCIO DO RODAPÉ (Footer) === */}
      <footer className="bg-roxo-quiri text-white mt-16 pt-16 pb-8 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/20 pb-12">
          
          {/* Coluna 1: A Marca */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold tracking-wide leading-none mb-4">
              quiriquiqui<br/><span className="text-lg font-normal">do campo</span>
            </h2>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              Aquarelas originais e exclusivas, pintadas com alma em papel 100% algodão e inspiradas nas cores da natureza.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="flex flex-col gap-3">
            <h3 className="text-amarelo-quiri font-bold tracking-wider text-sm mb-1">EXPLORE</h3>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">Sobre o Ateliê</a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">Políticas de Envio e Prazos</a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">Cuidados com a sua Aquarela</a>
          </div>

          {/* Coluna 3: Redes e Contato */}
          <div className="flex flex-col gap-3">
            <h3 className="text-amarelo-quiri font-bold tracking-wider text-sm mb-1">CONTATO</h3>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2">
              <span>Instagram:</span> <span className="font-semibold">@quiriquiquidocampo_atelie</span>
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm">
              WhatsApp para Encomendas
            </a>
          </div>
          
        </div>

        {/* Direitos Autorais */}
        <div className="max-w-7xl mx-auto mt-8 text-center text-white/50 text-xs">
          <p>© 2026 Ateliê Quiriquiqui do Campo. Artes originais por Cecília de Oliveira Ramos.</p>
          <p className="mt-2 text-white/30">Desenvolvido com dedicação.</p>
        </div>
      </footer>
      {/* === FIM DO RODAPÉ === */}

    </div>
  );
}

export default App;