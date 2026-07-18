import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Star, AlertTriangle, Check } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../lib/supabase.js'

const CATEGORIES = [
  'Musique & Chant',
  'Danse',
  'Art & Dessin',
  'Entrepreneuriat',
  'Technique & Artisanat',
  'Mode & Stylisme',
  'Sport',
  'Initiative sociale',
  'Autre',
]

const INITIAL = {
  nom_complet: '',
  age: '',
  telephone: '',
  email: '',
  ville: '',
  membre_cdej: 'non',
  cdej: '',
  categorie: '',
  description: '',
  lien: '',
  motivation: '',
}

export default function Postuler() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!isSupabaseConfigured) {
      setStatus('error')
      setErrorMsg(
        "Le site n'est pas encore connecté à la base de données. Contacte l'équipe NOVA sur TikTok en attendant.",
      )
      return
    }

    setStatus('sending')
    const { error } = await supabase.from('demandes').insert({
      nom_complet: form.nom_complet.trim(),
      age: Number(form.age),
      telephone: form.telephone.trim(),
      email: form.email.trim() || null,
      ville: form.ville.trim(),
      membre_cdej: form.membre_cdej === 'oui',
      cdej: form.cdej.trim() || null,
      categorie: form.categorie,
      description: form.description.trim(),
      lien: form.lien.trim() || null,
      motivation: form.motivation.trim() || null,
    })

    if (error) {
      setStatus('error')
      setErrorMsg(
        `Une erreur s'est produite lors de l'envoi. Vérifie ta connexion internet et réessaie. (Détail technique : ${error.message})`,
      )
      return
    }
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <section className="section form-section">
        <div className="container narrow center success-box">
          <div className="success-icon">
            <Check size={36} strokeWidth={3} />
          </div>
          <h1>Demande envoyée !</h1>
          <p>
            Merci <strong>{form.nom_complet}</strong> ! L'équipe NOVA a bien
            reçu ta demande. Nous allons l'étudier et te contacter au{' '}
            <strong>{form.telephone}</strong> si ton profil est retenu pour un
            tournage.
          </p>
          <p className="muted">
            En attendant, suis-nous sur TikTok pour découvrir les talents déjà
            mis en lumière.
          </p>
          <div className="hero-actions center-actions">
            <a
              href="https://www.tiktok.com/@nova.la.voix.des"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-lg"
            >
              Suivre NOVA sur TikTok
            </a>
            <Link to="/" className="btn btn-outline btn-lg">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section form-section">
      <div className="container narrow">
        <div className="form-head">
          <h1>Fais-toi identifier par NOVA</h1>
          <p>
            Tu as un talent ou une initiative ? Remplis ce formulaire — c'est
            gratuit et ça prend moins de 3 minutes. Les champs marqués{' '}
            <span className="req">*</span> sont obligatoires.
          </p>
        </div>

        <form className="card form" onSubmit={handleSubmit}>
          <h3 className="form-group-title">
            <User size={18} /> Tes informations
          </h3>
          <div className="grid-2">
            <label>
              Nom complet <span className="req">*</span>
              <input
                name="nom_complet"
                value={form.nom_complet}
                onChange={set}
                required
                placeholder="Ex : Koffi Mensah"
              />
            </label>
            <label>
              Âge <span className="req">*</span>
              <input
                name="age"
                type="number"
                min="10"
                max="35"
                value={form.age}
                onChange={set}
                required
                placeholder="Ex : 19"
              />
            </label>
          </div>
          <div className="grid-2">
            <label>
              Téléphone / WhatsApp <span className="req">*</span>
              <input
                name="telephone"
                type="tel"
                value={form.telephone}
                onChange={set}
                required
                placeholder="Ex : +228 90 00 00 00"
              />
            </label>
            <label>
              Email (facultatif)
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={set}
                placeholder="Ex : koffi@gmail.com"
              />
            </label>
          </div>
          <div className="grid-2">
            <label>
              Ville / Quartier <span className="req">*</span>
              <input
                name="ville"
                value={form.ville}
                onChange={set}
                required
                placeholder="Ex : Lomé, Agoè"
              />
            </label>
            <label>
              Es-tu inscrit(e) dans un CDEJ ? <span className="req">*</span>
              <select name="membre_cdej" value={form.membre_cdej} onChange={set}>
                <option value="non">Non</option>
                <option value="oui">Oui</option>
              </select>
            </label>
          </div>
          {form.membre_cdej === 'oui' && (
            <label>
              Nom ou numéro de ton CDEJ
              <input
                name="cdej"
                value={form.cdej}
                onChange={set}
                placeholder="Ex : TG0905"
              />
            </label>
          )}

          <h3 className="form-group-title">
            <Star size={18} /> Ton talent
          </h3>
          <label>
            Catégorie de talent <span className="req">*</span>
            <select name="categorie" value={form.categorie} onChange={set} required>
              <option value="" disabled>
                — Choisis une catégorie —
              </option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Décris ton talent ou ton initiative <span className="req">*</span>
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={set}
              required
              placeholder="Ex : Je fabrique des chaussures avec des matériaux recyclés depuis 2 ans, et je forme déjà 2 apprentis…"
            />
          </label>
          <label>
            Lien vers ton travail (facultatif)
            <input
              name="lien"
              type="url"
              value={form.lien}
              onChange={set}
              placeholder="Lien TikTok, YouTube, Facebook…"
            />
          </label>
          <label>
            Pourquoi veux-tu passer sur NOVA ? (facultatif)
            <textarea
              name="motivation"
              rows="3"
              value={form.motivation}
              onChange={set}
              placeholder="Ex : Je veux inspirer d'autres jeunes de mon quartier…"
            />
          </label>

          {status === 'error' && (
            <p className="form-error">
              <AlertTriangle size={17} /> <span>{errorMsg}</span>
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
          </button>
          <p className="muted small center">
            Tes informations sont uniquement utilisées par l'équipe NOVA pour te
            contacter. Elles ne sont jamais partagées.
          </p>
        </form>
      </div>
    </section>
  )
}
