import { useEffect, useMemo, useState } from 'react'
import {
  Lock,
  Inbox,
  MapPin,
  Tag,
  MessageCircle,
  Phone,
  Mail,
  Trash2,
  Search,
  AlertTriangle,
  Link as LinkIcon,
  Quote,
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../lib/supabase.js'

const STATUTS = [
  { value: 'nouvelle', label: 'Nouvelle' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'retenue', label: 'Retenue' },
  { value: 'filmee', label: 'Filmée' },
  { value: 'refusee', label: 'Refusée' },
]

const statutLabel = (v) => STATUTS.find((s) => s.value === v)?.label ?? v

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Admin() {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setChecking(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  if (!isSupabaseConfigured) {
    return (
      <section className="section form-section">
        <div className="container narrow center">
          <h1>Espace équipe</h1>
          <p className="muted">Le site n'est pas encore connecté à Supabase.</p>
        </div>
      </section>
    )
  }

  if (checking) {
    return (
      <section className="section form-section">
        <div className="container narrow center">
          <p className="muted">Chargement…</p>
        </div>
      </section>
    )
  }

  return session ? <Dashboard session={session} /> : <Login />
}

/* ---------- Connexion ---------- */

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('idle')

  const handleLogin = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setStatus('error')
  }

  return (
    <section className="section form-section">
      <div className="container login-narrow">
        <form className="card form" onSubmit={handleLogin}>
          <div className="center">
            <div className="admin-lock">
              <Lock size={26} />
            </div>
            <h1 className="login-title">Espace équipe NOVA</h1>
            <p className="muted small">
              Réservé aux membres de l'équipe. Connecte-toi pour gérer les
              demandes.
            </p>
          </div>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="ton.email@gmail.com"
            />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </label>
          {status === 'error' && (
            <p className="form-error">
              <AlertTriangle size={17} />
              <span>Email ou mot de passe incorrect.</span>
            </p>
          )}
          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </section>
  )
}

/* ---------- Tableau de bord ---------- */

function Dashboard({ session }) {
  const [demandes, setDemandes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtre, setFiltre] = useState('toutes')
  const [recherche, setRecherche] = useState('')
  const [erreur, setErreur] = useState('')

  const charger = async () => {
    setLoading(true)
    setErreur('')
    const { data, error } = await supabase
      .from('demandes')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) {
      setErreur(
        "Impossible de charger les demandes. As-tu exécuté le script supabase/schema-admin.sql ?",
      )
    } else {
      setDemandes(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    charger()
  }, [])

  const changerStatut = async (id, statut) => {
    setDemandes((ds) => ds.map((d) => (d.id === id ? { ...d, statut } : d)))
    const { error } = await supabase.from('demandes').update({ statut }).eq('id', id)
    if (error) charger()
  }

  const supprimer = async (d) => {
    if (!window.confirm(`Supprimer définitivement la demande de ${d.nom_complet} ?`))
      return
    const { error } = await supabase.from('demandes').delete().eq('id', d.id)
    if (!error) setDemandes((ds) => ds.filter((x) => x.id !== d.id))
  }

  const compteurs = useMemo(() => {
    const c = { toutes: demandes.length }
    for (const s of STATUTS) c[s.value] = demandes.filter((d) => d.statut === s.value).length
    return c
  }, [demandes])

  const visibles = useMemo(() => {
    let list = demandes
    if (filtre !== 'toutes') list = list.filter((d) => d.statut === filtre)
    const q = recherche.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (d) =>
          d.nom_complet.toLowerCase().includes(q) ||
          d.ville.toLowerCase().includes(q) ||
          d.categorie.toLowerCase().includes(q) ||
          (d.cdej ?? '').toLowerCase().includes(q) ||
          d.telephone.includes(q),
      )
    }
    return list
  }, [demandes, filtre, recherche])

  return (
    <section className="section form-section admin">
      <div className="container">
        <div className="admin-head">
          <div>
            <h1>Demandes reçues</h1>
            <p className="muted">
              Connecté(e) : <strong>{session.user.email}</strong>
            </p>
          </div>
          <button
            className="btn btn-outline"
            onClick={() => supabase.auth.signOut()}
          >
            Se déconnecter
          </button>
        </div>

        {/* Compteurs */}
        <div className="admin-stats">
          <div className="admin-stat">
            <strong>{compteurs.toutes}</strong>
            <span>Total</span>
          </div>
          {STATUTS.map((s) => (
            <div className="admin-stat" key={s.value}>
              <strong>{compteurs[s.value]}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Filtres + recherche */}
        <div className="admin-toolbar">
          <div className="admin-tabs">
            <button
              className={filtre === 'toutes' ? 'tab active' : 'tab'}
              onClick={() => setFiltre('toutes')}
            >
              Toutes ({compteurs.toutes})
            </button>
            {STATUTS.map((s) => (
              <button
                key={s.value}
                className={filtre === s.value ? 'tab active' : 'tab'}
                onClick={() => setFiltre(s.value)}
              >
                {s.label} ({compteurs[s.value]})
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <Search size={17} />
            <input
              className="admin-search"
              placeholder="Rechercher (nom, ville, CDEJ, téléphone…)"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>
        </div>

        {erreur && (
          <p className="form-error">
            <AlertTriangle size={17} /> <span>{erreur}</span>
          </p>
        )}
        {loading && <p className="muted center">Chargement des demandes…</p>}
        {!loading && visibles.length === 0 && !erreur && (
          <div className="card center empty-box">
            <Inbox size={44} className="empty-icon" />
            <p className="muted">
              {demandes.length === 0
                ? "Aucune demande reçue pour l'instant. Partage le site aux jeunes !"
                : 'Aucune demande ne correspond à ce filtre.'}
            </p>
          </div>
        )}

        <div className="admin-list">
          {visibles.map((d) => (
            <article className={`card demande statut-${d.statut}`} key={d.id}>
              <header className="demande-head">
                <div>
                  <h3>
                    {d.nom_complet} <span className="muted">· {d.age} ans</span>
                  </h3>
                  <p className="muted small meta">
                    <MapPin size={14} />
                    <span>
                      {d.ville}
                      {d.membre_cdej && d.cdej ? ` · CDEJ ${d.cdej}` : ''}
                      {' · '}
                      {formatDate(d.created_at)}
                    </span>
                  </p>
                </div>
                <span className={`badge-statut badge-${d.statut}`}>
                  {statutLabel(d.statut)}
                </span>
              </header>

              <p className="demande-cat">
                <Tag size={15} /> {d.categorie}
              </p>
              <p className="demande-desc">{d.description}</p>
              {d.motivation && (
                <p className="demande-extra">
                  <Quote size={14} /> <strong>Motivation :</strong>{' '}
                  {d.motivation}
                </p>
              )}
              {d.lien && (
                <p className="demande-extra">
                  <LinkIcon size={14} /> <strong>Lien :</strong>{' '}
                  <a href={d.lien} target="_blank" rel="noreferrer" className="link">
                    {d.lien}
                  </a>
                </p>
              )}

              <footer className="demande-actions">
                <a
                  className="btn btn-outline btn-sm"
                  href={`https://wa.me/${d.telephone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <a className="btn btn-outline btn-sm" href={`tel:${d.telephone}`}>
                  <Phone size={15} /> {d.telephone}
                </a>
                {d.email && (
                  <a className="btn btn-outline btn-sm" href={`mailto:${d.email}`}>
                    <Mail size={15} /> Email
                  </a>
                )}
                <span className="spacer" />
                <label className="statut-select">
                  Statut
                  <select
                    value={d.statut}
                    onChange={(e) => changerStatut(d.id, e.target.value)}
                  >
                    {STATUTS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => supprimer(d)}
                  aria-label="Supprimer la demande"
                >
                  <Trash2 size={15} />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
