# Prestadero — Préstamos rápidos y fáciles

Sitio web de **Prestadero**, fintech colombiana de créditos en línea. Construido con
[Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript y Tailwind CSS 4.

Es un front-end: consume dos APIs externas (autenticación y solicitudes de crédito) y no
incluye backend propio.

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16.1.3 (App Router, Turbopack) |
| UI | React 19.2 · TypeScript · Tailwind CSS 4 · CSS Modules |
| Iconos | react-icons |
| Deploy | Vercel |

---

## Puesta en marcha

```bash
npm install
cp .env.example .env.local     # ajustar valores
npm run dev                    # http://localhost:3000
```

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (genera `.next`) |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

## Variables de entorno

Se configuran en **Vercel → Project Settings → Environment Variables** y en `.env.local`
para desarrollo. Ver `.env.example`.

| Variable | Uso | Valor local por defecto |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica (metadata, OG, sitemap) | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Backend de solicitudes (`{URL}/api/public/solicitudes`) | `http://localhost:4003` |
| `NEXT_PUBLIC_AUTH_API_URL` | Backend de auth (`{URL}/auth/login`, `{URL}/auth/primer-ingreso`) | `https://backend-auth-g9zk.onrender.com` |

> **Importante:** los backends deben permitir CORS con el dominio de Vercel
> (por ejemplo `https://prestadero.vercel.app`). Si no, el navegador bloqueará las
> peticiones desde el formulario de crédito y el login.

---

## Estructura de rutas

Next.js App Router con *route groups* para separar layouts:

```
app/
├── layout.tsx                  # raíz: html/body, fuentes, metadata, AuthProvider
├── sitemap.ts / robots.ts      # SEO
├── icon.svg                    # favicon
├── providers/
│   └── AuthProvider.tsx        # contexto de autenticación (login, token, rol)
├── (site)/                     # layout con Navbar + Footer
│   ├── page.tsx                # landing
│   ├── solicita-credito/       # simulador + formulario
│   ├── (legal)/                # layout con sidebar legal
│   │   ├── terminos/ condiciones/ politica-privacidad/
│   └── analitica/acerca-de/blog/ayuda/documentacion/...  # secciones en construcción
├── (auth)/                     # layout sin navbar/footer
│   ├── login/
│   └── primer-ingreso/
├── (admin)/                    # layout con sidebar de administración
│   └── admin/                  # dashboard, usuarios, clientes, solicitudes, envíos
└── (panel)/                    # layout de paneles de usuario
    ├── asesor/dashboard/
    └── dashboardusuario/
```

### Flujo de autenticación

1. `/login` → `AuthProvider.login()` hace `POST {AUTH_URL}/auth/login`.
2. Si el backend indica primer ingreso → `/primer-ingreso?userId=…&role=…`
   → `POST {AUTH_URL}/auth/primer-ingreso` → alta de contraseña.
3. Redirección por rol: `admin` → `/admin/dashboard`, `asesor` → `/asesor/dashboard`,
   resto → `/dashboardusuario`.
4. La sesión (token + usuario) se guarda en `localStorage` bajo `prestadero.session`.

El provider tolera distintas formas de respuesta del backend (`user`/`usuario`,
`token`/`accessToken`, `primerIngreso`/`requiresPasswordChange`, etc.) y prueba
varias rutas de login (`/auth/login`, `/auth/iniciar-sesion`, `/auth/signin`).

---

## Despliegue en Vercel

### Opción A — GitHub (recomendado)

```bash
git add -A
git commit -m "Deploy inicial a Vercel"
git remote add origin https://github.com/<usuario>/prestadero-2-0.git
git push -u origin master
```

Luego en [vercel.com/new](https://vercel.com/new): **Import Git Repository** → seleccionar
el repo. Vercel detecta Next.js automáticamente (framework preset, `npm run build`).

Antes del primer deploy, configurar en **Environment Variables**:

```
NEXT_PUBLIC_SITE_URL=https://<tu-dominio>
NEXT_PUBLIC_API_URL=https://<backend-solicitudes>
NEXT_PUBLIC_AUTH_API_URL=https://<backend-auth>
```

### Opción B — Vercel CLI

```bash
npm i -g vercel
vercel link                 # associate el proyecto
vercel env add NEXT_PUBLIC_API_URL production
vercel env add NEXT_PUBLIC_AUTH_API_URL production
vercel env add NEXT_PUBLIC_SITE_URL production
vercel --prod
```

`NEXT_PUBLIC_*` se inlinean en el bundle **durante el build**, por lo que si cambias
el valor después debes volver a desplegar (no basta con reiniciar).

---

## Notas de mantenimiento

- **Imágenes:** `public/logo.jpg` (42 KB) y `public/back-inicio.jpg` (72 KB) están
  optimizadas. `next/image` sirve AVIF/WebP automáticamente.
- **Favicon:** `app/icon.svg` (Next lo expone como `/icon.svg`).
- **Panel admin:** las páginas de métricas están preparadas pero aún no consumen el
  backend de administración.
- **El backend debe recalcular** `cuotaMensual` y `total`; el frontend los envía como
  referencia para la simulación en el navegador.
