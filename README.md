# NOVA — La Voix des Jeunes 🎤

Site web officiel du projet **NOVA La Voix des Jeunes** (CDEJ TG0905).
Il permet aux jeunes talents des CDEJ et des communautés de **faire une demande
d'identification** en ligne, enregistrée dans une base de données Supabase.

Construit avec **React (Vite)** + **Supabase**, design inspiré du site officiel de TikTok.

## 🚀 Démarrer en local

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173

> Sans configuration Supabase, le site s'affiche normalement mais le formulaire
> affichera un message d'erreur à l'envoi. Suis les étapes ci-dessous pour l'activer.

## 🗄️ Configurer Supabase (une seule fois)

1. Crée un compte gratuit sur [supabase.com](https://supabase.com) et crée un projet
   (ex : `nova-la-voix-des-jeunes`).
2. Dans le menu **SQL Editor**, colle tout le contenu du fichier
   [`supabase/schema.sql`](supabase/schema.sql) puis clique **Run**.
   → Cela crée la table `demandes` avec la sécurité activée.
3. Dans **Project Settings → API**, copie :
   - **Project URL**
   - **anon public key**
4. À la racine du projet, copie le fichier `.env.example` en `.env` et remplis :

   ```
   VITE_SUPABASE_URL=https://tonprojet.supabase.co
   VITE_SUPABASE_ANON_KEY=ta_cle_anon
   ```

5. Relance `npm run dev`. Le formulaire enregistre maintenant les demandes !

## 📋 Espace équipe (admin) — gérer les demandes

Le site inclut un espace administrateur sur **`/admin`** (lien « Espace équipe »
en bas de page) : liste des demandes, recherche, filtres par statut, boutons
WhatsApp / appel / email, changement de statut et suppression.

Pour l'activer (une seule fois) :

1. **SQL Editor** → exécute le contenu de
   [`supabase/schema-admin.sql`](supabase/schema-admin.sql)
   → autorise les membres connectés à lire/modifier/supprimer.
2. **Authentication → Users → Add user → Create new user** : crée un compte
   pour chaque membre de l'équipe (active **Auto Confirm User**).
3. **Authentication → Sign In / Up** : désactive **« Allow new users to sign
   up »** pour que personne d'autre ne puisse créer un compte.

> 🔒 Sécurité : les visiteurs du site peuvent uniquement **envoyer** une demande.
> Seuls les comptes créés par toi dans Supabase peuvent voir et gérer les
> données, via la page `/admin`.

## 🖼️ Logo

Place ton fichier logo (celui en pièce jointe du projet) dans `public/logo.png` :
il servira d'icône du site (favicon). Le logo affiché dans le site est une
version vectorielle (SVG) intégrée qui reprend le design officiel.

## 🌍 Mettre le site en ligne (gratuit)

Le plus simple : [Vercel](https://vercel.com) ou [Netlify](https://netlify.com).

1. Pousse le projet sur GitHub.
2. Importe le dépôt dans Vercel.
3. Dans les réglages du projet Vercel, ajoute les 2 variables d'environnement
   `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
4. Déploie — ton site aura une adresse du type `nova-voix-des-jeunes.vercel.app`.

## 🧱 Structure

```
├── index.html
├── supabase/schema.sql      ← script de création de la base
├── src/
│   ├── main.jsx             ← point d'entrée
│   ├── App.jsx              ← navigation + routes + pied de page
│   ├── index.css            ← tout le design
│   ├── lib/supabase.js      ← connexion Supabase
│   ├── components/Logo.jsx  ← logo NOVA (SVG)
│   └── pages/
│       ├── Home.jsx         ← page d'accueil
│       └── Postuler.jsx     ← formulaire de demande
```
