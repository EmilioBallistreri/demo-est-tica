import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, BookOpen } from 'lucide-react';
import { ARTICLES, Article, FAQS, CLINIC_INFO } from '../data/clinicData';

interface JournalAndFaqProps {
  onSelectArticle: (article: Article) => void;
}

export const JournalAndFaq: React.FC<JournalAndFaqProps> = ({ onSelectArticle }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Editorial Journal / Blog */}
      <section id="revista" className="bg-[#F2EDE6]/70 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="editorial-kicker">Revista &amp; Guías Médicas</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-normal text-[#1E1B18] sm:text-4xl">
                Información clara para decidir con respaldo profesional
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#625A52] uppercase">
              <BookOpen className="h-4 w-4 text-[#9E7F5B]" />
              Escrito por nuestro equipo médico
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3DBD0] bg-[#FAF8F5] transition-all hover:-translate-y-1 hover:border-[#C6AD8F]"
              >
                <div className="overflow-hidden bg-[#E8E1D7]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-[0.68rem] font-semibold tracking-[0.16em] text-[#9E7F5B] uppercase">
                    <span>{article.category}</span>
                    <span className="font-normal text-[#8C8379]">{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[1.4rem] leading-snug font-medium text-[#1E1B18] transition-colors group-hover:text-[#826646]">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed font-light text-[#5E564E]">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E6DFD5] pt-4 text-xs">
                    <span className="text-[#625A52]">{article.author}</span>
                    <span className="inline-flex items-center gap-1 font-semibold tracking-[0.12em] text-[#1E1B18] uppercase group-hover:text-[#9E7F5B]">
                      Leer nota
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-kicker">Preguntas Frecuentes</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-normal text-[#1E1B18] sm:text-4xl">
                Despejá tus dudas antes de tu visita
              </h2>
              <p className="mt-4 text-sm leading-relaxed font-light text-[#5E564E]">
                Creemos en la comunicación honesta y transparente. Si tenés una consulta puntual
                sobre algún protocolo, nuestro equipo de recepción médica te asesora al instante.
              </p>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappGlobal}?text=${encodeURIComponent(
                  'Hola, quisiera realizar una consulta sobre los tratamientos de ELÉA.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#826646] uppercase underline underline-offset-4 hover:text-[#1E1B18]"
              >
                Escribir por WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="divide-y divide-[#E3DBD0] border-y border-[#E3DBD0] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-xl font-medium text-[#1E1B18]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#9E7F5B] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3.5 pr-8 text-sm leading-relaxed font-light text-[#5E564E]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
