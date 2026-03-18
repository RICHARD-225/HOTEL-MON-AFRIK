# 🏨 HOTEL MON AFRIK - Site Web Officiel

Site web moderne et élégant pour l'Hotel Mon Afrik à Bouaké, Côte d'Ivoire.

## 📋 Description

Site web complet avec :
- ✅ Design africain moderne et élégant
- ✅ 5 pages complètes (Accueil, Chambres, Services, Galerie, Contact)
- ✅ Animations fluides avec Framer Motion
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Bouton WhatsApp flottant
- ✅ Carousel d'images automatique
- ✅ Système d'avis clients
- ✅ Formulaire de contact
- ✅ Intégration Google Maps

## 🚀 Démarrage Rapide

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### Build de Production

```bash
npm run build
```

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.tsx      # Barre de navigation
│   ├── Footer.tsx      # Pied de page
│   ├── WhatsappButton.tsx  # Bouton WhatsApp flottant
│   ├── RoomCard.tsx    # Carte chambre
│   ├── ServiceCard.tsx # Carte service
│   ├── GalleryCard.tsx # Carte galerie
│   ├── TestimonialCard.tsx # Carte avis client
│   ├── ReviewForm.tsx  # Formulaire avis
│   └── ImageCarousel.tsx   # Carousel d'images
│
├── pages/              # Pages du site
│   ├── Home.tsx        # Page d'accueil
│   ├── Rooms.tsx       # Page chambres
│   ├── Services.tsx    # Page services
│   ├── Gallery.tsx     # Page galerie
│   └── Contact.tsx     # Page contact
│
├── App.tsx             # Configuration du routing
├── main.tsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🛠️ Comment Modifier le Site

### Changer les Informations de Contact

Fichier : `src/components/Footer.tsx` et `src/pages/Contact.tsx`

```typescript
const contactInfo = {
  address: 'Quartier Kennedy, Bouaké, Côte d\'Ivoire',
  phones: ['+225 01 01 12 40 40', '+225 08 89 91 00'],
  email: 'monafrikreserv@gmail.com',
  hours: 'Ouvert 24h/24',
};
```

### Modifier les Chambres

Fichier : `src/pages/Rooms.tsx`

Modifier le tableau `rooms` pour ajouter/supprimer/modifier des chambres :

```typescript
const rooms = [
  {
    name: 'Chambre Standard',
    description: '...',
    price: '30 000 FCFA / nuit',
    image: 'URL_DE_L_IMAGE',
    capacity: '2 personnes',
    beds: '1 lit double',
    size: '25 m²',
  },
  // Ajouter d'autres chambres ici
];
```

### Modifier les Services

Fichier : `src/pages/Services.tsx`

Modifier les différents tableaux de services (internetServices, restaurantServices, etc.)

### Changer les Images

#### Images du Hero
Fichier : `src/pages/Home.tsx`
```typescript
const heroImage = 'URL_DE_VOTRE_IMAGE';
```

#### Images du Carousel
Fichier : `src/pages/Home.tsx`
```typescript
const carouselImages = [
  'URL_IMAGE_1',
  'URL_IMAGE_2',
  // etc.
];
```

#### Images de la Galerie
Fichier : `src/pages/Gallery.tsx`
```typescript
const galleryImages = [
  {
    image: 'URL_IMAGE',
    title: 'Titre',
    category: 'Catégorie',
  },
  // etc.
];
```

### Modifier le Numéro WhatsApp

Fichier : `src/components/WhatsappButton.tsx`
```typescript
const phoneNumber = '22508899100'; // Modifier ici
```

### Changer la Carte Google Maps

Fichier : `src/pages/Contact.tsx`

Remplacer l'URL de l'iframe par votre propre URL Google Maps embed.

## 🎨 Personnalisation des Couleurs

Le site utilise Tailwind CSS. Les couleurs principales sont :

- Orange : `orange-600`, `orange-500` (couleur principale)
- Gris : `gray-800`, `gray-600` (texte)
- Vert : `green-600` (WhatsApp)

Pour changer les couleurs, remplacer ces classes dans les fichiers.

## 📱 Pages du Site

### 1. Accueil (/)
- Hero avec image de fond
- Carousel d'images défilant
- Services principaux
- Chambres en vedette
- Avis clients
- Formulaire pour laisser un avis
- Call to action

### 2. Chambres (/chambres)
- Liste complète des chambres
- Prix et descriptions
- Équipements
- Bouton de réservation WhatsApp

### 3. Services (/services)
- Tous les services de l'hôtel
- Organisés par catégories
- Icônes et descriptions

### 4. Galerie (/galerie)
- Grille d'images responsive
- Filtres par catégorie
- Lightbox pour agrandir les images
- Navigation au clavier

### 5. Contact (/contact)
- Informations de contact
- Formulaire de contact
- Google Maps
- Boutons d'action rapide

## 🔧 Technologies Utilisées

- **React 18** - Framework JavaScript
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide React** - Icônes

## 📦 Déploiement

### Netlify

```bash
npm run build
# Déployer le dossier 'dist'
```

### Vercel

```bash
npm run build
# Déployer le dossier 'dist'
```

## 📝 Notes Importantes

- Toutes les images utilisent Pexels. Remplacer par vos propres images pour la production.
- Le formulaire de contact est côté frontend uniquement. Ajouter une API backend pour l'envoi réel.
- Les avis clients sont stockés localement. Ajouter une base de données pour la persistance.
- La carte Google Maps utilise une URL générique. Remplacer par votre vraie localisation.

## 🤝 Support

Pour toute question ou assistance, contactez :
- Email : monafrikreserv@gmail.com
- Téléphone : +225 01 01 12 40 40
- WhatsApp : +225 08 89 91 00

## 📄 Licence

© 2024 Hotel Mon Afrik. Tous droits réservés.

## Backend (Supabase)

1. Creer un projet Supabase.
2. Copier `.env.example` en `.env` et renseigner `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
3. Executer le script `supabase/schema.sql` dans l'editeur SQL Supabase.
4. Les formulaires Avis et Contact utilisent les tables `reviews` et `contact_messages`.

## Images locales

Les images sont maintenant dans `public/images`. Remplacez les fichiers ou mettez a jour les chemins `/images/...`.
