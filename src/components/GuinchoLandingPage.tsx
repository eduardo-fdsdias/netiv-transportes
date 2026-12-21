import { useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  Bike,
  Banknote,
  CarFront,
  Clock3,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  Zap,
  X,
} from 'lucide-react'
import '../GuinchoLandingPage.css'
import fotoVan from '../assets/van-sprinter.webp'
import fotoPorsche from '../assets/porsche-cayenne.webp'
import fotoDuster from '../assets/renault-duster.webp'
import fotoChuva from '../assets/journey-chuva.webp'
import fotoNoite from '../assets/noite-gol-moto.webp'
import atendimentoUtilitario from '../assets/atendimento-utilitario.webp'
import heroFoto from '../assets/hero-porsche-plataforma.webp'
import heroFotoMobile from '../assets/hero-porsche-plataforma-mobile.webp'
import regions from '../data/regions.json'
import {
  BASE_PATH,
  CNPJ,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_NUMBER,
} from '../data/site'
import {
  readTrafficAttribution,
  whatsAppSourceMessage,
  type TrafficAttribution,
} from '../lib/attribution'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

const DEFAULT_ATTRIBUTION: TrafficAttribution = {
  reference: 'SITE',
  analyticsValue: 'site_or_other',
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.6 1.4h.1C18.7 23.7 24 18.4 24 11.9c0-3.2-1.2-6.2-3.5-8.4ZM12.1 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.9 1 1-3.8-.2-.4a9.8 9.8 0 1 1 8.5 4.8Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.9-1.6.1-.2.1-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 3 0 1.8 1.3 3.5 1.5 3.7.2.3 2.6 4 6.3 5.6 2.3 1 3.2 1.1 4.4.9.7-.1 1.8-.7 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const faqItems = [
  {
    question: 'O atendimento funciona 24 horas?',
    answer: 'Sim. A Netiv Guinchos recebe solicitações 24 horas por dia, todos os dias, conforme disponibilidade no momento do chamado.',
  },
  {
    question: 'Quais veículos o guincho transporta?',
    answer: 'Atendemos carros, motos e veículos utilitários leves. Informe o modelo e a condição do veículo para confirmarmos o atendimento.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos Pix, cartão de crédito e cartão de débito.',
  },
  {
    question: 'Quais regiões são atendidas?',
    answer: 'Atendemos São Bernardo do Campo e cidades do ABC Paulista. Rotas para outras regiões e litoral são avaliadas sob consulta.',
  },
  {
    question: 'Quanto custa um guincho em São Bernardo do Campo?',
    answer: 'O valor depende do local de retirada, do destino, da distância e do tipo de veículo. Envie esses dados pelo WhatsApp e receba o orçamento antes do serviço.',
  },
  {
    question: 'Quanto tempo o guincho demora para chegar?',
    answer: 'Em média, chegamos em até 15 minutos. O tempo pode variar com trânsito, distância e disponibilidade no momento; informamos a previsão de chegada no primeiro contato.',
  },
  {
    question: 'Vocês fazem reboque de carro e moto?',
    answer: 'Sim. Fazemos reboque em guincho plataforma para carros, motos e utilitários leves, em caso de pane mecânica, pane elétrica, colisão ou transporte programado para oficina.',
  },
]

type GuinchoLandingPageProps = {
  pathname?: string
}

const SITE = 'https://netivtransportes.com.br'

const localRegionPages = regions.filter((item) => item.slug.startsWith('guincho-24h-') && item.city !== 'ABC Paulista')
const coastRegionPages = regions.filter((item) => item.slug.startsWith('guincho-para-'))
const nearMeCoastPages = regions.filter((item) => item.slug.startsWith('guincho-perto-de-mim-'))

export function GuinchoLandingPage({ pathname = '/guincho-agora' }: GuinchoLandingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [attribution, setAttribution] = useState<TrafficAttribution>(DEFAULT_ATTRIBUTION)
  const normalizedPath = pathname.replace(/\/$/, '')
  const region = regions.find((item) => `/${item.slug}` === normalizedPath)
  const isNearMeCoast = Boolean(region?.slug.startsWith('guincho-perto-de-mim-'))
  const isCoastRoute = Boolean(region?.slug.startsWith('guincho-para-')) || isNearMeCoast
  const isAbcPage = region?.slug === 'guincho-24h-abc-paulista' || region?.slug === 'guincho-perto-de-mim'
  const heroTitle = region
    ? isNearMeCoast
      ? `Guincho perto de mim ${['Serra de Santos', 'Baixada Santista'].includes(region.city) ? 'na' : 'em'} ${region.city}`
      : isCoastRoute
      ? `Guincho para ${region.city}`
      : isAbcPage
        ? 'Guincho 24h no ABC Paulista'
        : `Guincho 24h em ${region.city}`
    : 'Guincho 24h em São Bernardo do Campo e na Grande São Paulo'
  // Destaque em "Guincho 24h" (ou "Guincho" nas rotas do litoral); o local vem menor na linha de baixo
  const heroSplit = heroTitle.match(/^(Guincho(?: 24h)?) (.+)$/)
  const heroHighlight = heroSplit ? heroSplit[1] : heroTitle
  const heroPlace = heroSplit ? heroSplit[2] : ''
  const heroLead = region?.description || 'Atendimento: rodovias Anchieta e Imigrantes.'
  // Nas rotas do litoral a base fica em São Bernardo: não repetimos a média de 15 min do ABC
  const coastArrivalAnswer = 'Depende da distância até a nossa base em São Bernardo do Campo, do trânsito nas rodovias e da disponibilidade no momento. Informamos a previsão possível no primeiro contato, antes de qualquer saída.'
  const baseFaqItems = isCoastRoute
    ? faqItems.map((item) => item.question === 'Quanto tempo o guincho demora para chegar?' ? { ...item, answer: coastArrivalAnswer } : item)
    : faqItems
  const pageFaqItems = region
    ? [{ question: region.question, answer: region.answer }, ...baseFaqItems]
    : faqItems

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAttribution(readTrafficAttribution()))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const whatsappHref = useMemo(
    () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsAppSourceMessage(attribution))}`,
    [attribution],
  )

  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const target = document.querySelector('.tow-hero-actions')
    if (!target || !('IntersectionObserver' in window)) {
      setShowSticky(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), { threshold: 0 })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const trackContact = (channel: 'whatsapp' | 'phone', position: string) => {
    if (!window.gtag) return

    window.gtag('event', `${channel}_click`, {
      traffic_source: attribution.analyticsValue,
      campaign_id: attribution.campaignId || 'not_informed',
      button_position: position,
    })

    if (channel === 'whatsapp') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18419198979/XYYjCJWx5PAcEIPY-s5E',
      })
    }
  }

  const pageUrl = region ? `${SITE}/${region.slug}/` : `${SITE}/`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutomotiveBusiness',
        '@id': `${SITE}/#empresa`,
        name: 'Netiv Guinchos',
        alternateName: ['NETIV GUINCHOS', 'Netiv Transportes'],
        description: 'Guincho plataforma e reboque 24 horas para carros, motos e utilitários leves em São Bernardo do Campo e no ABC Paulista.',
        url: `${SITE}/`,
        image: new URL(atendimentoUtilitario, SITE).href,
        logo: `${SITE}/favicon.svg`,
        telephone: '+55 11 95027-7401',
        taxID: CNPJ,
        sameAs: [INSTAGRAM_URL],
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Bernardo do Campo',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        areaServed: [
          'São Bernardo do Campo',
          'Santo André',
          'São Caetano do Sul',
          'Diadema',
          'Mauá',
          'Ribeirão Pires',
          'Rio Grande da Serra',
        ],
        openingHours: 'Mo-Su 00:00-23:59',
        paymentAccepted: 'Pix, cartão de crédito, cartão de débito',
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#servico`,
        name: heroTitle,
        serviceType: 'Guincho e reboque 24 horas',
        url: pageUrl,
        provider: { '@id': `${SITE}/#empresa` },
        areaServed: region && !isAbcPage ? region.city : 'ABC Paulista',
      },
      ...(region
        ? [{
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: region.title, item: pageUrl },
            ],
          }]
        : []),
      {
        '@type': 'FAQPage',
        mainEntity: pageFaqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }

  return (
    <div className="tow-landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="tow-skip" href="#conteudo">Ir para o conteúdo</a>

      <div className="tow-topbar">
        <div className="tow-shell tow-topbar-inner">
          <span><Clock3 aria-hidden="true" /> Atendimento 24 horas • todos os dias</span>
          <div>
            <a href={PHONE_TEL} onClick={() => trackContact('phone', 'topbar')}><Phone aria-hidden="true" /> {PHONE_DISPLAY}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {INSTAGRAM_HANDLE}</a>
          </div>
        </div>
      </div>

      <header className="tow-header">
        <div className="tow-shell tow-header-inner">
          <a className="tow-brand" href={BASE_PATH} aria-label="Netiv Guinchos — página inicial">
            <span className="tow-brand-mark"><Truck aria-hidden="true" /></span>
            <span><strong>NETIV</strong><small>GUINCHOS</small></span>
          </a>

          <button className="tow-menu-button" type="button" aria-expanded={menuOpen} aria-controls="tow-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">Abrir menu</span>
          </button>

          <nav id="tow-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Navegação principal">
            <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
            <a href="#regioes" onClick={() => setMenuOpen(false)}>Regiões</a>
            <a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
          </nav>

          <a className="tow-button tow-button-header" href={PHONE_TEL} onClick={() => trackContact('phone', 'header')}>
            <Phone aria-hidden="true" /> Ligar {PHONE_DISPLAY.replace('+55 ', '')}
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section className="tow-hero">
          <img
            className="tow-hero-bg"
            src={heroFoto}
            srcSet={`${heroFotoMobile} 900w, ${heroFoto} 1600w`}
            sizes="100vw"
            alt="Guincho plataforma da Netiv transportando um Porsche Cayenne branco"
            width="1600"
            height="900"
            fetchPriority="high"
          />
          <div className="tow-shell tow-hero-grid">
            <div className="tow-hero-copy">
              <h1><em>{heroHighlight}</em>{heroPlace && <> <span className="tow-h1-place">{heroPlace}</span></>}</h1>
              <p className="tow-h1-sub">Fale direto com a Netiv.</p>
              <p className="tow-hero-lead">{heroLead}</p>

              <div className="tow-hero-actions">
                <a className="tow-cta tow-cta-call" href={PHONE_TEL} onClick={() => trackContact('phone', 'hero')}>
                  <Phone aria-hidden="true" fill="currentColor" strokeWidth={0} /> <span>Ligar agora</span>
                </a>
                <a className="tow-cta tow-cta-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp" onClick={() => trackContact('whatsapp', 'hero')}>
                  <WhatsAppIcon /> <span>WhatsApp</span>
                </a>
              </div>
              <div className="tow-promise">
                {!isCoastRoute && (
                  <div className="tow-promise-item">
                    <Clock3 aria-hidden="true" />
                    <span><strong>Em até 15 min*</strong><small>Chegamos em você</small></span>
                  </div>
                )}
                <a className="tow-promise-item" href={PHONE_TEL} onClick={() => trackContact('phone', 'promise')}>
                  <Zap aria-hidden="true" />
                  <span><strong>Na hora</strong><small>Orçamento por telefone</small></span>
                </a>
              </div>
              <p className="tow-help-text">{!isCoastRoute && '*Média de chegada dos nossos atendimentos. '}Informe veículo, retirada e destino.</p>
            </div>

            <div className="tow-hero-visual">
              <div className="tow-proof-card">
                <BadgeCheck aria-hidden="true" />
                <span><strong>Atendimento real Netiv</strong><small>São Bernardo do Campo • ABC</small></span>
              </div>
            </div>
          </div>
        </section>

        {region && (
          <section className="tow-section tow-regional-detail">
            <div className="tow-shell tow-regional-grid">
              <div>
                <p className="tow-kicker">Atendimento regional</p>
                <h2>{region.heading}</h2>
              </div>
              <div>
                {region.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <a className="tow-text-link" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContact('whatsapp', 'regional_detail')}>Consultar atendimento em {region.city} <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </section>
        )}

        <section id="como-funciona" className="tow-section tow-steps" aria-labelledby="como-funciona-titulo">
          <div className="tow-shell">
            <div className="tow-section-heading">
              <p className="tow-kicker">Como funciona</p>
              <h2 id="como-funciona-titulo">Do chamado à entrega, sem complicação</h2>
            </div>
            <ol className="tow-steps-list">
              <li>
                <span className="tow-step-number" aria-hidden="true">1</span>
                <h3>Ligue ou chame no WhatsApp</h3>
                <p>Atendimento 24 horas, todos os dias, direto com a equipe da Netiv.</p>
              </li>
              <li>
                <span className="tow-step-number" aria-hidden="true">2</span>
                <h3>Receba o orçamento na hora</h3>
                <p>Informe onde o veículo está, o destino e o modelo. O valor é combinado antes do serviço.</p>
              </li>
              <li>
                <span className="tow-step-number" aria-hidden="true">3</span>
                <h3>{isCoastRoute ? 'Rota combinada com você' : 'Chegamos até você'}</h3>
                <p>{isCoastRoute ? 'Data, horário e previsão de chegada são confirmados no atendimento.' : 'Com guincho plataforma próprio, direto no local do veículo.'}</p>
              </li>
            </ol>
            <div className="tow-steps-cta">
              <a className="tow-cta tow-cta-call tow-cta-inline" href={PHONE_TEL} onClick={() => trackContact('phone', 'steps')}>
                <Phone aria-hidden="true" fill="currentColor" strokeWidth={0} /> <span>Ligar agora · {PHONE_DISPLAY.replace('+55 ', '')}</span>
              </a>
            </div>
          </div>
        </section>

        <section id="servicos" className="tow-section tow-services">
          <div className="tow-shell">
            <div className="tow-section-heading">
              <p className="tow-kicker">Atendimento sob medida</p>
              <h2>Guincho plataforma e reboque para carros, motos e utilitários</h2>
              <p>Ligue ou chame no WhatsApp: confirmamos o atendimento e passamos o orçamento na hora.</p>
            </div>

            <div className="tow-service-grid">
              <article><CarFront aria-hidden="true" /><h3>Carros</h3><p>Pane, veículo sem funcionamento e transporte programado.</p></article>
              <article><Bike aria-hidden="true" /><h3>Motos</h3><p>Remoção e transporte com confirmação das condições do veículo.</p></article>
              <article><Truck aria-hidden="true" /><h3>Utilitários leves</h3><p>Atendimento sujeito às dimensões, peso e condição do veículo.</p></article>
            </div>
          </div>
        </section>

        <section className="tow-section tow-real-work">
          <div className="tow-shell tow-real-grid">
            <div className="tow-real-copy">
              <p className="tow-kicker">Fotos de atendimentos reais</p>
              <h2>O guincho que aparece aqui é o que vai atender você.</h2>
              <p>Sem imagens genéricas de banco. A Netiv trabalha com equipamento próprio e atendimento direto.</p>
              <a className="tow-text-link" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContact('whatsapp', 'real_work')}>
                Consultar disponibilidade <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="tow-gallery">
              <figure className="tow-gallery-main"><img src={fotoVan} alt="Guincho plataforma da Netiv transportando uma van no ABC Paulista" width="1000" height="562" loading="lazy" /></figure>
              <figure><img src={fotoPorsche} alt="Guincho plataforma transportando um SUV com cuidado" width="1000" height="562" loading="lazy" /></figure>
              <figure><img src={fotoDuster} alt="Guincho Netiv transportando uma SUV Renault Duster" width="1000" height="562" loading="lazy" /></figure>
              <figure><img src={fotoChuva} alt="Atendimento de guincho sob chuva, transportando um SUV" width="1000" height="562" loading="lazy" /></figure>
              <figure><img src={fotoNoite} alt="Atendimento noturno de guincho com carro e moto na plataforma" width="1000" height="562" loading="lazy" /></figure>
            </div>
          </div>
        </section>

        <section id="regioes" className="tow-section tow-areas">
          <div className="tow-shell tow-area-grid">
            <div>
              <p className="tow-kicker">Regiões atendidas</p>
              <h2>Guincho no ABC Paulista: cidades atendidas</h2>
              <p>Atendimento no ABC Paulista e região, conforme disponibilidade. Para litoral e outros destinos, consulte o deslocamento.</p>
            </div>
            <div>
              <ul>
                {localRegionPages.map((item) => <li key={item.slug}><a href={`${BASE_PATH}${item.slug}/`}><MapPin aria-hidden="true" /> {item.city}</a></li>)}
                <li><a href={`${BASE_PATH}guincho-24h-abc-paulista/`}><MapPin aria-hidden="true" /> Todo o ABC Paulista</a></li>
                <li><a href={`${BASE_PATH}guincho-perto-de-mim/`}><MapPin aria-hidden="true" /> Guincho perto de mim</a></li>
                <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContact('whatsapp', 'other_region')}><MapPin aria-hidden="true" /> Outras regiões sob consulta</a></li>
              </ul>
              <div className="tow-route-links" aria-label="Rotas para o litoral">
                <strong>Rotas para o litoral:</strong>
                {coastRegionPages.map((item) => <a key={item.slug} href={`${BASE_PATH}${item.slug}/`}>{item.city}</a>)}
              </div>
              <div className="tow-route-links" aria-label="Guincho perto de mim no litoral">
                <strong>Guincho perto de mim no litoral:</strong>
                {nearMeCoastPages.map((item) => <a key={item.slug} href={`${BASE_PATH}${item.slug}/`}>{item.city}</a>)}
              </div>
            </div>
          </div>
        </section>

        <section className="tow-section tow-confidence">
          <div className="tow-shell tow-confidence-grid">
            <div>
              <p className="tow-kicker">Credibilidade que você pode verificar</p>
              <h2>Informação clara antes do atendimento</h2>
            </div>
            <div className="tow-confidence-items">
              <div><ShieldCheck aria-hidden="true" /><span><strong>CNPJ ativo</strong><small>{CNPJ}</small></span></div>
              <div><Truck aria-hidden="true" /><span><strong>Guincho próprio</strong><small>Fotos reais no site</small></span></div>
              <div><Banknote aria-hidden="true" /><span><strong>Formas de pagamento</strong><small>Pix, crédito e débito</small></span></div>
            </div>
          </div>
        </section>

        <section id="duvidas" className="tow-section tow-faq">
          <div className="tow-shell tow-faq-grid">
            <div>
              <p className="tow-kicker">Dúvidas rápidas</p>
              <h2>Perguntas sobre guincho e reboque 24h</h2>
              <p>Tenha em mãos o modelo do veículo, local de retirada, destino e condição atual. Isso agiliza a consulta.</p>
            </div>
            <div className="tow-accordions">
              {pageFaqItems.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="tow-final-cta">
          <div className="tow-shell tow-final-inner">
            <div>
              <p className="tow-kicker">Precisa de atendimento?</p>
              <h2>Consulte agora seu guincho.</h2>
              <p>Ligue e receba o orçamento na hora. Atendimento 24 horas.</p>
            </div>
            <div className="tow-final-actions">
              <a className="tow-cta tow-cta-call" href={PHONE_TEL} onClick={() => trackContact('phone', 'final')}>
                <Phone aria-hidden="true" fill="currentColor" strokeWidth={0} /> <span>Ligar agora</span>
              </a>
              <a className="tow-cta tow-cta-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp" onClick={() => trackContact('whatsapp', 'final')}>
                <WhatsAppIcon /> <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="tow-footer">
        <div className="tow-shell tow-footer-grid">
          <div className="tow-brand tow-brand-footer"><span className="tow-brand-mark"><Truck aria-hidden="true" /></span><span><strong>NETIV</strong><small>GUINCHOS</small></span></div>
          <p>{region ? heroTitle : 'Guincho e reboque 24 horas em São Bernardo do Campo e ABC Paulista.'}</p>
          <div><a href={`${BASE_PATH}politica-de-privacidade/`}>Política de Privacidade</a><span>•</span><span>CNPJ {CNPJ}</span></div>
        </div>
      </footer>

      <a className={`tow-floating-whatsapp${showSticky ? '' : ' is-hidden'}`} href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Solicitar orçamento pelo WhatsApp" onClick={() => trackContact('whatsapp', 'floating')}>
        <WhatsAppIcon /><span>Chamar no WhatsApp</span>
      </a>
      <a className={`tow-floating-call${showSticky ? '' : ' is-hidden'}`} href={PHONE_TEL} aria-label="Ligar agora" onClick={() => trackContact('phone', 'floating')}>
        <Phone aria-hidden="true" fill="currentColor" strokeWidth={0} /><span>Ligar agora</span>
      </a>
    </div>
  )
}
