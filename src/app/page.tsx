import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

import { LeadForm } from "@/components/lead-form";
import { Logo } from "@/components/logo";
import { TelegramLink } from "@/components/telegram-link";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "#solutions", label: "Решения" },
  { href: "#faq", label: "Вопросы" },
];

const SOLUTIONS = [
  {
    image: "/images/solution-shadow-2.jpg",
    alt: "Натяжной потолок с теневым профилем",
    title: "Теневой профиль",
    text: "Полотно заходит в стену без видимой вставки — получается чёткая тень вместо багета. Идеально для современных интерьеров.",
  },
  {
    image: "/images/solution-floating-4.jpg",
    alt: "Парящий профиль в натяжном потолке",
    title: "Парящий профиль",
    text: "Световой контур создаёт эффект парения потолка. Когда нужен мягкий свет по периметру как световой сценарий.",
  },
  {
    image: "/images/solution-fabrics.jpg",
    alt: "Инновационное полотно натяжного потолка",
    title: "Инновационные полотна",
    text: "Гипоаллергенные экологичные материалы с возможностью фотопечати.",
  },
  {
    image: "/images/solution-track-4.jpg",
    alt: "Трековое освещение в натяжном потолке",
    title: "Трековое освещение",
    text: "Стильный акцент с широким выбором оборудования и направления света.",
  },
  {
    image: "/images/solution-spots-2.jpg",
    alt: "Точечные светильники в натяжном потолке",
    title: "Точечные светильники",
    text: "Выделение зон, основное освещение или как дополнение к сценарию.",
  },
  {
    image: "/images/solution-light-lines-3.jpg",
    alt: "Световые линии в натяжном потолке",
    title: "Световые линии",
    text: "Когда свет превращается в искусство.",
  },
];

const ADVANTAGES = [
  {
    icon: Clock,
    title: "Монтаж за один день",
    text: "Комната площадью до 30 м² готова вечером того же дня.",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия до 10 лет",
    text: "10 лет на полотно, 2 года на монтаж. Сертификаты предоставляем по запросу.",
  },
  {
    icon: Sparkles,
    title: "Без пыли и мусора",
    text: "Работаем по готовой отделке, убираем после себя.",
  },
  {
    icon: BadgeCheck,
    title: "Фиксированная цена",
    text: "Смета после замера не меняется. Оплата в несколько этапов.",
  },
];

const FAQ = [
  {
    question: "Сколько стоит натяжной потолок с теневым профилем?",
    answer:
      "Итог зависит от площади, типа полотна и количества углов. После замера вы получаете точную смету за 15 минут — без скрытых доплат.",
  },
  {
    question: "Можно ли смонтировать потолок после ремонта?",
    answer:
      "Да, мы работаем по готовой отделке: стены и пол остаются целыми. Монтаж комнаты 18–30 м² занимает от 3 до 5 часов.",
  },
  {
    question: "Как ухаживать за полотном?",
    answer:
      "Достаточно сухой мягкой ткани раз в полгода. Матовые полотна можно аккуратно мыть без абразивных средств.",
  },
  {
    question: "Что с гарантией?",
    answer:
      "10 лет на полотно и 2 года на монтажные работы. За это время устраним любой заводской брак или провис.",
  },
];

export default function IndexPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-3 sm:gap-4 lg:gap-6">
          <a href="#top" aria-label="DeLux — на главную">
            <Logo />
          </a>
          <nav aria-label="Основная навигация" className="hidden gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1">
              <TelegramLink />
              <WhatsAppLink />
            </div>
            <a
              href="tel:+79503599291"
              aria-label="Позвонить: +7 (950) 359-92-91"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone aria-hidden className="size-4 shrink-0" />
              <span className="hidden min-[380px]:inline">+7 (950) 359-92-91</span>
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <a href="#lead-form">
                Заказать замер
                <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/hero-ceiling.jpg"
              alt="Интерьер с натяжным потолком — фон первого экрана"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
          </div>
          <div className="container flex min-h-[calc(100svh-4rem)] flex-col py-7">
            <div className="max-w-2xl space-y-7">
              <Badge
                variant="outline"
                className="max-w-full border-primary/40 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
              >
                Монтаж за 1 день · Гарантия до 10 лет
              </Badge>
              <h1 className="text-balance text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Натяжные потолки, которые меняют представление о{" "}
                <span className="text-primary">свете</span>
              </h1>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                Реализуем современные натяжные потолки и интегрированное
                освещение.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8 text-base">
                  <a href="#lead-form">
                    Получить расчёт
                    <ArrowRight aria-hidden />
                  </a>
                </Button>
              </div>
              <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-4">
                {[
                  ["3500+", "потолков смонтировано"],
                  ["15 мин", "на расчёт стоимости"],
                  ["4,9", "средняя оценка клиентов"],
                ].map(([value, label]) => (
                  <div key={label} className="space-y-1">
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-2xl font-bold text-primary">{value}</dd>
                    <dd className="text-sm text-muted-foreground">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Решения */}
        <section id="solutions" className="scroll-mt-20 py-20 sm:py-28">
          <div className="container space-y-14">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Конструктивные решения
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Детали, из которых собирается ваш потолок
              </h2>
              <p className="text-lg text-muted-foreground">
                Комбинируем профили, свет и полотна под геометрию комнаты и
                ваш сценарий освещения.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {SOLUTIONS.map((solution) => (
                <article
                  key={solution.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={solution.image}
                      alt={solution.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-xl font-semibold">{solution.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {solution.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Преимущества */}
        <section className="border-y border-white/5 bg-card/40 py-16 sm:py-20">
          <div className="container">
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {ADVANTAGES.map((advantage) => (
                <div key={advantage.title} className="flex flex-col gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <advantage.icon aria-hidden className="size-5" />
                  </div>
                  <h3 className="font-semibold">{advantage.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {advantage.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Лид-форма */}
        <section id="lead-form" className="scroll-mt-20 pb-20 sm:pb-28">
          <div className="container">
            <div className="grid gap-12 overflow-hidden rounded-3xl border bg-card p-6 sm:p-8 lg:p-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Замер и расчёт за 15 минут
                </h2>
                <p className="max-w-md text-lg text-muted-foreground">
                  Оставьте номер — приедем в удобное время, покажем образцы
                  полотен и сразу посчитаем итоговую стоимость.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Замер в день обращения или на следующий день",
                    "Точная смета с расценками по каждому пункту",
                    "Договор и гарантия до 10 лет — до выезда",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <BadgeCheck
                        aria-hidden
                        className="mt-0.5 size-5 shrink-0 text-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="tel:+79503599291"
                    className="inline-flex items-center gap-2 text-lg font-semibold text-primary transition-opacity hover:opacity-80"
                  >
                    <Phone aria-hidden className="size-5" />
                    +7 (950) 359-92-91
                  </a>
                  <div className="flex items-center gap-1">
                    <TelegramLink />
                    <WhatsAppLink />
                  </div>
                </div>
              </div>
              <LeadForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-white/5 py-20 sm:py-28">
          <div className="container grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Вопросы и ответы
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Что обычно спрашивают перед замером
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10">
        <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Logo />
          <nav aria-label="Навигация в подвале" className="flex gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DeLux
          </p>
        </div>
      </footer>

    </div>
  );
}
