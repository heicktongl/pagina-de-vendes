
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-white">
          DESIGN<span className="text-indigo-500">PRO</span>
        </div>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium text-slate-300">
          <a href="#trabalhos" className="hover:text-indigo-400 transition-colors">Portfólio</a>
          <a href="#servicos" className="hover:text-indigo-400 transition-colors">Serviços</a>
          <a href="#processo" className="hover:text-indigo-400 transition-colors">Processo</a>
          <a href="#contato" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full transition-all shadow-lg shadow-indigo-500/20">Solicitar Orçamento</a>
        </div>
      </div>
    </nav>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0 group">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-indigo-400' : 'text-slate-200 group-hover:text-white'}`}>
          {question}
        </span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-400' : 'text-slate-500'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const App = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    { title: "Landing Pages de Alta Conversão", desc: "Desenvolvedor focado em UI/UX que não apenas desenha, mas entende de gatilhos mentais e copywriting.", icon: "⚡" },
    { title: "Design de Interface (UI/UX)", desc: "Interfaces intuitivas pensadas na jornada do usuário para reduzir o abandono de carrinhos.", icon: "🎨" },
    { title: "Sistemas Web Sob Medida", desc: "Aplicações robustas escaláveis usando as tecnologias mais modernas do mercado como React e Next.js.", icon: "💻" },
    { title: "SEO e Performance", desc: "Não adianta ser bonito se não for rápido. Carregamento em milissegundos e Google Score 90+.", icon: "🚀" }
  ];

  const portfolio = [
    { title: "Fintech App", category: "Mobile UI", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" },
    { title: "E-commerce Luxury", category: "Web Design", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800" },
    { title: "SaaS Dashboard", category: "Product Design", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
    { title: "Agency Website", category: "Branding", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyan-600 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-6 text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span className="inline-block py-1 px-4 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-bold mb-6 tracking-wide">
              DISPONÍVEL PARA PROJETOS SELECIONADOS
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tight">
              Design que <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Vende</span>, <br />
              Tecnologia que <span className="italic">Impulsiona.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
              Transformo sua ideia em uma presença digital impecável. Unindo estratégia de negócio, design de ponta e desenvolvimento de alta performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#contato" className="group relative px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg overflow-hidden transition-all hover:bg-indigo-700 shadow-2xl shadow-indigo-600/30">
                <span className="relative z-10 flex items-center gap-2">
                  Começar meu projeto
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                </span>
              </a>
              <a href="#trabalhos" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
                Ver Portfólio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10 border-y border-white/5">
        <div className="container mx-auto px-6 overflow-hidden">
          <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">Empresas que confiam no meu trabalho</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold">TECHFLOW</div>
            <div className="text-2xl font-bold">LUMINA</div>
            <div className="text-2xl font-bold">NEXUS</div>
            <div className="text-2xl font-bold">ZENITH</div>
            <div className="text-2xl font-bold">CORTEX</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm mb-4">O que eu faço</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white">Soluções digitais para quem não aceita o comum.</h3>
            </div>
            <p className="max-w-xs text-slate-500 text-sm">Especializado em criar ecossistemas digitais que convertem visitantes em clientes fiéis.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all group hover:-translate-y-2">
                <div className="text-4xl mb-6">{service.icon}</div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">{service.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="trabalhos" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Projetos em Destaque</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Uma amostra da minha paixão por detalhes, performance e estética funcional.</p>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {portfolio.map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer">
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 transform transition-transform duration-500">
                  <span className="text-indigo-400 font-bold text-xs uppercase tracking-widest block mb-2">{item.category}</span>
                  <h4 className="text-2xl font-bold text-white">{item.title}</h4>
                </div>
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500 border border-white/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors flex items-center gap-2 mx-auto">
              Ver todos os trabalhos
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
        </div>
      </section>

      {/* Proof/Testimonials Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm mb-4">Testemunhos</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-8">O sucesso dos meus clientes é o meu combustível.</h3>
              <div className="space-y-8">
                <div className="bg-white/5 p-8 rounded-3xl border-l-4 border-indigo-500">
                  <p className="text-lg text-slate-300 italic mb-6">"O redesign que o DesignPro fez para nossa plataforma aumentou nossa taxa de conversão em 42% no primeiro mês. Impressionante!"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white">RM</div>
                    <div>
                      <h5 className="font-bold text-white">Ricardo Mendes</h5>
                      <p className="text-sm text-slate-500">CEO na TechFlow Solutions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-3xl rotate-3 scale-95 opacity-20 absolute inset-0"></div>
              <div className="bg-slate-900 border border-white/10 rounded-3xl p-10 relative z-10">
                <h4 className="text-2xl font-bold text-white mb-6">Por que trabalhar comigo?</h4>
                <ul className="space-y-6">
                  {[
                    "Foco em ROI e conversão, não apenas estética.",
                    "Processo transparente com updates semanais.",
                    "Domínio das tecnologias mais rápidas do mundo.",
                    "Atendimento direto com o especialista (sem intermediários)."
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="mt-1 w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/Packages */}
      <section className="py-24 bg-indigo-600/5">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Investimento</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Planos transparentes baseados no valor que entrego para o seu negócio.</p>
        </div>
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div className="p-10 rounded-3xl bg-slate-900 border border-white/10 flex flex-col">
            <h4 className="text-xl font-bold text-white mb-2">Landing Page</h4>
            <p className="text-slate-500 text-sm mb-6">Foco total em conversão rápida.</p>
            <div className="text-4xl font-black text-white mb-8">R$ 2.490<span className="text-sm font-normal text-slate-500">/unid</span></div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="text-slate-400 text-sm flex gap-2">✓ Estratégia de Copy</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ Mobile First Design</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ Integração CRM</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ Prazo: 7-10 dias</li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-white/20 hover:bg-white/5 transition-all text-white font-bold">Solicitar</button>
          </div>
          
          <div className="p-10 rounded-3xl bg-indigo-600 relative overflow-hidden flex flex-col scale-105 shadow-2xl shadow-indigo-600/40">
            <div className="absolute top-5 right-5 bg-white text-indigo-600 text-[10px] font-black py-1 px-3 rounded-full">POPULAR</div>
            <h4 className="text-xl font-bold text-white mb-2">Site Institucional</h4>
            <p className="text-indigo-100/60 text-sm mb-6">Autoridade máxima para sua marca.</p>
            <div className="text-4xl font-black text-white mb-8">R$ 5.900<span className="text-sm font-normal text-indigo-200">/projeto</span></div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="text-white text-sm flex gap-2 font-medium">✓ Até 5 páginas otimizadas</li>
              <li className="text-white text-sm flex gap-2 font-medium">✓ SEO Estruturado</li>
              <li className="text-white text-sm flex gap-2 font-medium">✓ Blog/Gestão de Conteúdo</li>
              <li className="text-white text-sm flex gap-2 font-medium">✓ Performance Extreme</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-white text-indigo-600 hover:bg-indigo-50 transition-all font-bold">Solicitar</button>
          </div>

          <div className="p-10 rounded-3xl bg-slate-900 border border-white/10 flex flex-col">
            <h4 className="text-xl font-bold text-white mb-2">E-commerce / App</h4>
            <p className="text-slate-500 text-sm mb-6">Sua loja virtual de alto nível.</p>
            <div className="text-4xl font-black text-white mb-8">Sob Consulta</div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="text-slate-400 text-sm flex gap-2">✓ Painel Administrativo</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ Meios de Pagamento</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ UI/UX Personalizada</li>
              <li className="text-slate-400 text-sm flex gap-2">✓ Suporte Premium</li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-white/20 hover:bg-white/5 transition-all text-white font-bold">Conversar</button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white text-center mb-16">Perguntas Frequentes</h2>
          <div className="space-y-2">
            <FAQItem 
              question="Quanto tempo demora para meu site ficar pronto?" 
              answer="Projetos de Landing Pages costumam levar entre 7 a 10 dias. Sites institucionais mais complexos variam de 15 a 30 dias úteis, dependendo do volume de conteúdo." 
            />
            <FAQItem 
              question="Eu terei autonomia para editar meu site depois?" 
              answer="Sim! Entrego o site com um painel administrativo intuitivo ou ensino você a fazer as alterações básicas sem depender de um desenvolvedor para cada vírgula." 
            />
            <FAQItem 
              question="O site já vem pronto para o Google (SEO)?" 
              answer="Todos os meus projetos seguem as melhores práticas de SEO técnico: semântica correta, tags meta, sitemap, velocidade de carregamento e otimização de imagens." 
            />
            <FAQItem 
              question="Quais tecnologias você utiliza?" 
              answer="Trabalho principalmente com React, Next.js, Tailwind CSS e Framer Motion para performance extrema. Se o cliente preferir CMS, utilizo WordPress (com builders modernos) ou Webflow." 
            />
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 relative z-10 leading-tight">
              Vamos construir algo <br /> extraordinário juntos?
            </h2>
            <p className="text-indigo-100 text-lg md:text-xl max-w-xl mx-auto mb-12 relative z-10">
              Minha agenda para este mês está quase cheia. Entre em contato agora para garantir sua vaga.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative z-10">
              <a href="#" className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-xl">
                Me chame no WhatsApp
              </a>
              <div className="flex flex-col items-center">
                <span className="text-white/80 font-bold mb-1">Dúvida rápida?</span>
                <span className="text-indigo-200 text-sm">contato@designpro.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-black text-white">
            DESIGN<span className="text-indigo-500">PRO</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2024 DesignPro Digital Studio. Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
