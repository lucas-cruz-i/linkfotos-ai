
export function Hero() {
  return (
    <section className="w-full space-y-8">

      {/* Título */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight tracking-tight">
        Fotos profissionais
        <br />
        para o LinkedIn
      </h1>

      {/* Descrição */}
      <p className="text-base md:text-lg text-gray-500 font-semibold max-w-xl leading-relaxed">
        Transforme qualquer foto sua em um retrato profissional
        de alta qualidade usando inteligência artificial.
        Perfeito para seu perfil do LinkedIn.
      </p>

      {/* Exemplos */}
      <div className="flex items-end gap-3 sm:gap-4 pt-4">

        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300"
          alt="Exemplo de retrato feminino"
          className="w-1/3 max-w-40 h-36 sm:h-44 object-cover rounded-2xl -rotate-2"
        />

        <img
          src="https://i.pinimg.com/1200x/0d/0e/93/0d0e939d220bf6fe27d34f2cc8d0cd95.jpg"
          alt="Exemplo de retrato masculino"
          className="w-1/3 max-w-48 h-48 sm:h-52 object-cover rounded-2xl"
        />

        <img
          src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300"
          alt="Exemplo de retrato feminino"
          className="w-1/3 max-w-40 h-36 sm:h-44 object-cover rounded-2xl rotate-2"
        />

      </div>

    </section>
  );
}
