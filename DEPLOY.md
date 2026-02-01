# Déploiement : GitHub + Vercel

## 1. Pousser le projet sur GitHub

### Option A : Créer le dépôt sur le site GitHub

1. Va sur [github.com/new](https://github.com/new).
2. **Repository name** : par ex. `home-page-theme-regal` (ou le nom que tu veux).
3. Laisse **Public**, ne coche pas "Add a README" (le projet en a déjà).
4. Clique sur **Create repository**.

5. Dans le terminal, à la racine du projet :

```bash
cd "/Users/doctor/home page theme regal "

# Remplace TON_USERNAME et TON_REPO par ton compte GitHub et le nom du repo
git remote add origin https://github.com/TON_USERNAME/TON_REPO.git

git push -u origin main
```

Si tu utilises SSH :

```bash
git remote add origin git@github.com:TON_USERNAME/TON_REPO.git
git push -u origin main
```

### Option B : Avec GitHub CLI (si installé)

```bash
brew install gh
gh auth login

cd "/Users/doctor/home page theme regal "
gh repo create home-page-theme-regal --public --source=. --remote=origin --push
```

---

## 2. Déployer sur Vercel

### Option A : Via le site (recommandé si le code est déjà sur GitHub)

1. Va sur [vercel.com](https://vercel.com) et connecte-toi (avec GitHub).
2. **Add New…** → **Project**.
3. **Import** le dépôt GitHub du projet.
4. Vercel détecte Next.js ; garde les réglages par défaut.
5. Clique sur **Deploy**. Une URL du type `https://ton-projet.vercel.app` sera créée.

Chaque push sur `main` déclenchera un nouveau déploiement.

### Option B : Via la CLI (sans GitHub)

```bash
cd "/Users/doctor/home page theme regal "

# Connexion (ouvre le navigateur)
npx vercel login

# Déploiement
npx vercel
```

Réponds aux questions (lien au projet existant ou nouveau). Pour un déploiement de production :

```bash
npx vercel --prod
```

---

## Résumé

| Étape | Action |
|-------|--------|
| 1 | Créer un repo sur [github.com/new](https://github.com/new) |
| 2 | `git remote add origin https://github.com/USER/REPO.git` puis `git push -u origin main` |
| 3 | [vercel.com](https://vercel.com) → Import Git Repository → choisir le repo → Deploy |

Une fois le repo connecté à Vercel, chaque push sur `main` redéploiera automatiquement le site.
