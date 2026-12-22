"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  ArrowDownRight,
  MapPin,
} from "lucide-react";
import { ShdkTerminal } from "../../icons/shdk-terminal";
import { OfferModal, PersonalDataModal } from "../../legal/documents";
import { LegalModal } from "../../ui/legal-modal/legal-modal";

const Footer = () => {
  const requisites = [
    { label: "ОГРН", val: "1187627032548" },
    { label: "ИНН/КПП", val: "7609038927 / 760901001" },
    { label: "БИК", val: "044525225" },
    { label: "Расчетный счет", val: "40703810738000012829" },
    { label: "Корр. счет", val: "30101810400000000225" },
    { label: "Банк", val: "ПАО «Сбербанк России»" },
  ];

  const socialLinks = [
    {
      label: "VK",
      link: "https://vk.com/domlobova",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.596-.19 1.362 1.26 2.174 1.817.614.42 1.08.328 1.08.328l2.17-.03s1.134-.07.596-.964c-.044-.073-.312-.66-1.609-1.862-1.357-1.258-1.174-1.054.46-3.23.994-1.326 1.392-2.135 1.268-2.481-.118-.33-.848-.243-.848-.243l-2.44.015s-.18-.025-.315.056c-.131.079-.216.264-.216.264s-.387 1.031-.903 1.907c-1.088 1.848-1.524 1.945-1.702 1.83-.414-.267-.31-1.075-.31-1.649 0-1.793.272-2.54-.53-2.733-.266-.064-.462-.106-1.143-.113-.873-.009-1.612.003-2.03.208-.278.136-.493.44-.362.457.161.022.527.099.72.363.25.342.24 1.11.24 1.11s.144 2.11-.335 2.372c-.328.18-.778-.187-1.744-1.865-.494-.859-.868-1.81-.868-1.81s-.072-.176-.2-.271c-.155-.115-.373-.151-.373-.151l-2.32.015s-.348.01-.476.161c-.114.134-.009.412-.009.412s1.82 4.258 3.882 6.403c1.889 1.966 4.034 1.836 4.034 1.836h.972z" />
        </svg>
      ),
    },
    {
      label: "Telegram",
      link: "https://t.me/dom_lobova",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
    {
      label: "Основной сайт",
      link: "https://domlobova.ru/",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
  ];

  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);
  const [showRequisites, setShowRequisites] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [showPersonalData, setShowPersonalData] = useState(false);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText('152128, Ярославская область, Ростовский район, рабочий поселок Поречье-Рыбное, ул Кирова, д. 53в');
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2000);
  };

  const documents = [
    { label: "Устав организации", href: "/files/ustav.pdf", external: true },
    { label: "Свидетельство ОГРН", href: "/files/ogrn.pdf", external: true },
    { label: "Договор оферты", onClick: () => setShowOffer(true) },
    { label: "Политика обработки ПД", onClick: () => setShowPersonalData(true) },
  ];

  /* Shared grid classes for both rows so columns always align */
  /* Flex-based layout for visually equal spacing between content blocks */

  return (
    <>
    <footer
      id="contacts"
      className="relative bg-brand-cream pt-12 md:pt-16 pb-8 md:pb-10 overflow-hidden text-brand-brown rounded-t-3xl md:rounded-[3rem] lg:rounded-t-[4rem] -mt-6 md:-mt-10 z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] content-auto"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
        {/* Header row: Title + Social links */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-12 md:mb-16">
          <div className="mb-2 md:mb-0">
            <div className="mb-4 inline-flex rounded-full bg-brand-orange px-5 py-1.5 shadow-sm">
               <span className="text-xs font-bold uppercase tracking-widest text-white">Приходите в гости</span>
            </div>
            <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter text-brand-brown">
              КОНТАКТЫ
            </h2>
          </div>
          
          <div className="hidden md:flex flex-col items-start justify-end">
             <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange mb-3 opacity-90">Наши соцсети</span>
             <div className="flex items-center gap-3">
               {socialLinks.map((social, sIdx) => (
                 <a
                   key={sIdx}
                   href={social.link}
                   target='_blank'
                   rel="noopener noreferrer"
                   aria-label={social.label}
                   title={social.label}
                   className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand-brown/5 text-brand-brown/80 flex items-center justify-center hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50"
                 >
                   <div className="w-5 h-5 flex items-center justify-center">
                     {social.icon}
                   </div>
                 </a>
               ))}
             </div>
          </div>
        </div>

        {/* Content row: Address | Phone+Email | Documents */}
        <div className="flex flex-col md:flex-wrap md:flex-row lg:flex-nowrap lg:justify-between gap-10 pb-8 lg:pb-0">

            {/* Box 1: Address */}
            <div className="space-y-4 lg:max-w-[320px] shrink-0">
               <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange block opacity-90">Наш адрес</span>
               <div className="group/addr flex items-start gap-2.5">
                 <MapPin className="w-[18px] h-[18px] md:w-5 md:h-5 text-brand-orange shrink-0 mt-1 md:mt-1.5" strokeWidth={2.5} />
                 <p className="text-base md:text-lg font-bold leading-relaxed text-brand-brown">
                    152128, Ярославская область, Ростовский район, рабочий поселок Поречье-Рыбное, ул Кирова, д. 53в
                 </p>
                 <button
                   onClick={copyAddress}
                   aria-label="Скопировать адрес"
                   className={`p-1.5 rounded-lg cursor-pointer shrink-0 mt-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${addressCopied ? 'bg-green-600 text-white opacity-100' : 'text-brand-brown/30 hover:text-brand-orange opacity-0 group-hover/addr:opacity-100'}`}
                 >
                   {addressCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                 </button>
               </div>
            </div>

            {/* Box 2: Phones & Email */}
            <div className="space-y-6 shrink-0">
               <div>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange mb-1.5 block opacity-90">Звоните нам</span>
                  <a href="tel:+79206592856" className="text-lg md:text-xl font-black tracking-tight text-brand-brown hover:text-brand-orange transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md inline-block">
                    +7 (920) 659-28-56
                  </a>
                  <p className="text-[10px] md:text-xs font-bold text-brand-brown/40 mt-1 uppercase tracking-widest">с 8:00 до 17:00</p>
               </div>

               <div>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange mb-1.5 block opacity-90">Пишите нам</span>
                  <a href="mailto:mail@domlobova.ru" className="text-base sm:text-lg md:text-xl font-bold flex items-center gap-2 text-brand-brown hover:text-brand-orange transition-colors underline decoration-brand-orange/30 hover:decoration-brand-orange underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md w-max">
                    mail@domlobova.ru <ArrowDownRight className="w-4 h-4 -rotate-45" />
                  </a>
               </div>
            </div>

             {/* Box 3: Documents */}
             <div className="space-y-8 flex flex-col justify-start items-start shrink-0">
               <div>
                 <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange mb-3 block opacity-90">Документы</span>
                 <ul className="flex flex-col md:flex-row lg:flex-col gap-2.5 md:gap-6 lg:gap-2.5 flex-wrap">
                   {documents.map((doc, idx) => (
                     <li key={idx}>
                       {doc.external ? (
                         <a
                           href={doc.href}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="text-sm md:text-base font-bold text-brand-brown hover:text-brand-orange transition-colors cursor-pointer inline-block"
                         >
                           {doc.label}
                         </a>
                       ) : (
                         <button
                           onClick={doc.onClick}
                           className="text-sm md:text-base font-bold text-brand-brown hover:text-brand-orange transition-colors cursor-pointer text-left"
                         >
                           {doc.label}
                         </button>
                       )}
                     </li>
                   ))}
                 </ul>
                 <button 
                   onClick={() => setShowRequisites(true)}
                   className="group flex items-center gap-2 text-brand-orange hover:text-brand-brown transition-colors cursor-pointer text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/50 rounded-xl mt-3 text-sm md:text-base font-bold"
                 >
                   <span>Полные реквизиты →</span>
                 </button>
               </div>

               {/* Mobile Social Links placed after documents */}
               <div className="flex md:hidden flex-col justify-start mt-4">
                 <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-black text-brand-orange mb-3 opacity-90">Наши соцсети</span>
                 <div className="flex items-center gap-3">
                   {socialLinks.map((social, sIdx) => (
                     <a
                       key={`mob-${sIdx}`}
                       href={social.link}
                       target='_blank'
                       rel="noopener noreferrer"
                       aria-label={social.label}
                       title={social.label}
                       className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand-brown/5 text-brand-brown/80 flex items-center justify-center hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50"
                     >
                       <div className="w-5 h-5 flex items-center justify-center">
                         {social.icon}
                       </div>
                     </a>
                   ))}
                 </div>
               </div>
            </div>

          </div>

        {/* Bottom bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center border-t border-brand-brown/10 pt-8 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-brand-brown/40">
          <div className="flex flex-col items-center lg:items-start gap-3 text-center lg:text-left mb-6 lg:mb-0">
             <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
               <p>© {new Date().getFullYear()} АБСМНО Дом Милосердия Кузнеца Лобова.</p>
               <p>Все права защищены.</p>
             </div>
             <a
               href="https://domlobova.ru/files/294356_policy.pdf?1562502741"
               target="_blank"
               rel="noopener noreferrer"
               className="hover:text-brand-orange transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
             >
               Политика конфиденциальности
             </a>
          </div>

          <div className="flex items-center justify-center lg:justify-end w-full lg:w-auto mt-2 lg:mt-0">
            <ShdkTerminal />
          </div>
        </div>
      </div>
    </footer>

    {/* Requisites Modal */}
    <LegalModal isOpen={showRequisites} onClose={() => setShowRequisites(false)} title="КАРТОЧКА ОРГАНИЗАЦИИ">
      <div className="text-brand-brown space-y-8 pb-6 px-1">
        <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-br from-brand-orange/5 to-brand-cream/80 border-l-4 border-brand-orange shadow-sm">
          <span className="text-[10px] uppercase tracking-[0.2em] font-black text-brand-orange mb-2 block">Полное наименование</span>
          <p className="text-sm md:text-base font-bold leading-tight uppercase">
            АВТОНОМНАЯ БЛАГОТВОРИТЕЛЬНАЯ СОЦИАЛЬНО-МЕДИЦИНСКАЯ НЕКОММЕРЧЕСКАЯ ОРГАНИЗАЦИЯ «ДОМ МИЛОСЕРДИЯ КУЗНЕЦА ЛОБОВА»
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {requisites.map((item, idx) => (
            <div key={idx} className="group/item border-b border-brand-brown/10 pb-4 flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] font-black text-brand-brown/40 mb-1">{item.label}</span>
              <div className="flex items-center justify-between">
                <span className="text-sm md:text-base font-black tracking-tight">{item.val}</span>
                <button 
                  onClick={() => copyToClipboard(item.val, item.label)}
                  aria-label={`Скопировать ${item.label}`}
                  className={`p-2 w-8 h-8 rounded-lg cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${copiedLabel === item.label ? 'bg-green-600 text-white opacity-100' : 'hover:bg-brand-brown hover:text-white opacity-0 group-hover/item:opacity-100'}`}
                >
                  {copiedLabel === item.label ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
          <div className="md:col-span-2 group/item border-b border-brand-brown/10 pb-4 flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] font-black text-brand-brown/40 mb-1">Фактический и юр. адрес</span>
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm md:text-base font-black leading-snug uppercase">
                  152128, Ярославская область, Ростовский район, рабочий поселок Поречье-Рыбное, ул Кирова, д. 53в
                </span>
                <button 
                  onClick={() => copyToClipboard('152128, Ярославская область, Ростовский район, рабочий поселок Поречье-Рыбное, ул Кирова, д. 53в', 'Адрес')}
                  aria-label="Скопировать Адрес"
                  className={`p-2 w-8 h-8 rounded-lg cursor-pointer shrink-0 mt-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${copiedLabel === 'Адрес' ? 'bg-green-600 text-white opacity-100' : 'hover:bg-brand-brown hover:text-white opacity-0 group-hover/item:opacity-100'}`}
                >
                  {copiedLabel === 'Адрес' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
          </div>
        </div>           
      </div>
    </LegalModal>

    {/* Offer Modal */}
    <OfferModal isOpen={showOffer} onClose={() => setShowOffer(false)} />

    {/* Personal Data Modal */}
    <PersonalDataModal isOpen={showPersonalData} onClose={() => setShowPersonalData(false)} />

    {/* Copy toast notification */}
    {copiedLabel && (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-[fadeInUp_0.3s_ease-out] pointer-events-none">
        <div className="flex items-center gap-2 bg-brand-brown text-white px-6 py-3 rounded-full shadow-2xl border border-white/10">
          <Check className="w-4 h-4 text-green-400" />
          <span className="text-sm font-bold">{copiedLabel} скопировано</span>
        </div>
      </div>
    )}
    </>
  );
};

export { Footer };
