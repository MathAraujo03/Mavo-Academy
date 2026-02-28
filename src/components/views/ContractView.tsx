import React from 'react';
import { FileText, Download, Printer, CheckCircle2, Calendar, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContractView: React.FC = () => {
  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Contrato de Prestação de Serviços</h2>
          <p className="text-white/40 text-sm md:text-base tracking-tight">Consulte os termos e condições do seu plano na Mavo.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 border border-white/10">
            <Printer size={16} />
            <span className="hidden sm:inline">Imprimir</span>
          </button>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <Download size={16} />
            Baixar PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        <div className="lg:col-span-3">
          <div className="glass-card p-6 md:p-12 bg-white/[0.02] border border-white/5 shadow-2xl">
            <div className="max-w-3xl mx-auto space-y-8 text-white/80 leading-relaxed font-sans text-sm md:text-base">
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-widest">CONTRATO DE ENSINO MUSICAL</h1>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Mavo • Tecnologia Inteligente</p>
              </div>

              <section className="space-y-4">
                <h3 className="text-white font-bold uppercase text-xs tracking-widest border-b border-white/10 pb-2">1. DAS PARTES</h3>
                <p>
                  De um lado, <strong>MAVO ACADEMY</strong>, doravante denominada CONTRATADA, e de outro lado, o aluno devidamente matriculado no sistema, doravante denominado CONTRATANTE.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-white font-bold uppercase text-xs tracking-widest border-b border-white/10 pb-2">2. DO OBJETO</h3>
                <p>
                  O presente contrato tem como objeto a prestação de serviços de ensino musical, abrangendo aulas práticas e teóricas conforme o plano selecionado no ato da matrícula.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-white font-bold uppercase text-xs tracking-widest border-b border-white/10 pb-2">3. DAS OBRIGAÇÕES</h3>
                <p>
                  A CONTRATADA se compromete a fornecer profissionais qualificados e infraestrutura adequada para o aprendizado. O CONTRATANTE se compromete a respeitar os horários agendados e manter a pontualidade nos pagamentos.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-white font-bold uppercase text-xs tracking-widest border-b border-white/10 pb-2">4. DO CANCELAMENTO</h3>
                <p>
                  O cancelamento poderá ser solicitado com 30 dias de antecedência, sem multas após o período de carência de 6 meses, conforme estabelecido no plano de fidelidade.
                </p>
              </section>

              <div className="pt-12 mt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60 italic text-xs">
                <div className="text-center md:text-left">
                  <p>Assinado Digitalmente por:</p>
                  <p className="font-bold text-white not-italic">Mavo Tecnologia Inteligente LTDA</p>
                  <p>CNPJ: 00.000.000/0001-00</p>
                </div>
                <div className="text-center md:text-right">
                  <p>Data da Assinatura:</p>
                  <p className="font-bold text-white not-italic">15 de Janeiro de 2026</p>
                  <p>IP: 189.122.45.10</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 border-l-4 border-l-white/20">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
              <Shield size={14} />
              Status do Contrato
            </h4>
            <div className="flex items-center gap-3 text-white mb-2">
              <CheckCircle2 size={20} className="text-white" />
              <span className="font-bold">Ativo & Assinado</span>
            </div>
            <p className="text-xs text-white/40">Válido até 15/01/2027</p>
          </div>

          <div className="glass-card p-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
              <Calendar size={14} />
              Próxima Renovação
            </h4>
            <p className="text-lg font-bold text-white">15 Jan, 2027</p>
            <p className="text-xs text-white/40 mt-1">Renovação automática habilitada</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Dúvidas Jurídicas?</p>
            <button className="w-full py-2 text-xs font-bold text-white hover:text-primary transition-colors text-left flex items-center justify-between group">
              Falar com Suporte
              <FileText size={14} className="opacity-40 group-hover:opacity-100" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
