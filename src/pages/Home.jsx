import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Rocket,
  Play,
  User,
  Mic,
  Sparkles,
  Palette,
  Briefcase,
  Wrench,
  Shirt,
  Trophy,
  Lightbulb,
  Check,
} from 'lucide-react'
import { TikTokIcon } from '../App.jsx'
import Reveal from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'

const TIKTOK_URL = 'https://www.tiktok.com/@nova.la.voix.des'

const CATEGORIES = [
  { Icon: Mic, label: 'Musique & Chant' },
  { Icon: Sparkles, label: 'Danse' },
  { Icon: Palette, label: 'Art & Dessin' },
  { Icon: Briefcase, label: 'Entrepreneuriat' },
  { Icon: Wrench, label: 'Technique & Artisanat' },
  { Icon: Shirt, label: 'Mode & Stylisme' },
  { Icon: Trophy, label: 'Sport' },
  { Icon: Lightbulb, label: 'Initiative sociale' },
]

const TALENTS_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=75',
    alt: 'Jeune artiste sur scène avec un micro',
    label: 'Musique & Scène',
  },
  {
    src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=75',
    alt: 'Pinceaux et peinture colorée',
    label: 'Art & Créativité',
  },
  {
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=75',
    alt: 'Jeunes entrepreneurs devant un ordinateur',
    label: 'Tech & Entrepreneuriat',
  },
]

const EQUIPE = [
  {
    photo: '/equipe/initiateur.jpg',
    nom: 'KOMADAN Josué Kossivi Mawuli',
    role: 'Initiateur du projet',
    desc: "À l'origine de l'idée NOVA. Voix off, cadrage, montage vidéo et direction du projet.",
  },
  {
    photo: '/equipe/collaboratrice.jpg',
    nom: 'TCHEVI Ayawa Dorcas',
    role: 'Co-porteuse du projet',
    desc: "Co-porteuse de NOVA. Organisation, repérage des talents et animation des contenus.",
  },
]

function TeamCard({ membre, delay }) {
  const [imgError, setImgError] = useState(false)
  return (
    <Reveal delay={delay}>
      <div className="team-card">
        {imgError ? (
          <div className="team-photo team-fallback">
            <User size={56} />
          </div>
        ) : (
          <img
            className="team-photo"
            src={membre.photo}
            alt={`${membre.nom} — ${membre.role}`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <h3>{membre.nom}</h3>
        <p className="team-role">{membre.role}</p>
        <p className="team-desc">{membre.desc}</p>
      </div>
    </Reveal>
  )
}

const fmtMillion = (n) =>
  n >= 1000000 ? '1M+' : n >= 1000 ? `${Math.round(n / 1000)}K` : `${Math.round(n)}`

const VIDEO_ID = 'M7iH5EhS3aw'
const VIDEO_TITLE = "À 18 ans, il dirige son propre atelier de cordonnerie à Lomé !"
const VIDEO_URL = `https://youtu.be/${VIDEO_ID}`

function VideoCard() {
  return (
    <div className="video-card">
      <div className="video-frame">
        <iframe
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&playsinline=1&rel=0&modestbranding=1`}
          title={VIDEO_TITLE}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <a
          className="video-overlay"
          href={VIDEO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Regarder le reportage sur YouTube"
        >
          <span className="video-tag">Reportage NOVA</span>
          <span className="video-yt">
            <Play size={15} fill="currentColor" /> Regarder sur YouTube
          </span>
        </a>
      </div>
      <p className="video-title">{VIDEO_TITLE}</p>
      <div className="phone-stats">
        <div>
          <strong>100K+</strong>
          <span>vues</span>
        </div>
        <div>
          <strong>80 000 F</strong>
          <span>de soutien reçu</span>
        </div>
        <div>
          <strong>#1</strong>
          <span>vidéo virale</span>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="badge anim anim-d1">
              <Rocket size={15} /> Déjà +100 000 vues sur TikTok
            </span>
            <h1 className="anim anim-d2">
              Ton talent mérite
              <br />
              d'être <span className="accent">vu.</span>
            </h1>
            <p className="anim anim-d3">
              NOVA met en lumière les jeunes talents des CDEJ et des
              communautés : musique, art, entrepreneuriat, technique… Fais ta
              demande, on vient te filmer, et ton histoire inspire des milliers
              de jeunes.
            </p>
            <div className="hero-actions anim anim-d4">
              <Link to="/postuler" className="btn btn-primary btn-lg">
                Faire une demande
              </Link>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-lg"
              >
                <TikTokIcon /> Voir nos vidéos
              </a>
            </div>
          </div>

          <div className="hero-card anim anim-d5">
            <VideoCard />
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="stats">
        <div className="container stats-inner">
          <Reveal delay={0}>
            <CountUp end={100} />
            <span>jeunes à valoriser</span>
          </Reveal>
          <Reveal delay={100}>
            <CountUp end={30} suffix="+" />
            <span>mises en relation prévues</span>
          </Reveal>
          <Reveal delay={200}>
            <CountUp end={1000000} format={fmtMillion} />
            <span>personnes à toucher</span>
          </Reveal>
          <Reveal delay={300}>
            <CountUp end={100} suffix="%" />
            <span>gratuit pour les jeunes</span>
          </Reveal>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="section" id="comment">
        <div className="container">
          <Reveal>
            <h2>Comment ça marche ?</h2>
            <p className="section-sub">
              Trois étapes simples pour passer sur NOVA.
            </p>
          </Reveal>
          <div className="steps">
            <Reveal delay={0}>
              <div className="step">
                <span className="step-num">1</span>
                <h3>Fais ta demande</h3>
                <p>
                  Remplis le formulaire en 3 minutes : ton nom, ton talent ou
                  ton initiative, et comment te joindre.
                </p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="step">
                <span className="step-num">2</span>
                <h3>On te contacte</h3>
                <p>
                  L'équipe NOVA étudie ta demande, te contacte et organise le
                  tournage près de chez toi ou dans ton CDEJ.
                </p>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="step">
                <span className="step-num">3</span>
                <h3>Ton histoire inspire</h3>
                <p>
                  Ta vidéo ou ton podcast est diffusé sur nos réseaux et peut
                  t'ouvrir des portes : mentorat, soutien, formations,
                  collaborations.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal className="center" variant="zoom">
            <Link to="/postuler" className="btn btn-primary btn-lg">
              Je fais ma demande maintenant
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <h2>Tous les talents sont les bienvenus</h2>
            <p className="section-sub">
              Peu importe ton domaine, si tu es en action, NOVA veut te montrer.
            </p>
          </Reveal>
          <div className="chips">
            {CATEGORIES.map(({ Icon, label }, i) => (
              <Reveal key={label} delay={i * 70} variant="zoom">
                <span className="chip">
                  <Icon size={16} /> {label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LA JEUNESSE EN ACTION */}
      <section className="section">
        <div className="container">
          <Reveal>
            <h2>La jeunesse en action</h2>
            <p className="section-sub">
              Musique, art, entrepreneuriat, technique… voilà ce que NOVA met
              en lumière.
            </p>
          </Reveal>
          <div className="gallery">
            {TALENTS_IMAGES.map((img, i) => (
              <Reveal key={img.label} delay={i * 140}>
                <figure className="gallery-item">
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <figcaption>{img.label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section className="section section-alt" id="apropos">
        <div className="container about">
          <Reveal variant="left">
            <h2>C'est quoi NOVA ?</h2>
            <p>
              <strong>NOVA — La Voix des Jeunes</strong> est un projet
              médiatique porté par des jeunes, pour les jeunes. Beaucoup de
              jeunes talentueux restent invisibles autour de nous. NOVA leur
              donne la parole et montre des exemples réels, proches et
              accessibles — l'inspiration vient du vécu, pas des discours.
            </p>
            <ul className="nova-list">
              <li>
                <strong>N</strong>ourrir le potentiel
              </li>
              <li>
                <strong>O</strong>ser l'excellence
              </li>
              <li>
                <strong>V</strong>ivre sa créativité
              </li>
              <li>
                <strong>A</strong>pporter des solutions
              </li>
            </ul>
          </Reveal>
          <Reveal variant="right" delay={120} className="about-card">
            <h3>Pourquoi faire ta demande ?</h3>
            <ul className="check-list">
              <li>
                <Check size={17} /> Ta vidéo vue par des milliers de personnes
              </li>
              <li>
                <Check size={17} /> Possibilité de soutien concret et de
                mentorat
              </li>
              <li>
                <Check size={17} /> Une mise en valeur professionnelle et
                gratuite
              </li>
              <li>
                <Check size={17} /> Tu deviens un modèle pour d'autres jeunes
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* LES INITIATEURS */}
      <section className="section" id="equipe">
        <div className="container">
          <Reveal>
            <h2>Les initiateurs du projet</h2>
            <p className="section-sub">
              Des jeunes engagés, au service des talents de leur génération.
            </p>
          </Reveal>
          <div className="team">
            {EQUIPE.map((m, i) => (
              <TeamCard key={m.role} membre={m} delay={i * 140} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-banner">
        <div className="container center">
          <Reveal variant="zoom">
            <h2>Prêt(e) à faire entendre ta voix ?</h2>
            <p>La demande est gratuite et prend moins de 3 minutes.</p>
            <Link to="/postuler" className="btn btn-white btn-lg">
              Faire une demande
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
