import type { Metadata } from 'next';
import { isValidLocale, getDictionary } from '@/lib/i18n';
import type { Locale } from '@/lib/types';
import { Stars, Mail, Sparkles } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale as Locale);
  return { title: `About - ${dict.siteTitle}`, description: dict.siteTagline };
}

const aboutContent: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  en: { title: 'About Us', intro: 'Free online tools for everyone!', sections: [{ h: 'What We Offer', p: 'Daily horoscope readings for all 12 zodiac signs. Love, money, health and luck.' }, { h: 'Our Mission', p: 'Our goal is to provide useful, free tools that anyone can use without registration or downloads.' }, { h: 'Contact', p: "Have feedback? We'd love to hear from you!" }] },
  es: { title: 'Acerca de Nosotros', intro: '¡Herramientas gratuitas para todos!', sections: [{ h: 'Lo que Ofrecemos', p: 'Horóscopo diario para los 12 signos. Amor, dinero, salud y suerte.' }, { h: 'Nuestra Misión', p: 'Proporcionar herramientas útiles y gratuitas que cualquiera pueda usar sin registro.' }, { h: 'Contacto', p: '¿Tienes comentarios? ¡Nos encantaría saber de ti!' }] },
  pt: { title: 'Sobre Nós', intro: 'Ferramentas gratuitas para todos!', sections: [{ h: 'O que Oferecemos', p: 'Horóscopo diário para os 12 signos. Amor, dinheiro, saúde e sorte.' }, { h: 'Nossa Missão', p: 'Nosso objetivo é fornecer ferramentas úteis e gratuitas.' }, { h: 'Contato', p: 'Tem feedback? Adoraríamos ouvir você!' }] },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return null;
  const content = aboutContent[locale] || aboutContent.en;
  return (<div className="mx-auto max-w-3xl px-4 py-8"><div className="mb-8 text-center"><Stars className="mx-auto mb-4 h-12 w-12 text-primary" /><h1 className="mb-2 text-3xl font-bold">{content.title}</h1><p className="text-lg text-muted-foreground">{content.intro}</p></div><div className="space-y-6">{content.sections.map((s,i) => (<section key={i}><h2 className="mb-2 text-xl font-semibold">{s.h}</h2><p className="leading-relaxed text-muted-foreground">{s.p}</p></section>))}</div><div className="mt-6 flex items-center gap-2 rounded-lg border bg-card p-4"><Mail className="h-5 w-5 text-primary" /><a href="mailto:hello@horoscopo.vercel.app" className="text-primary hover:underline">hello@horoscopo.vercel.app</a></div></div>);
}
