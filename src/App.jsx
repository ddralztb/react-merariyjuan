import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Heart, ChevronLeft, ChevronRight, Music, Calendar, Gift, Play, MailOpen, Menu, X } from 'lucide-react';

// TUS IMÁGENES
import portadaImg from './assets/portada-boda.jpeg';
import fondoFloralImg from './assets/fondo-floral.png'; 
import maskFloralSvg from './assets/mask-floral.svg';

// TU MÚSICA
import musicFile from './assets/cancion.aac'; 

import car1 from './assets/car1.jpeg';
import car2 from './assets/car2.jpeg';
import car3 from './assets/car3.png';
import car4 from './assets/car4.png';
import car5 from './assets/car5.png';
import car6 from './assets/car6.png';
import car7 from './assets/car7.png';
import car8 from './assets/car-1.jpeg';

// --- UTILIDAD: FADE IN SUAVE ---
const FadeInSection = ({ children, delay = "0ms" }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const currentElement = domRef.current;
    if (currentElement) observer.observe(currentElement);
    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1500 ease-out transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 blur-0' 
          : 'opacity-0 translate-y-10 blur-sm'
      }`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
};

// --- COMPONENTE: CARRUSEL ---
const SimpleCarousel = ({ images, altTitle, heightClass = "", objectFit = "object-cover" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full h-full ${heightClass} overflow-hidden shadow-xl group bg-gray-100 flex items-center justify-center`}>
      <img 
        src={images[currentIndex]} 
        alt={`${altTitle} ${currentIndex + 1}`} 
        className={`w-full h-full ${objectFit} object-center transition-all duration-1000 ease-in-out`}
      />
      
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"><ChevronLeft size={24} /></button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"><ChevronRight size={24} /></button>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
        {images.map((_, idx) => (
          <div key={idx} className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-white w-8' : 'bg-white/50'}`} />
        ))}
      </div>
    </div>
  );
};

// --- APLICACIÓN PRINCIPAL ---
const WeddingInvitation = () => {
  
  const [isEntered, setIsEntered] = useState(false); 
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const audioRef = useRef(null);

  // DATA
  const fotosHistoria = [
    car1,
    car2,
    car3,
    car4,
    car5,
    car6,
    car7,
    car8
  ];
  const fotosCatedral = [
    "https://upload.wikimedia.org/wikipedia/commons/d/d2/Catedral_de_Morelia_vista_de_noche.jpg",
    "https://scontent.fgdl5-4.fna.fbcdn.net/v/t39.30808-6/487410810_1081534290656786_6245514384370982130_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEEGmYEH2m3zkvPssvA805zrFzTHrpMlSmsXNMeukyVKW0E-fLYzzTmvsgob7PDdkH8fmxK22lFMK3pJrwwJaFR&_nc_ohc=vzM2iImU8AcQ7kNvwEFtTBR&_nc_oc=Adk7_ab-ycAr7ZjiwPFTW8DAxIwCtAS2dikT412qmzHzoxv6HXNmPHVTkx1VAgcZA1Xu29HYWEG4MpXnH8CY2QWu&_nc_zt=23&_nc_ht=scontent.fgdl5-4.fna&_nc_gid=jiKBV0cv_lYCdI3Zvs_nzQ&oh=00_AfjXoTp1poazdoeVkjYWBYIbdoWcoozEJp1uzLWa6Y7D0g&oe=692AD953"
  ];
  const linkCatedral = "https://maps.app.goo.gl/hu7YbW8J14yxhqxT8";
  const linkHacienda = "https://maps.app.goo.gl/F87mZygBUJGbhRt6A";
  const linkLiverpool = "https://mesaderegalos.liverpool.com.mx/milistaderegalos/51676085";
  const linkWhatsapp = "https://wa.me/524433886034";

  const navItems = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Nuestra Historia', id: 'historia' },
    { name: 'Ceremonia', id: 'ceremonia' },
    { name: 'Recepción', id: 'recepcion' },
    { name: 'Vestimenta', id: 'dresscode' },
    { name: 'Regalos', id: 'regalos' },
    { name: 'RSVP', id: 'rsvp' },
  ];

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnter = () => {
    setIsEntered(true);
    setIsPlaying(true);
    if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("Error al reproducir", e));
        audioRef.current.volume = 0.5; 
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className={`
        relative font-sans selection:bg-black selection:text-white 
        h-screen w-full overflow-y-scroll snap-y snap-proximity scroll-smooth
        ${!isEntered ? 'overflow-hidden' : ''}
    `}>
      
      <audio ref={audioRef} src={musicFile} loop />

      {/* OVERLAY BIENVENIDA */}
      <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/30 backdrop-blur-xl transition-all duration-1000 ${isEntered ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="text-center animate-fade-in-up">
              <p className="tracking-[0.4em] uppercase text-sm mb-8 font-bold text-gray-800">Merari & Juan</p>
              <button onClick={handleEnter} className="group relative bg-black text-white px-10 py-4 rounded-full text-lg uppercase tracking-widest font-bold shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-4">
                  <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span></span>
                  Abrir Invitación
                  <MailOpen size={20} />
              </button>
              <p className="mt-6 text-xs text-gray-500 animate-pulse">(Toca para comenzar)</p>
          </div>
      </div>

      {/* BOTONES FLOTANTES */}
      <div className={`fixed bottom-6 left-6 z-40 transition-all duration-1000 ${isEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <button onClick={toggleMusic} className={`group relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-500 ${isPlaying ? 'bg-black/90 animate-[spin_4s_linear_infinite]' : 'bg-white/90'} border-2 border-white/40 backdrop-blur-md`}>
            {isPlaying ? <Music size={20} className="text-white" /> : <Play size={20} className="text-black ml-1" />}
        </button>
      </div>

      <div className={`fixed top-6 right-6 z-[60] transition-all duration-1000 ${isEntered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}>
        <button onClick={() => setIsMenuOpen(true)} className="bg-white/80 backdrop-blur-md text-black p-3 rounded-full shadow-xl border border-white/50 hover:bg-white transition-all"><Menu size={24} /></button>
      </div>

      {/* MENU */}
      <div className={`fixed inset-0 z-[70] bg-white/95 backdrop-blur-xl transition-transform duration-700 ease-in-out flex flex-col items-center justify-center ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-black p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"><X size={24} /></button>
          <nav className="text-center space-y-6">
              <p className="font-script text-4xl text-gray-400 mb-8">Menú</p>
              {navItems.map((item) => (
                  <div key={item.id}><button onClick={() => scrollToSection(item.id)} className="text-2xl font-serif text-gray-800 hover:text-[#D4AF37] hover:scale-110 transition-all duration-300 uppercase tracking-widest">{item.name}</button></div>
              ))}
              <div className="pt-10"><Heart size={24} className="mx-auto text-gray-300" /></div>
          </nav>
      </div>

      {/* FONDO */}
      <div className="fixed inset-0 z-[-1]" style={{ backgroundImage: `url(${fondoFloralImg})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'contrast(1.05) saturate(1.05)' }} />
      <div className="fixed inset-0 z-[-1] bg-white/40 pointer-events-none" />


      {/* --- SECCIONES --- */}
      
      {/* 1. HERO */}
      <section id="inicio" className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0" style={{ maskImage: `url(${maskFloralSvg})`, WebkitMaskImage: `url(${maskFloralSvg})`, maskSize: '90% auto', WebkitMaskSize: '90% auto', maskPosition: 'center', WebkitMaskPosition: 'center', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}>
            <div className="absolute inset-0 bg-black/40 z-10" />
            <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `url(${portadaImg})` }}><div className="w-full h-full grayscale backdrop-blur-[1px]" /></div>
        </div>
        <div className="relative z-20 text-[#FDFBF7] animate-fade-in-up flex flex-col items-center gap-2 text-center px-4">
          <h2 className="font-script text-6xl md:text-8xl text-[#e0c069] mb-4 drop-shadow-lg" style={{ lineHeight: '0.8' }}>Nuestra Boda</h2>
          <h1 className="text-4xl md:text-6xl font-serif tracking-wide uppercase font-bold mb-6 border-y border-white/20 py-4 px-6 bg-white/5 backdrop-blur-sm">Merari Lopez <span className="text-[#e0c069]">&</span> Juan Avila</h1>
          <p className="text-xl md:text-2xl uppercase tracking-[0.3em] font-light mb-2">¡Nos Casamos!</p>
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 text-lg md:text-xl mt-4 font-light text-gray-200">
            <div className="flex items-center gap-2"><Calendar size={20} className="text-[#e0c069]" /><span>16 Enero 2026</span></div>
            <span className="hidden md:block text-[#e0c069]">•</span>
            <div className="flex items-center gap-2"><MapPin size={20} className="text-[#e0c069]" /><span>Morelia, Michoacán</span></div>
          </div>
        </div>
        <div className="absolute bottom-8 z-20 animate-bounce text-white/70 flex flex-col items-center gap-2"><span className="text-[10px] uppercase tracking-widest">Desliza</span><Music size={20} /></div>
      </section>

      {/* 2. HISTORIA */}
      <section id="historia" className="min-h-screen w-full snap-start flex flex-col items-center py-0 relative bg-white/50">
        <div className="w-full h-[40vh] md:h-[50vh] relative z-0">
            <SimpleCarousel images={fotosHistoria} altTitle="Historia de Amor" objectFit="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/90 to-transparent pointer-events-none"></div>
        </div>
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-24 -mt-12">
            <FadeInSection>
                <div className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-t-3xl shadow-2xl border-t border-white/60">
                    <h2 className="text-center font-script text-6xl md:text-8xl text-black mb-10 drop-shadow-sm">Nuestra Historia</h2>
                    <div className="prose prose-lg md:prose-xl mx-auto text-gray-900 font-light leading-relaxed text-justify">
                        <p className="mb-6 relative"><span className="text-6xl float-left mr-3 font-serif text-black leading-[0.8]">N</span>uestra historia nació hace años, cuando apenas aprendíamos a descubrir el mundo entre risas, tareas y pasillos de la prepa. Éramos dos almas jóvenes que quizá no imaginaban que el destino, paciente y silencioso, ya estaba escribiendo nuestros nombres en la misma página.</p>
                        <p className="mb-6">El tiempo pasó, pero lo que es para uno siempre encuentra el camino. Y así fue como, años después, la vida nos volvió a cruzar… esta vez con la fuerza de una pasión compartida: <strong className="text-black font-semibold border-b border-black">las rodadas</strong>. El viento acariciando la piel y la libertad de los kilómetros por recorrer, nuestros caminos se unieron de una manera distinta, más profunda, más inevitable.</p>
                        <p className="mb-8">Cada rodada se convirtió en un latido, cada viaje en una confesión, y cada mirada en un hogar. Sin darnos cuenta, el amor comenzó a florecer con la suavidad de lo que es verdadero y la intensidad de lo que es eterno.</p>
                        <div className="py-8 my-8 border-y border-black/10 text-center bg-white/50 rounded-lg p-6"><p className="font-serif italic text-xl md:text-2xl text-black">"Tres años de noviazgo bastaron para reconocer lo evidente: que habíamos encontrado en el otro el destino más hermoso. Y así, con el corazón latiendo como aquella primera vez, tomamos la decisión de construir juntos un para siempre."</p></div>
                        <p>Hoy celebramos no solo un compromiso, sino la certeza de un amor que nació sin prisa, creció con fuerza y se construyó con pasión, como las mejores historias… esas que no se escriben de casualidad, sino con el alma.</p>
                    </div>
                    <div className="flex justify-center pt-12"><Heart className="text-black fill-black/5" size={40} strokeWidth={1} /></div>
                </div>
            </FadeInSection>
        </div>
      </section>

      {/* 3. CEREMONIA */}
      <section id="ceremonia" className="min-h-screen w-full snap-start flex flex-col justify-center py-20 px-6">
        <div className="max-w-6xl mx-auto w-full">
            <FadeInSection>
                <div className="flex flex-col md:flex-row items-stretch gap-8">
                <div className="w-full md:w-1/2 shadow-2xl rounded-xl border-[4px] border-white bg-white overflow-hidden min-h-[300px]">
                    <SimpleCarousel images={fotosCatedral} altTitle="Catedral Morelia" objectFit="object-contain" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center bg-white/70 backdrop-blur-md p-8 rounded-xl shadow-lg border border-white/50">
                    <div className="text-center md:text-left space-y-6">
                        <div className="inline-flex p-4 rounded-full bg-white text-black shadow-sm"><Heart size={28} strokeWidth={1.5} /></div>
                        <div><h2 className="text-5xl md:text-7xl font-script text-gray-800 mb-2 leading-tight">Ceremonia Religiosa</h2><p className="text-2xl text-black font-serif italic">6:00 PM</p></div>
                        <p className="text-gray-600 text-lg leading-relaxed">Daremos gracias a Dios y uniremos nuestras vidas en sacramento.<br/><strong>Catedral de Morelia</strong></p>
                        <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-6 mt-6">
                        <a href={linkCatedral} target="_blank" rel="noreferrer" className="inline-flex px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all text-xs uppercase tracking-widest font-bold shadow-lg items-center justify-center gap-2"><MapPin size={16} /> Ver Ubicación</a>
                        <a href={linkCatedral} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 group cursor-pointer">
                            <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 group-hover:scale-110 transition-transform duration-300"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(linkCatedral)}`} alt="QR Catedral" className="w-16 h-16"/></div>
                        </a>
                        </div>
                    </div>
                </div>
                </div>
            </FadeInSection>
        </div>
      </section>

      {/* 4. RECEPCIÓN */}
      <section id="recepcion" className="min-h-screen w-full snap-start flex flex-col justify-center py-20 px-6">
        <FadeInSection>
            <div className="w-full max-w-4xl mx-auto flex flex-col justify-center text-center items-center bg-white/70 backdrop-blur-md p-10 md:p-14 rounded-xl shadow-lg border border-white/50">
                <div className="space-y-8 w-full">
                    <div className="inline-flex p-6 rounded-full bg-white text-black shadow-md"><Music size={48} strokeWidth={1} /></div>
                    <div><h2 className="text-5xl md:text-7xl font-script text-gray-800 mb-2 leading-tight">Recepción</h2><p className="text-2xl text-black font-serif italic">7:30 PM</p></div>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">Celebremos juntos con una noche inolvidable en un lugar mágico.<br/><strong>Salón Hacienda Morelos</strong></p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-6">
                    <a href={linkHacienda} target="_blank" rel="noreferrer" className="inline-flex px-10 py-4 bg-black text-white rounded-full hover:bg-gray-800 transition-all text-sm uppercase tracking-widest font-bold shadow-lg items-center justify-center gap-2"><MapPin size={18} /> Ver Ubicación</a>
                    <a href={linkHacienda} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 group cursor-pointer">
                        <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 group-hover:scale-110 transition-transform duration-300"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(linkHacienda)}`} alt="QR Hacienda" className="w-20 h-20"/></div>
                    </a>
                    </div>
                </div>
            </div>
        </FadeInSection>
      </section>

      {/* 5. DRESS CODE */}
      <section id="dresscode" className="min-h-screen w-full snap-start flex flex-col justify-center py-20 px-6">
        <FadeInSection>
            <div className="max-w-5xl mx-auto text-center relative z-10">
                <div className="bg-white/40 backdrop-blur-lg border border-white/60 rounded-3xl p-8 md:p-16 shadow-xl">
                    <h2 className="text-6xl md:text-8xl font-script mb-4 text-black drop-shadow-sm">Código de Vestimenta</h2>
                    <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-gray-600 mb-16 font-bold">Etiqueta Rigurosa</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="group p-8 border border-black/10 rounded-2xl bg-white/50 hover:bg-white hover:shadow-xl transition-all duration-500"><div className="text-5xl mb-6 grayscale">👗</div><h3 className="text-2xl font-serif mb-2 text-black">Damas</h3><p className="font-light text-gray-700">Vestido Largo</p><p className="text-xs mt-3 uppercase tracking-wider font-bold text-black">Color Negro</p></div>
                        <div className="group p-8 border border-black/10 rounded-2xl bg-white/50 hover:bg-white hover:shadow-xl transition-all duration-500"><div className="text-5xl mb-6 grayscale">🤵</div><h3 className="text-2xl font-serif mb-2 text-black">Caballeros</h3><p className="font-light text-gray-700">Traje Formal</p><p className="text-xs mt-3 uppercase tracking-wider font-bold text-black">Color Negro</p></div>
                        <div className="group p-8 border border-black/10 rounded-2xl bg-white/50 hover:bg-white hover:shadow-xl transition-all duration-500"><div className="text-5xl mb-6 grayscale">🧒</div><h3 className="text-2xl font-serif mb-2 text-black">Niños</h3><p className="font-light text-gray-700">Formal</p><p className="text-xs mt-3 uppercase tracking-wider font-bold text-black">Color Negro</p></div>
                    </div>
                    <div className="mt-16 inline-flex flex-col md:flex-row items-center gap-6 bg-black/5 border border-black/10 px-8 py-6 rounded-full max-w-2xl mx-auto"><span className="text-4xl animate-pulse">👟</span><p className="text-sm md:text-lg italic font-serif text-gray-800">"Recuerda llevar tus tenis más cómodos para la hora del baile ♡"</p></div>
                </div>
            </div>
        </FadeInSection>
      </section>

      {/* 6. REGALOS */}
      <section id="regalos" className="min-h-screen w-full snap-start flex flex-col justify-center py-20 px-6">
        <FadeInSection>
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <div className="bg-white/60 backdrop-blur-lg border border-white/60 rounded-3xl p-10 md:p-16 shadow-2xl">
                    <div className="flex justify-center mb-6"><div className="relative"><Gift size={64} strokeWidth={1} className="text-black" /><Heart size={24} className="absolute -top-2 -right-2 text-black fill-white" /></div></div>
                    <h2 className="text-6xl md:text-8xl font-script mb-6 text-black drop-shadow-sm">Mesa de Regalos</h2>
                    <div className="prose prose-lg mx-auto text-gray-700 font-light mb-10 leading-relaxed"><p>Su presencia es nuestro mayor regalo, pero si desean tener un detalle con nosotros, ponemos a su disposición nuestra mesa de regalos en <strong>Liverpool</strong>.</p><p className="text-sm italic mt-4 text-gray-500">Evento: 51676085</p></div>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <a href={linkLiverpool} target="_blank" rel="noreferrer" className="bg-black text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold shadow-lg hover:bg-gray-800 transition-all hover:scale-105 flex items-center gap-2"><Gift size={16} /> Ver Mesa de Regalos</a>
                        <div className="flex flex-col items-center gap-2"><div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(linkLiverpool)}`} alt="QR Liverpool" className="w-24 h-24"/></div></div>
                    </div>
                </div>
            </div>
        </FadeInSection>
      </section>

      {/* 7. RSVP */}
      <section id="rsvp" className="min-h-screen w-full snap-start flex flex-col justify-center py-20 px-6">
        <FadeInSection>
            <div className="w-full max-w-2xl mx-auto space-y-8 bg-white/70 backdrop-blur-md p-12 rounded-3xl shadow-lg border border-white/50 text-center">
                <h2 className="text-6xl md:text-7xl font-script text-black drop-shadow-sm">¿Nos acompañas?</h2>
                <p className="text-gray-700 text-lg">Para nosotros es muy importante contar con tu presencia. <br />Por favor confirma tu asistencia.</p>
                {/* LINK DE WHATSAPP AQUÍ */}
                <a href={linkWhatsapp} target="_blank" rel="noreferrer" className="inline-block bg-black text-white px-12 py-5 rounded-full text-lg shadow-xl hover:bg-gray-800 hover:scale-105 transition-all duration-300 uppercase tracking-widest font-bold">Confirmar Asistencia</a>
                <div className="pt-10 text-sm text-gray-500 flex flex-col items-center gap-2"><div className="w-10 h-[1px] bg-black/20"></div><p>Con amor, Merari & Juan</p></div>
            </div>
        </FadeInSection>
      </section>

    </div>
  );
};

export default WeddingInvitation;