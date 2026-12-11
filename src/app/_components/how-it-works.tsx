
import { Upload, Sparkles, Download } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Envie sua foto",
      description:
        "Escolha uma foto sua diretamente do computador. Ela será utilizada como referência para criar sua nova imagem profissional.",
      icon: Upload,
    },
    {
      number: "02",
      title: "Deixe a IA trabalhar",
      description:
        "Nossa inteligência artificial transforma sua foto, criando uma versão com aparência profissional, mantendo suas características.",
      icon: Sparkles,
    },
    {
      number: "03",
      title: "Baixe sua nova foto",
      description:
        "Sua foto profissional estará pronta! Baixe o resultado e utilize no LinkedIn ou em outras redes profissionais.",
      icon: Download,
    },
  ];

  return (
    <section
      id="como-funciona"
      className="w-full bg-white py-20 px-6 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full mb-4">
            Simples e rápido
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            Como funciona?
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Criar sua foto profissional nunca foi tão fácil.
            São apenas três etapas para transformar sua imagem.
          </p>
        </div>

        {/* Etapas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Número da etapa */}
                <span className="absolute top-6 right-7 text-4xl font-bold text-gray-200 group-hover:text-blue-100 transition-colors">
                  {step.number}
                </span>

                {/* Ícone */}
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-7 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                {/* Conteúdo */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Texto final */}
        <div className="text-center mt-14">
          <p className="text-gray-500 text-sm">
            Tudo isso em poucos passos, sem precisar de conhecimentos em edição de imagens.
          </p>
        </div>

      </div>
    </section>
  );
}
