'use client';

import { useState, useEffect, useId } from 'react';
import { OfferModal, PersonalDataModal } from "../legal/documents";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod/mini';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  AtSign,
  Check,
  Coins,
  User,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Zod Schema ---
const donationSchema = z
  .object({
    amount: z
      .number({ message: 'Введите число' })
      .check(z.minimum(10, 'Минимум 10 ₽'), z.maximum(500000, 'Максимум 500 000 ₽')),
    isRecurring: z.boolean(),
    isAnonymous: z.boolean(),
    name: z.optional(z.string()),
    email: z.optional(z.string()),
    phone: z.optional(z.string()),
  })
  .check(z.superRefine((data, ctx) => {
    if (!data.isAnonymous) {
      if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Нужен корректный email',
          path: ['email'],
        });
      }
      if (!data.name || data.name.length < 2) {
        ctx.addIssue({
          code: 'custom',
          message: 'Пожалуйста, представьтесь',
          path: ['name'],
        });
      }
    }
  }));

type DonationFormValues = z.infer<typeof donationSchema>;

// --- Data ---
const AMOUNTS = [200, 500, 1000, 2000];

const formatAmount = (amount: number) => {
  return amount.toLocaleString('ru-RU') + ' ₽';
};

export const FormDonation = ({ 
  className, 
  onClose, 
  initialCampaignId, 
  initialCampaignTitle,
  isSidebar = false,
  title = "Выберите сумму пожертвования"
}: { 
  className?: string; 
  onClose?: () => void; 
  initialCampaignId?: string; 
  initialCampaignTitle?: string;
  isSidebar?: boolean;
  title?: string;
} = {}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [showOffer, setShowOffer] = useState(false);
  const [showPersonalData, setShowPersonalData] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [blurredFields, setBlurredFields] = useState<Record<string, boolean>>({});
  const markBlurred = (field: string) => setBlurredFields((prev) => ({ ...prev, [field]: true }));
  const [campaignId, setCampaignId] = useState<string | null>(initialCampaignId || null);
  const [campaignTitle, setCampaignTitle] = useState<string | null>(initialCampaignTitle || null);
  const amountId = useId();
  const Heading = isSidebar || onClose ? "h2" : "h3";

  useEffect(() => {
    setCampaignId(initialCampaignId || null);
    setCampaignTitle(initialCampaignTitle || null);
  }, [initialCampaignId, initialCampaignTitle]);

  // Автоматическое закрытие модалки при успехе
  useEffect(() => {
    if (status === 'success') {
      const timer = setTimeout(() => {
        setStatus('idle');
        if (onClose) onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: 500,
      isRecurring: true,
      isAnonymous: false,
      name: '',
      email: '',
      phone: '',
    },
    mode: 'onChange',
  });

  const currentAmount = watch('amount');
  const isRecurring = watch('isRecurring');
  const isAnonymous = watch('isAnonymous');

  const safeAmount = Number(currentAmount) || 0;

  const handleAmountSelect = (amount: number) => {
    setValue('amount', amount, { shouldValidate: true, shouldDirty: true });
  };

  const toggleAnonymous = () => {
    const newValue = !isAnonymous;
    setValue('isAnonymous', newValue, { shouldValidate: true });
    if (newValue === true) {
      setValue('name', 'Анонимный Благотворитель', { shouldValidate: true });
      setValue('email', 'anonymous@domlobova.ru', { shouldValidate: true });
    } else {
      if (watch('name') === 'Анонимный Благотворитель') setValue('name', '', { shouldValidate: true });
      if (watch('email') === 'anonymous@domlobova.ru') setValue('email', '', { shouldValidate: true });
    }
  };

  const onSubmit = async (data: DonationFormValues) => {
    if (process.env.NEXT_PUBLIC_LOCAL_PREVIEW === 'true') return;
    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (typeof window === 'undefined' || !window.cp) {
        throw new Error('CloudPayments widget не загружен. Обновите страницу.');
      }

      const widget = new window.cp.CloudPayments();

      const intentParams = {
        publicTerminalId: process.env.NEXT_PUBLIC_CLOUDPAYMENTS_PUBLIC_ID || '',
        description: campaignTitle 
          ? (data.isRecurring 
              ? `Ежемесячное пожертвование на сбор: ${campaignTitle}` 
              : `Пожертвование на сбор: ${campaignTitle}`)
          : (data.isRecurring 
              ? 'Ежемесячное пожертвование в Дом милосердия кузнеца Лобова' 
              : 'Пожертвование в Дом милосердия кузнеца Лобова'),
        amount: data.amount,
        currency: 'RUB',
        paymentSchema: 'Single',
        skin: 'modern',
        autoClose: 3,
        emailBehavior: data.isAnonymous ? 'Optional' : 'Required',
        receiptEmail: data.isAnonymous ? '' : data.email,
        userInfo: {
          accountId: data.isRecurring ? `donation_${crypto.randomUUID()}` : (data.isAnonymous ? `anon_${Date.now()}` : data.email ?? ''),
          email: data.isAnonymous ? '' : data.email,
          firstName: data.isAnonymous ? 'Анонимный благотворитель' : data.name,
        },
        metadata: {
          project: process.env.NEXT_PUBLIC_SITE_SLUG || 'domlobova',
          donorName: data.isAnonymous ? 'Анонимный благотворитель' : data.name,
          donorEmail: data.isAnonymous ? '' : data.email,
          donorPhone: data.isAnonymous ? '' : data.phone,
          isAnonymous: data.isAnonymous,
          isRecurring: data.isRecurring,
          ...(campaignId ? { campaignId } : {}),
          ...(campaignTitle ? { campaignTitle } : {}),
        },
      } satisfies CloudPaymentsIntentParams;

      if (!intentParams.publicTerminalId) throw new Error('Не удалось загрузить настройки оплаты');
      const result = data.isRecurring
        ? await new Promise<CloudPaymentsWidgetResult>((resolve) => {
            // Legacy charge() reports cancellation through onFail, then calls onComplete.
            widget.charge({
              publicId: intentParams.publicTerminalId,
              description: intentParams.description,
              amount: intentParams.amount,
              currency: intentParams.currency,
              accountId: intentParams.userInfo.accountId,
              email: intentParams.userInfo.email ?? '',
              skin: 'classic',
              autoClose: 3,
              data: {
                ...intentParams.metadata,
                CloudPayments: { recurrent: { interval: 'Month', period: 1 } },
              },
            },
            () => resolve({ success: true }),
            (reason) => resolve({
              success: false,
              type: reason === 'User has cancelled' ? 'cancel' : 'error',
              message: reason,
            }),
            (outcome) => resolve(outcome));
          })
        : await widget.start(intentParams);

      if (result?.success || result?.status === 'success' || result?.status === 'Completed') {
        if (onClose) onClose();
        window.dispatchEvent(new CustomEvent('open-success-modal'));
      } else if (result?.type !== 'cancel' && (result?.type === 'error' || result?.status === 'fail' || result?.status === 'Declined' || result?.success === false)) {
        setErrorMessage(result?.message || 'Не удалось совершить платеж (отклонено или ошибка)');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Произошла ошибка при оплате';
      setErrorMessage(message);
      setTimeout(() => setErrorMessage(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClassName = (hasError: boolean) =>
    cn(
      'w-full rounded-xl md:rounded-2xl border-2 py-3.5 md:py-3.5 pl-12 pr-6 text-base md:text-base font-bold outline-none transition-all duration-300 ease-in-out',
      hasError
        ? 'border-red-300 bg-red-50 text-red-900 placeholder:text-red-300 focus:border-red-500'
        : 'border-transparent bg-brand-cream text-brand-brown placeholder:text-brand-brown-light/60 hover:border-brand-orange/30 focus:outline-none focus:bg-white focus:border-brand-yellow focus-visible:ring-4 focus-visible:ring-brand-orange/50 disabled:opacity-60 disabled:cursor-not-allowed'
    );

  return (
    <div className={cn(
      "bg-white rounded-2xl md:rounded-[3rem] shadow-2xl border border-brand-brown/10 mx-auto w-full relative z-20 flex flex-col",
      isSidebar ? "pt-8 pb-8 md:pt-10 md:pb-10" : "pt-8 md:pt-12 lg:pt-16 pb-8 md:pb-12 lg:pb-16",
      className
    )}>
      <div className="flex-1 overflow-y-auto custom-scrollbar">

      {/* Error Modal Overlay */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-white/70 backdrop-blur-md rounded-2xl md:rounded-[3rem]"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', delay: 0.1, duration: 0.8, bounce: 0.4 }}
              className="relative rounded-[3rem] bg-white p-8 md:p-12 shadow-2xl shadow-red-500/10 border border-red-500/20 text-center max-w-lg w-[calc(100%-2rem)] mx-auto z-50 flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: [0, 5, -5, 0] }}
                transition={{ 
                  scale: { type: 'spring', delay: 0.3, bounce: 0.6 },
                  rotate: { type: 'tween', delay: 0.5, duration: 0.4 }
                }}
                className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-400 text-white shadow-lg shadow-red-500/30 relative"
              >
                <AlertCircle className="h-14 w-14" strokeWidth={2} />
              </motion.div>

              <h3 className="font-heading text-3xl md:text-4xl font-black text-brand-brown mb-4">
                Что-то пошло не так
              </h3>

              <p className="mt-2 text-base md:text-lg font-medium text-brand-brown-light/80 leading-relaxed max-w-[90%] mx-auto">
                {errorMessage}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setErrorMessage(null)}
                className="mt-10 rounded-full bg-red-50 px-10 py-5 w-full text-base font-bold uppercase tracking-widest text-red-500 hover:bg-red-100/70 hover:text-red-700 transition-colors cursor-pointer border border-red-500/10"
              >
                Попробовать снова
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {onClose && !isSidebar && campaignId && campaignTitle && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center mb-6 px-5 sm:px-6 md:px-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange-light/20 border border-brand-orange/30">
            <Heart className="w-4 h-4 text-brand-orange" fill="currentColor" />
              <span className="text-brand-orange text-sm font-bold">{campaignTitle}</span>
            <button
              onClick={() => { setCampaignId(null); setCampaignTitle(null); }}
              className="ml-2 w-5 h-5 rounded-full hover:bg-white text-brand-brown/50 hover:text-red-500 flex items-center justify-center transition-colors"
              title="Отменить выбор сбора"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-30 flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full bg-brand-cream text-brand-brown hover:bg-brand-orange hover:text-white transition-all duration-300 shadow-sm cursor-pointer border border-brand-brown/10"
          aria-label="Закрыть"
        >
          <X className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2.5} />
        </button>
      )}

      <div className={isSidebar ? "px-5 sm:px-6 md:px-8" : "px-6 md:px-10 lg:px-14"}>
        <Heading className={cn(
          "font-heading font-black text-brand-brown mb-8 text-center leading-tight",
          isSidebar ? "text-2xl md:text-3xl" : "text-2xl md:text-4xl lg:text-[2.5rem]"
        )}>
          {title}
        </Heading>

        {/* Переключатель разово/ежемесячно */}
        <div className="flex justify-center mb-10">
          <div className="bg-brand-cream p-1.5 rounded-full flex relative w-max">
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 bg-white rounded-full shadow-md"
              style={{ width: 'calc(50% - 6px)' }}
              animate={{ x: isRecurring ? '100%' : '0%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
            <button
              type="button"
              onClick={() => setValue('isRecurring', false)}
              className={cn(
                'relative z-10 w-32 md:w-40 py-3 text-sm md:text-base font-bold rounded-full transition-colors duration-300 cursor-pointer',
                !isRecurring
                  ? 'text-brand-orange'
                  : 'text-brand-brown-light hover:text-brand-brown'
              )}
            >
              Разово
            </button>
            <button
              type="button"
              onClick={() => setValue('isRecurring', true)}
              className={cn(
                'relative z-10 w-32 md:w-40 py-3 text-sm md:text-base font-bold rounded-full transition-colors duration-300 cursor-pointer',
                isRecurring
                  ? 'text-brand-orange'
                  : 'text-brand-brown-light hover:text-brand-brown'
              )}
            >
              Ежемесячно
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Mobile/Tablet: 2-column Grid of preset amounts (hidden on lg+) */}
        <div className="grid lg:hidden grid-cols-2 gap-3 mb-8 px-5 sm:px-6 md:px-8">
          {AMOUNTS.map((amount) => {
            const isSelected = safeAmount === amount;
            return (
              <button
                key={amount}
                type="button"
                onClick={() => handleAmountSelect(amount)}
                className={cn(
                  'flex items-center justify-center rounded-xl border-2 outline-none transition-all duration-300 py-4 cursor-pointer w-full',
                  isSelected
                    ? 'border-brand-orange bg-brand-orange text-white shadow-lg shadow-brand-orange/25'
                    : 'border-brand-brown/10 bg-brand-cream text-brand-brown hover:border-brand-orange/40 hover:bg-white'
                )}
              >
                <span className={cn(
                  'font-heading font-black text-lg sm:text-xl whitespace-nowrap',
                  isSelected ? 'text-white' : 'text-brand-brown'
                )}>
                  {formatAmount(amount)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop: Grid for Amount selection (visible on lg+) */}
        <div className={cn(
          "hidden lg:grid mb-8",
          isSidebar ? "grid-cols-2 gap-3 px-5 sm:px-6 md:px-8" : "grid-cols-4 gap-4 px-6 md:px-10 lg:px-14"
        )}>
          {AMOUNTS.map((amount) => {
            const isSelected = safeAmount === amount;
            return (
              <button
                key={amount}
                type="button"
                onClick={() => handleAmountSelect(amount)}
                className={cn(
                  'flex items-center justify-center border-2 outline-none transition-all duration-300 cursor-pointer',
                  isSidebar ? 'rounded-xl py-4' : 'rounded-2xl md:rounded-[1.5rem] py-6 md:py-6 lg:py-8',
                  isSelected
                    ? 'border-brand-orange bg-brand-orange text-white shadow-lg shadow-brand-orange/25 scale-[1.01]'
                    : 'border-brand-brown/10 bg-brand-cream text-brand-brown hover:border-brand-orange/40 hover:bg-white'
                )}
              >
                <span className={cn(
                  'font-heading font-black whitespace-nowrap',
                  isSidebar ? 'text-lg xl:text-xl' : 'text-2xl md:text-2xl lg:text-3xl'
                )}>
                  {formatAmount(amount)}
                </span>
              </button>
            );
          })}
        </div>

        <div className={isSidebar ? "px-5 sm:px-6 md:px-8" : "px-6 md:px-10 lg:px-14"}>
          {/* Поле "Другая сумма" */}
          <div className="mb-6">
            <label htmlFor={amountId} className="block text-xs font-bold text-brand-brown-light mb-2 ml-1 uppercase tracking-wider">Другая сумма</label>
            <div className="relative group">
              <Coins size={22} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-brown-light transition-colors duration-300 group-focus-within:text-brand-orange" />
              <input
                id={amountId}
                type="number"
                placeholder="0"
                value={Number.isNaN(currentAmount) ? '' : (currentAmount ?? '')}
                onChange={(e) => setValue('amount', e.target.valueAsNumber, { shouldValidate: true, shouldDirty: true })}
                className={clsx(inputClassName(!!errors.amount), 'pr-12')}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-brand-brown-light text-xl pointer-events-none">₽</span>
            </div>
            <AnimatePresence>
              {errors.amount && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-red-500 text-sm font-bold flex items-center gap-2 mt-2 ml-1">
                  <AlertCircle size={16} /> {errors.amount.message}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Поля имени и email */}
          <div className={cn(
            "mb-6",
            isSidebar ? "flex flex-col gap-4" : "grid sm:grid-cols-2 gap-4"
          )}>
            <div>
              <div className="relative group">
                <User size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-brown-light transition-colors duration-300 group-focus-within:text-brand-orange" />
                <input
                  value={watch('name') ?? ''}
                  onChange={(e) => setValue('name', e.target.value, { shouldValidate: true, shouldDirty: true })}
                  onBlur={() => markBlurred('name')}
                  disabled={isAnonymous}
                  aria-label="Ваше Имя"
                  placeholder="Ваше Имя"
                  className={inputClassName(!!errors.name && !!blurredFields.name)}
                />
              </div>
              <AnimatePresence>
                {errors.name && blurredFields.name && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-red-500 text-sm font-bold flex items-center gap-2 mt-2 ml-1">
                    <AlertCircle size={16} /> {errors.name.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div>
              <div className="relative group">
                <AtSign size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-brown-light transition-colors duration-300 group-focus-within:text-brand-orange" />
                <input
                  value={watch('email') ?? ''}
                  onChange={(e) => setValue('email', e.target.value, { shouldValidate: true, shouldDirty: true })}
                  onBlur={() => markBlurred('email')}
                  disabled={isAnonymous}
                  aria-label="Email (для чека)"
                  placeholder="Email (для чека)"
                  className={inputClassName(!!errors.email && !!blurredFields.email)}
                />
              </div>
              <AnimatePresence>
                {errors.email && blurredFields.email && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-red-500 text-sm font-bold flex items-center gap-2 mt-2 ml-1">
                    <AlertCircle size={16} /> {errors.email.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Анонимно */}
          <div
            className="flex items-center gap-3 cursor-pointer group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50 rounded-lg mb-5"
            onClick={toggleAnonymous} role="checkbox" tabIndex={0} aria-checked={isAnonymous}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAnonymous(); } }}
          >
            <div className={cn('w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 shrink-0', isAnonymous ? 'bg-brand-orange border-brand-orange' : 'bg-white border-brand-brown/30 group-hover:border-brand-orange')}>
              <div className={cn('transition-opacity duration-200 flex items-center justify-center', isAnonymous ? 'opacity-100' : 'opacity-0')}>
                <Check size={14} className="text-white" strokeWidth={3} />
              </div>
            </div>
            <span className="text-sm font-bold text-brand-brown transition-colors duration-300 group-hover:text-brand-orange">Сделать платеж анонимным</span>
          </div>

          {/* Согласие (текст без чекбокса) */}
          <div className="mb-6 pl-1">
            <span className="text-sm font-medium text-brand-brown-light leading-relaxed">
              Нажимая кнопку, я выражаю своё безоговорочное согласие (акцепт) с условиями{' '}
              <button type="button" onClick={() => setShowOffer(true)} className="text-brand-orange underline hover:text-brand-brown transition-colors cursor-pointer">Публичной оферты</button>{' '}
              и даю согласие на{' '}
              <button type="button" onClick={() => setShowPersonalData(true)} className="text-brand-orange underline hover:text-brand-brown transition-colors cursor-pointer">обработку персональных данных</button>
            </span>
          </div>

          {/* Кнопка отправки */}
          <button
            type="submit"
            disabled={process.env.NEXT_PUBLIC_LOCAL_PREVIEW === 'true' || isLoading || !isValid}
            className="w-full rounded-xl md:rounded-2xl bg-brand-brown py-4 md:py-5 text-center text-base md:text-xl font-black uppercase tracking-widest text-white cursor-pointer shadow-xl shadow-brand-brown/20 hover:bg-brand-orange hover:scale-[1.01] hover:shadow-2xl hover:shadow-brand-orange/20 active:scale-[0.99] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none flex items-center justify-center transition-all duration-300"
          >
            {process.env.NEXT_PUBLIC_LOCAL_PREVIEW === 'true' ? 'Оплата отключена локально' : isLoading ? <Loader2 className="animate-spin h-8 w-8" /> : (isRecurring ? 'Подписка на помощь' : 'Помочь')}
          </button>
        </div>

        {/* Модалка оферты */}
        <OfferModal isOpen={showOffer} onClose={() => setShowOffer(false)} />

        {/* Модалка обработки персональных данных */}
        <PersonalDataModal isOpen={showPersonalData} onClose={() => setShowPersonalData(false)} />
      </form>
      </div>
    </div>
  );
};
