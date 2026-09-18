"use client";

import React, { useState } from "react";
import {
  Users,
  ShieldAlert,
  Scale,
  HeartHandshake,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Lock,
  Baby,
  FileSpreadsheet,
  AlertTriangle,
} from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"all" | "familia" | "criminal" | "complexas">("all");

  const services = [
    {
      category: "familia",
      categoryName: "Direito de Família",
      title: "Guarda de Filhos e Regulamentação de Convivência",
      desc: "Defesa técnica para estabelecimento de guarda (compartilhada ou unilateral) e fixação de plano de convivência equilibrado, sempre priorizando a estabilidade emocional da criança.",
      items: [
        "Ação de Guarda e Modificação de Guarda",
        "Regulamentação e Cumprimento de Visitas",
        "Impedimento de Alienação Parental",
        "Autorização para Viagens e Mudanças de Cidade",
      ],
      icon: Users,
      whatsappMsg: "Olá, Dra. Natacha. Gostaria de uma consultoria sobre Guarda e Convivência dos meus filhos.",
    },
    {
      category: "criminal",
      categoryName: "Proteção Criminal Infantil (DEPCA)",
      title: "Atuação Perante a DEPCA e Defesa da Criança",
      desc: "Acompanhamento rigoroso em inquéritos e procedimentos na Delegacia Especializada em Proteção à Criança e ao Adolescente, atuando na proteção contra abusos, violência ou falsas imputações.",
      items: [
        "Acompanhamento em Delegacias Especializadas (DEPCA)",
        "Medidas Protetivas de Urgência para Menores",
        "Defesa contra Negligência e Maus-tratos",
        "Assistência à Acusação ou Defesa Técnica Especializada",
      ],
      icon: ShieldAlert,
      whatsappMsg: "Olá, Dra. Natacha. Preciso de auxílio urgente com um caso perante a DEPCA / Proteção da Criança.",
    },
    {
      category: "familia",
      categoryName: "Direito de Família",
      title: "Pensão Alimentícia (Fixação, Revisão e Cobrança)",
      desc: "Garantia do sustento justo e digno para os filhos através de fixação de alimentos adequados, revisão por alteração financeira ou execução rigorosa em caso de inadimplência.",
      items: [
        "Ação Revisional e Exoneratória de Pensão",
        "Execução de Alimentos (com risco de prisão ou penhora)",
        "Fixação de Pensão Gravídica",
        "Prestação de Contas de Pensão Alimentícia",
      ],
      icon: FileSpreadsheet,
      whatsappMsg: "Olá, Dra. Natacha. Preciso de assessoria jurídica sobre Pensão Alimentícia.",
    },
    {
      category: "complexas",
      categoryName: "Causas Complexas",
      title: "Litígios Familiares de Alta Volatilidade",
      desc: "Condução de disputas que cruzam esferas cíveis e criminais, que exigem estratégia jurídica precisa, resposta célere e articulação com perícias psicológicas e órgãos de proteção.",
      items: [
        "Conflitos com múltiplos processos interligados",
        "Busca e Apreensão de Menores e Interdições",
        "Acompanhamento de Laudos Psicológicos e Periciais",
        "Articulação com Conselhos Tutelares e CEDCA",
      ],
      icon: Scale,
      whatsappMsg: "Olá, Dra. Natacha. Estou enfrentando uma causa complexa de família e preciso de orientação.",
    },
    {
      category: "familia",
      categoryName: "Direito de Família",
      title: "Divórcio Humanizado e Partilha Patrimonial",
      desc: "Condução de divórcios consensuais e litigiosos com foco em minimizar o desgaste emocional das partes e resguardar os direitos patrimoniais e a proteção dos filhos.",
      items: [
        "Divórcio Judicial e Extrajudicial em Cartório",
        "Dissolução de União Estável e Reconhecimento",
        "Partilha Justa de Bens e Patrimônio Familiar",
        "Pacto Antenupcial e Acordos Pré-Divórcio",
      ],
      icon: HeartHandshake,
      whatsappMsg: "Olá, Dra. Natacha. Gostaria de agendar uma consulta sobre Divórcio e Partilha de Bens.",
    },
    {
      category: "criminal",
      categoryName: "Proteção Criminal Infantil",
      title: "Alienação Parental e Violações Graves",
      desc: "Atuação enérgica contra condutas de desqualificação da figura parental, destruição de vínculos afetivos e violações dos direitos fundamentais da infância.",
      items: [
        "Ações declaratórias de Alienação Parental",
        "Inversão de guarda por alienação grave",
        "Aplicação de multas e medidas coercitivas",
        "Proteção psicológica e cautelar do infante",
      ],
      icon: AlertTriangle,
      whatsappMsg: "Olá, Dra. Natacha. Gostaria de conversar sobre um caso de Alienação Parental / Violação de Direitos.",
    },
  ];

  const filteredServices =
    activeTab === "all" ? services : services.filter((s) => s.category === activeTab);

  return (
    <section id="atuacao" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6FD] border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-[#C6934B]" />
            <span>Atuação Especializada</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#26113B] leading-tight">
            Defesa Integrada para proteger o que <span className="bg-gradient-gold-text">realmente importa</span>
          </h2>
          
          <p className="text-base sm:text-lg text-[#5C5565] leading-relaxed">
            Soluções jurídicas estratégicas e personalizadas nas áreas mais sensíveis do Direito de Família e na defesa especializada da infância.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === "all"
                  ? "bg-[#48236B] text-white shadow-md"
                  : "bg-[#FAF6FD] text-[#5C5565] hover:bg-[#F4ECF9] hover:text-[#48236B]"
              }`}
            >
              Todas as Áreas
            </button>
            <button
              onClick={() => setActiveTab("familia")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === "familia"
                  ? "bg-[#48236B] text-white shadow-md"
                  : "bg-[#FAF6FD] text-[#5C5565] hover:bg-[#F4ECF9] hover:text-[#48236B]"
              }`}
            >
              Direito de Família
            </button>
            <button
              onClick={() => setActiveTab("criminal")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === "criminal"
                  ? "bg-[#48236B] text-white shadow-md"
                  : "bg-[#FAF6FD] text-[#5C5565] hover:bg-[#F4ECF9] hover:text-[#48236B]"
              }`}
            >
              Proteção Criminal (DEPCA)
            </button>
            <button
              onClick={() => setActiveTab("complexas")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === "complexas"
                  ? "bg-[#48236B] text-white shadow-md"
                  : "bg-[#FAF6FD] text-[#5C5565] hover:bg-[#F4ECF9] hover:text-[#48236B]"
              }`}
            >
              Causas Complexas
            </button>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#FDFCFB] hover:bg-white rounded-3xl p-7 border border-[#48236B]/10 hover:border-[#C6934B]/50 shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Pill + Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF6FD] border border-[#48236B]/15 flex items-center justify-center text-[#48236B] group-hover:scale-110 group-hover:bg-[#48236B] group-hover:text-white transition-all duration-300 shadow-xs">
                      <Icon className="w-6 h-6 text-[#C6934B] group-hover:text-[#D8A85F] transition-colors" />
                    </div>
                    <span className="text-[11px] font-bold text-[#48236B] uppercase tracking-wider bg-[#FAF6FD] px-3 py-1 rounded-full border border-[#48236B]/10">
                      {service.categoryName}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-[#26113B] group-hover:text-[#48236B] transition-colors mb-3 leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#5C5565] leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-[#48236B]/5">
                    {service.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2 text-xs text-[#5C5565]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C6934B] shrink-0 mt-0.5" />
                        <span className="font-medium leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card WhatsApp Action */}
                <div className="pt-4 border-t border-[#48236B]/10">
                  <a
                    href={SITE_CONFIG.getWhatsAppUrl(service.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full p-3 rounded-xl bg-white group-hover:bg-[#48236B] text-[#48236B] group-hover:text-white border border-[#48236B]/15 group-hover:border-[#48236B] transition-all duration-300 text-xs font-bold"
                  >
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 text-[#C6934B] group-hover:text-[#D8A85F]" />
                      Orientação sobre este tema
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#C6934B] group-hover:text-[#D8A85F] group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner inside Services */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#FAF6FD] via-white to-[#FAF6FD] border border-[#48236B]/15 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#26113B]">
              Seu caso exige uma análise estratégica urgente?
            </h4>
            <p className="text-xs sm:text-sm text-[#5C5565]">
              Atendemos situações que exigem medidas protetivas e cautelares imediatas em Manaus/AM e online.
            </p>
          </div>
          <a
            href={SITE_CONFIG.getWhatsAppUrl(
              "Olá, Dra. Natacha Pequeno! Meu caso requer uma análise prioritária de urgência."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#48236B] hover:bg-[#361752] text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all border border-[#C6934B]/30"
          >
            <MessageCircle className="w-4 h-4 text-[#D8A85F]" />
            <span>Falar com Prioridade</span>
          </a>
        </div>

      </div>
    </section>
  );
}
