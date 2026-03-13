/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Calendar, 
  CheckCircle2, 
  GraduationCap, 
  Brain, 
  Users, 
  Search, 
  BookOpen, 
  PenTool, 
  Target, 
  Heart, 
  Phone, 
  Mail, 
  MapPin,
  ChevronRight,
  Star,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants ---
// Using the specific photo provided by the user via Imgur
const DOCTOR_HERO_IMAGE = "https://i.imgur.com/AHHSv4w.png"; 
const DOCTOR_ABOUT_IMAGE = "https://i.imgur.com/AHHSv4w.png"; 

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Atuação', href: '#atuacao' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 apple-shadow' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-semibold tracking-tight text-brand-green-dark"
        >
          Maria Karina
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-brand-green-dark transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5511933173241" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-brand-green-dark text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all apple-shadow"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/5511933173241" 
                className="bg-brand-green-dark text-white px-6 py-4 rounded-xl text-center font-medium"
              >
                Agendar Atendimento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-beige/30">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green/20 -skew-x-12 translate-x-1/4 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-green text-brand-green-dark text-xs font-semibold uppercase tracking-widest mb-6">
            Pedagogia Especializada
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-semibold leading-[1.1] mb-6 text-gray-900">
            Maria Karina <br />
            <span className="text-brand-green-dark italic">da Silva</span>
          </h1>
          <p className="text-xl text-gray-600 font-serif italic mb-4">
            Pedagoga especialista em desenvolvimento e dificuldades de aprendizagem.
          </p>
          <p className="text-lg text-gray-500 leading-relaxed max-w-lg mb-10">
            Atendimento dedicado para ajudar crianças e famílias a superarem desafios no processo de aprendizagem, promovendo desenvolvimento educacional e emocional.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/5511933173241" 
              className="flex items-center justify-center gap-2 bg-brand-green-dark text-white px-8 py-4 rounded-full font-medium hover-lift apple-shadow"
            >
              <Calendar size={18} />
              Agendar atendimento
            </a>
            <a 
              href="https://wa.me/5511933173241" 
              className="flex items-center justify-center gap-2 bg-white text-brand-green-dark border border-brand-green-dark/20 px-8 py-4 rounded-full font-medium hover-lift apple-shadow"
            >
              <MessageCircle size={18} />
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden apple-shadow border-[12px] border-white">
            <img 
              src={DOCTOR_HERO_IMAGE} 
              alt="Maria Karina da Silva" 
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-green rounded-full -z-10 blur-2xl opacity-60" />
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-beige rounded-full -z-10 blur-3xl opacity-80" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-gray-900">
              Sobre Maria Karina <br />
              <span className="text-brand-green-dark italic">da Silva</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Maria Karina da Silva é pedagoga dedicada ao desenvolvimento educacional infantil e ao acompanhamento de crianças que apresentam dificuldades no processo de aprendizagem.
              </p>
              <p>
                Com uma abordagem humanizada, busca compreender as necessidades individuais de cada criança, oferecendo orientação especializada para promover evolução acadêmica e emocional.
              </p>
              <p>
                Seu trabalho é focado em apoiar famílias e estudantes através de avaliações pedagógicas, acompanhamento educacional e estratégias personalizadas de aprendizagem.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-brand-beige/50 border border-brand-beige">
                <div className="text-brand-green-dark font-serif text-3xl mb-1">10+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Anos de Experiência</div>
              </div>
              <div className="p-4 rounded-2xl bg-brand-green/30 border border-brand-green">
                <div className="text-brand-green-dark font-serif text-3xl mb-1">500+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Famílias Atendidas</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative p-4">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-brand-beige apple-shadow">
                <img 
                  src={DOCTOR_ABOUT_IMAGE} 
                  alt="Maria Karina" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Circular Text Decor or Shape */}
              <div className="absolute inset-0 border-2 border-dashed border-brand-green-dark/20 rounded-full scale-110 animate-[spin_20s_linear_infinite]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Avaliação pedagógica",
      desc: "Diagnóstico preciso de dificuldades de aprendizagem para traçar o melhor caminho.",
      icon: <Search className="text-brand-green-dark" size={32} />
    },
    {
      title: "Intervenção educacional",
      desc: "Acompanhamento personalizado para melhorar o desempenho escolar e a autoconfiança.",
      icon: <PenTool className="text-brand-green-dark" size={32} />
    },
    {
      title: "Orientação para pais",
      desc: "Suporte e orientação estratégica para famílias lidarem com desafios educacionais diários.",
      icon: <Users className="text-brand-green-dark" size={32} />
    },
    {
      title: "Desenvolvimento cognitivo",
      desc: "Estratégias para estimular concentração, leitura, escrita e o prazer em aprender.",
      icon: <Brain className="text-brand-green-dark" size={32} />
    }
  ];

  return (
    <section id="atuacao" className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Áreas de Atuação</h2>
          <p className="text-gray-500 text-lg">
            Oferecemos um suporte completo e especializado para garantir o desenvolvimento pleno de cada estudante.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[2rem] apple-shadow hover-lift border border-white"
            >
              <div className="w-16 h-16 bg-brand-green rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProblemsSection = () => {
  const problems = [
    "Dificuldades na leitura",
    "Dificuldades na escrita",
    "Problemas de concentração",
    "Baixo rendimento escolar",
    "Dificuldades de aprendizagem",
    "Apoio pedagógico individual"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-green-dark rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">
                Problemas que podem <br />
                <span className="italic opacity-80">ser trabalhados</span>
              </h2>
              <p className="text-brand-green/80 text-lg mb-8">
                Identificamos a raiz do desafio para transformar a relação da criança com o conhecimento.
              </p>
              <a 
                href="https://wa.me/5511933173241" 
                className="inline-flex items-center gap-2 bg-white text-brand-green-dark px-8 py-4 rounded-full font-medium hover:bg-brand-green transition-colors"
              >
                Solicitar avaliação
                <ChevronRight size={18} />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {problems.map((problem, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-brand-green" />
                  </div>
                  <span className="text-lg font-medium">{problem}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Differentials = () => {
  const diffs = [
    { title: "Atendimento humanizado", desc: "Acolhimento real para a criança e sua família." },
    { title: "Acompanhamento individualizado", desc: "Cada plano é único, como cada criança." },
    { title: "Ambiente acolhedor", desc: "Espaço planejado para o conforto e foco." },
    { title: "Foco no desenvolvimento integral", desc: "Olhar para o cognitivo e o emocional." },
    { title: "Metodologias atualizadas", desc: "Práticas baseadas em evidências pedagógicas." }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-brand-beige/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Diferenciais do Atendimento</h2>
            <p className="text-gray-500 text-lg mb-8">
              Por que escolher o acompanhamento de Maria Karina? Nosso compromisso vai além do ensino.
            </p>
            <div className="w-20 h-1 bg-brand-green-dark" />
          </div>

          <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
            {diffs.map((diff, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group"
              >
                <h3 className="text-xl font-serif font-semibold mb-2 group-hover:text-brand-green-dark transition-colors">
                  {diff.title}
                </h3>
                <p className="text-gray-500">{diff.desc}</p>
                <div className="mt-4 h-px bg-gray-200 w-full group-hover:bg-brand-green-dark transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ana Paula Mendes",
      role: "Mãe do Lucas (8 anos)",
      text: "A Maria Karina transformou a vida escolar do meu filho. Ele tinha muita dificuldade na leitura e hoje lê com prazer. O carinho dela é contagiante.",
      rating: 5
    },
    {
      name: "Ricardo Oliveira",
      role: "Pai da Sofia (10 anos)",
      text: "Excelente profissional. O diagnóstico foi preciso e o acompanhamento fez a Sofia recuperar a confiança que tinha perdido nas aulas de matemática.",
      rating: 5
    },
    {
      name: "Juliana Costa",
      role: "Mãe da Beatriz (7 anos)",
      text: "O ambiente é maravilhoso e a abordagem humanizada faz toda a diferença. Minha filha adora as sessões e evoluiu muito na concentração.",
      rating: 5
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">O que dizem as famílias</h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#5A6B5A" className="text-brand-green-dark" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] bg-brand-gray border border-gray-100 relative"
            >
              <div className="absolute top-8 right-10 text-brand-green-dark/10">
                <Star size={60} fill="currentColor" />
              </div>
              <p className="text-gray-600 italic mb-8 relative z-10">"{t.text}"</p>
              <div>
                <h4 className="font-semibold text-gray-900">{t.name}</h4>
                <p className="text-sm text-brand-green-dark font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-brand-beige/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] apple-shadow overflow-hidden grid md:grid-cols-2">
          <div className="p-12 md:p-20">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-gray-900">Agende um atendimento</h2>
            <p className="text-gray-500 text-lg mb-12">
              Estamos prontos para ouvir você e entender como podemos ajudar no desenvolvimento do seu filho.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-green flex items-center justify-center text-brand-green-dark">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Telefone</p>
                  <p className="text-xl font-medium">(11) 93317-3241</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-green flex items-center justify-center text-brand-green-dark">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">E-mail</p>
                  <p className="text-xl font-medium">marialagoarima@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-green flex items-center justify-center text-brand-green-dark">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Localização</p>
                  <p className="text-xl font-medium">São Paulo, SP (Atendimento Presencial e Online)</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="https://wa.me/5511933173241" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-brand-green-dark text-white py-5 rounded-2xl font-semibold text-lg hover-lift apple-shadow"
              >
                <MessageCircle size={24} />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="hidden md:block relative">
            <img 
              src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=800" 
              alt="Ambiente de atendimento" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-green-dark/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="text-3xl font-serif font-semibold text-brand-green-dark mb-6">Maria Karina</div>
            <p className="text-gray-500 max-w-sm text-lg leading-relaxed">
              Transformando desafios em oportunidades de aprendizagem através de um olhar humanizado e especializado.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Navegação</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#home" className="hover:text-brand-green-dark transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-brand-green-dark transition-colors">Sobre</a></li>
              <li><a href="#atuacao" className="hover:text-brand-green-dark transition-colors">Atuação</a></li>
              <li><a href="#contato" className="hover:text-brand-green-dark transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Contato</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-center gap-2"><Phone size={16} /> (11) 93317-3241</li>
              <li className="flex items-center gap-2"><Mail size={16} /> marialagoarima@gmail.com</li>
              <li className="mt-6">
                <a 
                  href="https://wa.me/5511933173241" 
                  className="inline-flex items-center gap-2 text-brand-green-dark font-semibold border-b-2 border-brand-green-dark/20 pb-1 hover:border-brand-green-dark transition-all"
                >
                  WhatsApp <MessageCircle size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Maria Karina da Silva. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-brand-green-dark font-serif italic text-sm">
            <Heart size={14} fill="currentColor" /> Transformando vidas através da educação
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-brand-green selection:text-brand-green-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <ProblemsSection />
        <Differentials />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/5511933173241"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}
