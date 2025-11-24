'use client';

import { useState } from 'react';
import { WhatsAppButton } from '@/components/whatsapp-button';

export default function Home() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    telefono: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://strategia-n8n.bew8ba.easypanel.host/webhook/f1ec2445-2df6-4c6d-8fdf-a522bc7824a2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Error al enviar el formulario');
      }

      setSubmitStatus('success');
      setFormData({ nombre: '', email: '', empresa: '', telefono: '', mensaje: '' });

      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-widest text-gray-900">
            AP COATINGS
          </div>
          <ul className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wider text-gray-700">
            <li><a href="#inicio" className="hover:text-gray-900 transition-colors">Inicio</a></li>
            <li><a href="#nosotros" className="hover:text-gray-900 transition-colors">Nosotros</a></li>
            <li><a href="#soluciones" className="hover:text-gray-900 transition-colors">Soluciones</a></li>
            <li><a href="#especialidades" className="hover:text-gray-900 transition-colors">Especialidades</a></li>
            <li><a href="#certificacion" className="hover:text-gray-900 transition-colors">Certificación</a></li>
            <li><a href="#contacto" className="hover:text-gray-900 transition-colors">Contacto</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-100 via-gray-50 to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.03)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            EL ACABADO PERFECTO
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Soluciones de Alto Rendimiento Industrial para Fabricantes Exigentes<br />
            Especialistas en Madera, Metal y Plástico
          </p>
          <a
            href="#soluciones"
            className="inline-block px-12 py-5 bg-gray-900 text-white font-bold uppercase tracking-widest rounded-full hover:bg-gray-800 hover:scale-105 hover:shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-600">
            Explorar Portafolio Técnico
          </a>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section id="nosotros" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
            Quiénes Somos
          </h2>
          <p className="text-xl text-gray-600">
            Más de 25 años liderando la distribución B2B de recubrimientos industriales
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1299d155-271b-4ed5-a9e7-47b415579eeb/generated_images/modern-industrial-coatings-manufacturing-da54cb97-20251111123851.jpg"
              alt="Laboratorio AP Coatings"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 to-gray-900/10 group-hover:opacity-0 transition-opacity duration-500" />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Experiencia Especializada
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              En AP Coatings combinamos décadas de experiencia en recubrimientos con una logística de distribución fraccionada que optimiza los procesos de producción de nuestros socios industriales.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Nuestro compromiso con la excelencia técnica nos ha posicionado como referente en el suministro especializado de lacas y barnices para los sectores más exigentes.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Trabajamos exclusivamente en el canal B2B, ofreciendo asesoramiento técnico personalizado y soluciones Just-in-Time que maximizan la eficiencia operativa.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="text-center p-10 bg-gray-50 rounded-2xl hover:-translate-y-4 transition-all duration-300 shadow-lg hover:shadow-2xl border border-gray-200">
            <div className="text-6xl font-black text-gray-900 mb-3">
              25+
            </div>
            <div className="text-sm uppercase tracking-wider text-gray-600 font-semibold">
              Años de Experiencia
            </div>
          </div>
          <div className="text-center p-10 bg-gray-50 rounded-2xl hover:-translate-y-4 transition-all duration-300 shadow-lg hover:shadow-2xl border border-gray-200">
            <div className="text-6xl font-black text-gray-900 mb-3">
              500+
            </div>
            <div className="text-sm uppercase tracking-wider text-gray-600 font-semibold">
              Clientes B2B
            </div>
          </div>
        </div>
      </section>

      {/* Soluciones Industriales */}
      <section id="soluciones" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
            Soluciones Industriales
          </h2>
          <p className="text-xl text-gray-600">
            Tecnología de vanguardia para cada aplicación
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="relative h-[550px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1299d155-271b-4ed5-a9e7-47b415579eeb/generated_images/industrial-powder-coating-application-pr-79160e26-20251111123851.jpg"
              alt="Recubrimientos en Polvo"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 to-transparent group-hover:from-gray-800/95 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-8 group-hover:-translate-y-6 transition-transform duration-500">
              <h3 className="text-3xl font-bold text-white mb-3">Recubrimientos en Polvo</h3>
              <p className="text-white/95 mb-4 leading-relaxed">
                Soluciones de alta resistencia para aplicaciones industriales que requieren máxima durabilidad y protección.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Alta Durabilidad</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Resistente al Fuego</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Protección Extrema</span>
              </div>
            </div>
          </div>

          <div className="relative h-[550px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1299d155-271b-4ed5-a9e7-47b415579eeb/generated_images/beautiful-wood-furniture-with-perfect-gl-356265a9-20251111123846.jpg"
              alt="Acabados para Madera"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 to-transparent group-hover:from-gray-800/95 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-8 group-hover:-translate-y-6 transition-transform duration-500">
              <h3 className="text-3xl font-bold text-white mb-3">Acabados para Madera</h3>
              <p className="text-white/95 mb-4 leading-relaxed">
                Gama completa de barnices ecológicos base agua con máxima durabilidad para interior y exterior.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Larga Vida Útil</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Ecológico</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">No Amarillea</span>
              </div>
            </div>
          </div>

          <div className="relative h-[550px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1299d155-271b-4ed5-a9e7-47b415579eeb/generated_images/high-performance-industrial-metal-coatin-476265e1-20251111123851.jpg"
              alt="Pinturas Alto Rendimiento"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 to-transparent group-hover:from-gray-800/95 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-8 group-hover:-translate-y-6 transition-transform duration-500">
              <h3 className="text-3xl font-bold text-white mb-3">Pinturas Alto Rendimiento</h3>
              <p className="text-white/95 mb-4 leading-relaxed">
                Sistemas profesionales de Poliuretano, Acrílicos y Epoxis con máxima protección y acabado superior.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Resistente al Desgaste</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Máxima Protección</span>
                <span className="px-4 py-2 bg-white/90 text-gray-900 text-xs uppercase tracking-wide rounded-full font-semibold">Excelente Adherencia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#contacto"
            className="inline-block px-12 py-5 bg-gray-900 text-white font-bold uppercase tracking-widest rounded-full hover:bg-gray-800 hover:scale-105 hover:shadow-2xl transition-all duration-300">
            Solicitar Fichas Técnicas
          </a>
        </div>
      </section>

      {/* Especialidades Técnicas */}
      <section id="especialidades" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
              Especialidades Técnicas
            </h2>
            <p className="text-xl text-gray-600">
              Experiencia profunda en aplicaciones críticas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl hover:-translate-y-6 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 hover:border-gray-400">
              <div className="text-6xl mb-6 grayscale hover:grayscale-0 transition-all duration-500">🔬</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Recubrimiento de Plástico
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Adherencia perfecta en PP, ABS, PC y otros polímeros técnicos. Tecnología de anclaje molecular avanzada que garantiza durabilidad excepcional.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl hover:-translate-y-6 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 hover:border-gray-400">
              <div className="text-6xl mb-6 grayscale hover:grayscale-0 transition-all duration-500">⚙️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Recubrimiento de Metal
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Soluciones anticorrosivas y estéticas de alto rendimiento. Protección garantizada en ambientes C5-M y marinos más exigentes.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl hover:-translate-y-6 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 hover:border-gray-400">
              <div className="text-6xl mb-6 grayscale hover:grayscale-0 transition-all duration-500">🌲</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Acabados de Madera
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Barnices al agua de última generación para mueble, parqué y exterior. Máxima transparencia, resistencia UV y durabilidad extrema.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* I+D y Certificación */}
      <section id="certificacion" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
            Calidad y Sostenibilidad
          </h2>
          <p className="text-xl text-gray-600">
            Productos certificados de fabricantes líderes mundiales
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="relative h-[300px] bg-gray-50 border-2 border-gray-300 rounded-2xl overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-400 group hover:border-gray-400">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-600" />
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-6">✓</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Fabricantes Certificados
              </h4>
              <p className="text-gray-600">ISO 9001 y ISO 14001</p>
            </div>
          </div>

          <div className="relative h-[300px] bg-gray-50 border-2 border-gray-300 rounded-2xl overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-400 group hover:border-gray-400">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-600" />
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-6">🔒</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Trazabilidad Total
              </h4>
              <p className="text-gray-600">Control de Lote Completo</p>
            </div>
          </div>

          <div className="relative h-[300px] bg-gray-50 border-2 border-gray-300 rounded-2xl overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-400 group hover:border-gray-400">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-600" />
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-6">🌍</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Sostenibilidad
              </h4>
              <p className="text-gray-600">Productos Bajo VOC</p>
            </div>
          </div>
        </div>

        <div className="p-12 bg-gray-50 border-2 border-gray-300 rounded-3xl mb-12">
          <h3 className="text-3xl font-black text-gray-900 mb-6 text-center">
            Cumplimiento Normativo Integral
          </h3>
          <p className="text-gray-600 leading-relaxed text-lg text-center max-w-4xl mx-auto mb-8">
            Todos nuestros fabricantes asociados cuentan con certificaciones ISO 9001 e ISO 14001, garantizando el cumplimiento estricto de la normativa vigente en cada fase del ciclo de vida del producto:
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="flex gap-4 items-start p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-3xl">🏭</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Fabricación Certificada</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Procesos de manufactura bajo normativas ISO 9001, REACH y CLP. Control de calidad en origen y cumplimiento de estándares europeos de seguridad industrial.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-3xl">🚚</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Distribución Segura</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Logística conforme ADR para transporte de mercancías peligrosas. Cadena de custodia documentada y almacenamiento según normativa SEVESO.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-3xl">📋</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Gestión con Cliente</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Fichas de Datos de Seguridad (FDS) actualizadas. Asesoramiento técnico en cumplimiento de normativa laboral, EPIs y protocolos de aplicación segura.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-3xl">♻️</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Gestión de Residuos</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Conformidad con la Ley 7/2022 de residuos y responsabilidad ampliada del productor. Soporte en gestión de envases y residuos peligrosos con gestores autorizados.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-12 bg-gray-50 border-2 border-gray-300 rounded-3xl">
          <h3 className="text-3xl font-black text-gray-900 mb-6 text-center">
            Acuerdos de Distribución Exclusiva
          </h3>
          <p className="text-gray-600 leading-relaxed text-lg text-center max-w-4xl mx-auto">
            Colaboramos con los principales fabricantes mundiales de recubrimientos industriales, todos ellos con certificaciones ISO 9001 e ISO 14001, garantizando acceso directo a las tecnologías más avanzadas y productos de máxima calidad certificada del mercado global.
          </p>
        </div>
      </section>

      {/* Por Qué Elegirnos */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
              Por Qué Elegirnos
            </h2>
            <p className="text-xl text-gray-600">
              Ventajas competitivas B2B que marcan la diferencia
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-6 p-8 bg-white rounded-2xl border-l-4 border-gray-900 hover:translate-x-4 hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl">🎯</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">
                  Soporte Técnico Especializado
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Equipo de expertos especializados disponible para asesoramiento en formulación y aplicación. Resolvemos tus desafíos técnicos más complejos.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-8 bg-white rounded-2xl border-l-4 border-gray-900 hover:translate-x-4 hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl">🚚</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">
                  Entrega Garantizada
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Logística optimizada para el Just-in-Time industrial. Puntualidad y eficiencia en cada envío para no interrumpir tu producción.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-8 bg-white rounded-2xl border-l-4 border-gray-900 hover:translate-x-4 hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl">📊</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">
                  Portafolio Especializado
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Líderes en acabados para Plástico, Metal y Madera. Soluciones específicas diseñadas para cada industria y aplicación.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-8 bg-white rounded-2xl border-l-4 border-gray-900 hover:translate-x-4 hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl">🎓</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">
                  Seguimiento y Tutoría
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Acompañamiento personalizado y seguimiento continuo para optimizar el uso de productos y maximizar tus resultados operativos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
            Solicitar Información
          </h2>
          <p className="text-xl text-gray-600">
            Nuestro equipo técnico responderá en menos de 24 horas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Información de Contacto */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Contacto B2B Directo
            </h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 flex items-center justify-center bg-gray-900 text-white rounded-xl text-2xl flex-shrink-0">
                  ✉
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Email Comercial</h4>
                  <p className="text-gray-600 text-lg">abadpinturas@abadpinturas.com</p>
                  <p className="text-gray-500 text-sm mt-1">Respuesta en menos de 24h</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 flex items-center justify-center bg-gray-900 text-white rounded-xl text-2xl flex-shrink-0">
                  📞
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Teléfono</h4>
                  <p className="text-gray-600 text-lg">+34 96 552 06 76</p>
                  <p className="text-gray-500 text-sm mt-1">Lunes-Jueves: 9:00-13:30 / 16:00-19:00</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 flex items-center justify-center bg-gray-900 text-white rounded-xl text-2xl flex-shrink-0">
                  🏢
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Atención B2B</h4>
                  <p className="text-gray-600 text-lg">Soporte técnico especializado</p>
                  <p className="text-gray-500 text-sm mt-1">Asesoramiento personalizado</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border-2 border-gray-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                ¿Necesitas Fichas Técnicas?
              </h4>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Solicita documentación técnica completa, especificaciones de producto y asesoramiento para tu proyecto.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-900 rounded-full"></span>
                  Fichas de Datos de Seguridad (FDS)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-900 rounded-full"></span>
                  Especificaciones técnicas detalladas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-900 rounded-full"></span>
                  Guías de aplicación
                </li>
              </ul>
            </div>
          </div>

          {/* Formulario */}
          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">
                  Email corporativo *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                  placeholder="tu@empresa.com"
                />
              </div>

              <div>
                <label htmlFor="empresa" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">
                  Empresa *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                  placeholder="Nombre de tu empresa"
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300"
                  placeholder="+34 XXX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">
                  Mensaje / Consulta *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-gray-900 focus:bg-white focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Describe tu proyecto o necesidad específica..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                  <p className="text-green-800 font-semibold text-center">
                    ✓ Mensaje enviado correctamente. Te contactaremos pronto.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gray-900 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-gray-800 hover:scale-105 hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
                {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
              </button>

              <p className="text-center text-sm text-gray-500">
                * Campos obligatorios
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="text-2xl font-bold uppercase tracking-widest mb-6">AP Coatings</h4>
              <p className="text-gray-400 leading-relaxed mb-6">
                El acabado perfecto. Distribución estratégica de recubrimientos industriales de alta tecnología para el mercado B2B.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 border-2 border-gray-700 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300">in</a>
                <a href="#" className="w-12 h-12 flex items-center justify-center bg-gray-800 border-2 border-gray-700 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300">✉</a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold uppercase tracking-wider mb-6">Contacto B2B</h4>
              <p className="mb-4 text-gray-400"><strong className="text-white">Email:</strong><br />abadpinturas@abadpinturas.com</p>
              <p className="mb-4 text-gray-400"><strong className="text-white">Teléfono:</strong><br />+34 96 552 06 76</p>
              <p className="text-gray-400"><strong className="text-white">Horario:</strong><br />Lunes-Jueves: 9:00-13:30 / 16:00-19:00</p>
            </div>

            <div>
              <h4 className="text-xl font-bold uppercase tracking-wider mb-6">Navegación</h4>
              <a href="#nosotros" className="block mb-3 text-gray-400 hover:text-white transition-colors">Quiénes Somos</a>
              <a href="#soluciones" className="block mb-3 text-gray-400 hover:text-white transition-colors">Soluciones Industriales</a>
              <a href="#especialidades" className="block mb-3 text-gray-400 hover:text-white transition-colors">Especialidades</a>
              <a href="#certificacion" className="block mb-3 text-gray-400 hover:text-white transition-colors">Certificaciones</a>
            </div>

            <div>
              <h4 className="text-xl font-bold uppercase tracking-wider mb-6">Legal</h4>
              <a href="#" className="block mb-3 text-gray-400 hover:text-white transition-colors">Aviso Legal</a>
              <a href="#" className="block mb-3 text-gray-400 hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="block mb-3 text-gray-400 hover:text-white transition-colors">Cookies</a>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-gray-400">© 2024 AP Coatings. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}