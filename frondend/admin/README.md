# Vanaushadhi Admin

Vanaushadhi ka admin panel — products manage karna aur website se aayi
enquiries dekhna. React 19 + Vite + React Router + Axios.

## Setup

```bash
npm install
cp .env.example .env     # zaroorat ho to backend URL badlein
npm run dev              # http://localhost:5174
```

Backend (Spring Boot) default roop se `http://localhost:8080` par chalna chahiye.

## Scripts

| Command           | Kaam                          |
| ----------------- | ----------------------------- |
| `npm run dev`     | Dev server (port 5174)        |
| `npm run build`   | Production build (`dist/`)    |
| `npm run preview` | Build ko local par preview    |
| `npm run lint`    | ESLint check                  |
| `npm run format`  | Prettier se code format karna |

## Pages / Routes

| Route        | Page            | Login zaroori? |
| ------------ | --------------- | -------------- |
| `/`          | Admin Login     | Nahi           |
| `/dashboard` | Product manager | Haan           |
| `/enquiries` | Enquiry list    | Haan           |

## Folder structure

```
src/
├── main.jsx                  # App entry (Router + global CSS)
├── App.jsx                   # Saare routes
├── config/
│   └── constants.js          # API URL, routes, storage keys, image rules
├── services/                 # Backend se baat karne wala code
│   ├── api.js                # Axios instance (+ token interceptor)
│   ├── authStorage.js        # sessionStorage login helpers
│   ├── authService.js
│   ├── productService.js
│   └── enquiryService.js
├── utils/                    # Chhote helper functions
│   ├── extractList.js
│   ├── formatDate.js
│   └── imageUrl.js
├── hooks/
│   └── useLogout.js
├── components/
│   └── common/
│       └── ProtectedRoute.jsx
├── pages/                    # Route-level screens
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   └── EnquiriesPage.jsx
├── features/                 # Feature-wise UI
│   ├── products/
│   │   ├── ProductManagement.jsx   # State + actions
│   │   ├── ProductForm.jsx
│   │   ├── ProductList.jsx
│   │   └── ProductCard.jsx
│   └── enquiries/
│       └── EnquiryTable.jsx
└── styles/
    ├── global.css
    ├── login.css
    ├── dashboard.css
    ├── enquiries.css
    └── products.css
```

## Environment variables

| Variable            | Default                 | Matlab                                  |
| ------------------- | ----------------------- | --------------------------------------- |
| `VITE_API_BASE_URL` | `http://localhost:8080` | Backend ka base URL (`/api` na likhein) |
