
export function Examples() {
  const examples = [
    {
      title: "Estilo profissional",
      description:
        "Uma aparência natural e elegante para destacar seu perfil profissional.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT924wMqn4QMTJ4nE0mxKpyxtdHpCuXEPWey0CufchATw&s=10",
      alt: "Retrato masculino com aparência profissional",
      tag: "Perfil profissional",
    },
    {
      title: "Estilo corporativo",
      description:
        "Uma imagem sofisticada, ideal para ambientes empresariais e corporativos.",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop",
      alt: "Retrato feminino com aparência corporativa",
      tag: "Ambiente corporativo",
    },
    {
      title: "Estilo moderno",
      description:
        "Um visual contemporâneo para transmitir personalidade e confiança.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop",
      alt: "Retrato masculino com estilo moderno",
      tag: "Visual moderno",
    },
  ];

  return (
    <section
      id="exemplos"
      className="w-full bg-gray-50 py-20 px-6 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Cabeçalho da seção */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full mb-4">
            Inspiração para seu perfil
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            Exemplos de fotos profissionais
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Descubra diferentes estilos de fotos e veja como uma imagem
            profissional pode transformar a apresentação do seu perfil.
          </p>
        </div>

        {/* Cards de exemplos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example) => (
            <div
              key={example.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Imagem */}
              <div className="relative h-80 overflow-hidden bg-gray-200">
                <img
                  src={example.image}
                  alt={example.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute bottom-4 left-4 text-xs font-semibold text-white bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full">
                  {example.tag}
                </span>
              </div>

              {/* Informações */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {example.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {example.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Texto final */}
        <p className="text-center text-sm text-gray-500 mt-12">
          Encontre o estilo que combina com você e destaque seu perfil no LinkedIn.
        </p>

      </div>
    </section>
  );
}
