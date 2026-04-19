/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Download, 
  CheckCircle2, 
  Star, 
  Zap,
  ArrowRight,
  Trophy,
  Users,
  Smartphone,
  Play
} from 'lucide-react';


export default function App() {

  const features = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Brasileirão 2026",
      description: "Série A e B inclusive o Brasileirão com os times mais recentes do Brasil."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Kits Oficiais",
      description: "Uniformes de temporada 2025 de todos os clubes de futebol mundiais."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Qualquer Android",
      description: "O jogo funciona no seu celular do Android 7 ao 15 com links específicos."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Narração BR",
      description: "Sinta a emoção da narração em português brasileiro."
    }
  ];

  const plans = [
    {
      name: "BÁSICO",
      price: "R$ 5",
      description: "Pagamento único",
      features: [
        "APK + DATA + OBB (Compacto)",
        "Times Série A e B atualizado",
        "Kits atualizados 2025",
        "Narração em Português BR",
        "Tutorial Passo a Passo"
      ],
      cta: "COMPRAR - R$ 5,00",
      popular: true
    }
  ];

  const testimonials = [
    {
      name: "Daniel Silva",
      text: "Show muito bom, bem atualizadinho... 1000% aprovado! 🔥❤️",
      rating: 5
    },
    {
      name: "Wellington",
      text: "Mano deu tudo certo muito obrigado, meu sonho era jogar esse jogasso no meu celular e agora eu posso aproveitar ele! 😍⚽",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "Funciona no meu celular?",
      answer: "Sim! O jogo foi otimizado para rodar em qualquer Android, desde os mais antigos até os novos Android 12, 13, 14 e 15."
    },
    {
      question: "É seguro?",
      answer: "100% Seguro. Os arquivos são verificados e livres de qualquer tipo de malware ou vírus nos arquivos."
    }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-lime-400 selection:text-black overflow-x-hidden bg-black text-white antialiased">
      {/* Hero Header Section */}
      <section className="relative pt-20 pb-24 flex flex-col items-center text-center px-6 overflow-hidden bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-lime-900/20 via-black to-black">
        <div className="mb-10">
           <span className="inline-block px-5 py-2 bg-lime-500/10 border border-lime-500/20 rounded-full text-lime-500 text-[11px] font-black uppercase tracking-[0.25em] italic">
             LANÇAMENTO 2026 🔥
           </span>
        </div>
        
        <h1 className="font-display text-[clamp(2.5rem,12vw,6rem)] md:text-9xl italic font-black uppercase tracking-normal leading-[1.3] mb-10 translate-y-[-5%] overflow-visible">
          NOVO DFL 2026<br/>
          <span className="text-lime-500">NO SEU CELULAR</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-gray-300 font-bold italic text-base md:text-xl mb-12 leading-relaxed opacity-90">
          Cansado de links falsos e encurtadores que não funcionam? Tenha o jogo mais atualizado do Brasil agora mesmo.
        </p>
        
        <a href="#pricing" className="bg-lime-500 text-black px-14 py-6 rounded-2xl font-black text-xl md:text-3xl uppercase tracking-tight italic shadow-[0_0_50px_rgba(132,204,22,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center space-x-4 mb-12">
          <span>BAIXAR AGORA</span>
          <Download className="w-7 h-7" />
        </a>
        
        <div className="flex items-center space-x-6 text-[10px] font-black text-gray-500 uppercase tracking-widest italic opacity-60">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-lime-500 rounded-full" />
            <span>Acesso Vitalício</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-lime-500 rounded-full" />
            <span>100% Seguro</span>
          </div>
        </div>

        {/* Hero Image Container */}
        <div className="mt-20 w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(132,204,22,0.2)] border border-white/5 relative group">
          <img 
            src="https://i.ibb.co/wNY71Nzf/Pics-Art-03-21-12-00-11.jpg" 
            alt="DFL 25 Gameplay" 
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-lime-500/10 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-[clamp(2rem,8vw,4.5rem)] md:text-6xl uppercase tracking-normal italic font-black mb-6 leading-relaxed">
              O QUE VOCÊ VAI <span className="text-lime-500">RECEBER?</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-lg font-bold italic max-w-2xl mx-auto">Tudo o que você precisa para ter a melhor experiência de futebol no celular.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-white/[0.03] border border-white/5 rounded-[2rem] flex flex-col items-center text-center group hover:border-lime-500/30 transition-all duration-300"
              >
                <div className="mb-8 p-5 bg-white/5 rounded-2xl text-lime-500 group-hover:bg-lime-500 group-hover:text-black transition-all duration-300 transform group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black mb-4 uppercase italic tracking-normal">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-bold italic opacity-80">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Convince Banner */}
      <section className="py-24 md:py-32 bg-lime-500 text-black text-center px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="font-display text-[clamp(2.2rem,9vw,5.5rem)] md:text-8xl uppercase tracking-normal italic font-black mb-10 leading-relaxed">
            CHEGA DE SOFRER COM LINKS QUE NÃO FUNCIONAM!
          </h2>
          <div className="max-w-3xl mx-auto mb-14">
            <p className="text-xl md:text-3xl font-black mb-8 leading-relaxed uppercase italic tracking-normal">
              Mano, papo reto: você já tentou baixar o DFL em outros lugares e só achou vírus, anúncio infinito ou erro na pasta data?
            </p>
            <div className="space-y-6 text-lg md:text-2xl font-bold italic leading-snug">
              <p>Nós resolvemos isso. Por apenas R$ 5,00 (menos que um salgado), você recebe o link direto, sem enrolação e com tutorial simplificado.</p>
              <p>É baixar, instalar e sair jogando com o seu time do coração atualizadinho!</p>
            </div>
          </div>
          <a 
            href="https://pay.lowify.com.br/checkout?product_id=uR7yCs"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white px-12 py-6 rounded-2xl font-black uppercase tracking-tight italic text-xl md:text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-4 mx-auto"
          >
            <span>VER OFERTA ESPECIAL</span>
            <ArrowRight className="w-7 h-7" />
          </a>
        </div>
      </section>

      {/* Pricing Offer */}
      <section id="pricing" className="py-32 md:py-48 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="font-display text-[clamp(2.5rem,10vw,6rem)] md:text-9xl leading-relaxed uppercase tracking-normal italic font-black">
              ESCOLHA SUA <span className="text-lime-500">OFERTA</span>
            </h2>
          </div>

          <div className="flex justify-center max-w-4xl mx-auto px-2">
            {plans.map((plan, idx) => (
              <div 
                key={idx}
                className={`relative p-10 md:p-14 rounded-[3rem] border-2 flex flex-col transition-all max-w-md w-full ${plan.popular ? 'border-lime-500 bg-white/[0.04] shadow-[0_0_60px_rgba(132,204,22,0.15)]' : 'border-white/5 bg-white/[0.01]'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-lime-500 text-black text-[11px] font-black uppercase px-8 py-2.5 rounded-full shadow-xl tracking-[0.1em]">
                    MAIS POPULAR
                  </div>
                )}
                <div className="mb-10 flex flex-col font-black italic">
                  <span className="text-[11px] text-lime-500 uppercase tracking-[0.2em] mb-4">Acesso Premium</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-6xl md:text-7xl font-black tracking-tight">{plan.price}</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-4 uppercase tracking-wide leading-relaxed font-bold opacity-70 italic">{plan.description}</span>
                </div>
                <ul className="space-y-5 mb-12 flex-grow text-base md:text-lg font-bold text-gray-300 italic leading-relaxed">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start space-x-4">
                      <CheckCircle2 className="w-6 h-6 text-lime-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a 
                  href="https://pay.lowify.com.br/checkout?product_id=uR7yCs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-6 md:py-7 rounded-[1.5rem] font-black uppercase tracking-tight italic text-xl md:text-2xl transition-all shadow-xl active:scale-95 text-center ${plan.popular ? 'bg-lime-500 text-black hover:bg-lime-400' : 'bg-white/5 hover:bg-white/10 text-white'}`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center text-gray-500 font-bold text-[11px] uppercase tracking-[0.3em] italic opacity-50">
            🔒 Checkout 100% seguro e entrega imediata por e-mail.
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-white/[0.01] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-display text-[clamp(2.2rem,8vw,5rem)] md:text-7xl uppercase tracking-normal italic font-black mb-8 leading-relaxed">
            QUEM JÁ BAIXOU <span className="text-lime-500">APROVOU</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-xl font-bold italic mb-20 max-w-2xl mx-auto opacity-80">Veja o que a galera está falando do DFL 26 - 2025.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="p-10 md:p-14 bg-white/[0.03] rounded-[2.5rem] border border-white/5 text-left group hover:border-lime-500/20 transition-all duration-300">
                <div className="flex mb-6 text-lime-500">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current ml-1" />
                  ))}
                </div>
                <p className="italic text-gray-100 mb-10 text-xl md:text-2xl font-bold tracking-normal leading-relaxed">"{t.text}"</p>
                <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 rounded-2xl bg-lime-500/10 flex items-center justify-center border border-lime-500/20 group-hover:bg-lime-500 group-hover:text-black transition-all">
                    <Users className="w-7 h-7" />
                  </div>
                  <span className="font-black text-sm md:text-base tracking-[0.15em] uppercase italic text-gray-300">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-[clamp(2.2rem,8vw,5rem)] md:text-7xl uppercase tracking-normal italic font-black text-center mb-20 leading-relaxed">
            DÚVIDAS <span className="text-lime-500">FREQUENTES</span>
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="p-10 md:p-14 bg-white/[0.03] border border-white/5 rounded-[2.5rem] hover:border-white/10 transition-all">
                <h3 className="font-black italic uppercase tracking-tight text-xl md:text-2xl mb-6 flex items-center space-x-4">
                  <span className="w-3 h-3 bg-lime-500 rounded-full shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-lg text-gray-400 font-bold italic leading-relaxed opacity-90">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-32 md:py-48 bg-black border-t border-white/10 text-center relative overflow-hidden px-6">
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="font-display text-[clamp(2rem,10vw,6rem)] md:text-9xl uppercase tracking-normal italic font-black mb-10 leading-relaxed">
            NÃO PERCA TEMPO <br />
            <span className="text-lime-500">OFERTA POR TEMPO LIMITADO</span>
          </h2>
          <p className="text-gray-400 font-bold italic text-lg md:text-2xl mb-16 max-w-2xl mx-auto leading-relaxed opacity-80">
            Garanta sua versão agora por apenas R$ 5,00 e jogue o melhor futebol mobile de 2026.
          </p>
          <a 
            href="https://pay.lowify.com.br/checkout?product_id=uR7yCs"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-lime-500 text-black px-16 py-7 md:py-8 rounded-[2rem] font-black text-2xl md:text-4xl uppercase tracking-tight italic shadow-[0_0_60px_rgba(132,204,22,0.4)] hover:scale-105 active:scale-95 transition-all inline-block"
          >
            COMPRAR AGORA - R$ 5,00
          </a>
          
          <div className="mt-32 pt-16 border-t border-white/5">
            <p className="text-[11px] text-gray-600 font-black uppercase tracking-[0.45em] italic opacity-40">
              © 2025 DFL BRASIL. TODOS OS DIREITOS RESERVADOS.
            </p>
          </div>
        </div>
        {/* Subtle background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,_rgba(132,204,22,0.1)_0%,_transparent_50%)] pointer-events-none" />
      </section>
    </div>
  );
}
