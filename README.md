# Nexora

Nexora is a responsive e-commerce storefront and store-management dashboard built with React. Browse a live product catalog, filter products, manage a cart and wishlist, and try a demo checkout flow.

## Live project

[Open Nexora](https://nexora-new-seven.vercel.app/)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the Vercel deployment settings.

## Features

- **Storefront:** Home page with featured products and categories, plus Shop, Categories, About, Contact, and product detail pages.
- **Product catalog:** Fetches product and category data from [DummyJSON](https://dummyjson.com/). Search by product name, brand, description, or category; filter by category; and sort by price, rating, or discount.
- **Shopping cart:** Add products, adjust quantities, remove items, and use the demo checkout to create an order.
- **Wishlist:** Save products to a wishlist and review them in the dashboard.
- **Authentication:** Demo sign-in and registration flows. Dashboard routes redirect to sign-in when no user is authenticated.
- **Management dashboard:** Overview, products, orders, wishlist, and settings sections.
- **Responsive UI:** Mobile-friendly layouts built with Tailwind CSS and reusable UI components.

## Tech stack

- React 19 and Vite
- React Router for client-side routing
- Redux Toolkit and React Redux for application state
- Tailwind CSS 4
- Radix UI primitives, class-variance-authority, and utility components
- DummyJSON product and category API

## Routes

| Route | Description |
| --- | --- |
| `/` | Storefront home |
| `/shop` | Product catalog, search, filters, and sorting |
| `/products/:id` | Product details |
| `/categories` | Product categories |
| `/cart` | Cart and demo checkout |
| `/about` | About the project |
| `/contact` | Contact page |
| `/auth/login` | Sign in |
| `/auth/register` | Registration |
| `/dashboard` | Dashboard overview (requires sign-in) |
| `/dashboard/products` | Product management |
| `/dashboard/orders` | Order management |
| `/dashboard/wishlist` | Saved products |
| `/dashboard/settings` | Account settings |

## Getting started

### Requirements

- Node.js and npm
- Internet access to load the DummyJSON catalog and remote product images

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src/
  App.jsx                 Route definitions
  Component/
    Home/                 Storefront home page
    Share/                Shared navigation, footer, and product components
    layout/               Storefront, authentication, and dashboard layouts
    pages/                Store, authentication, and dashboard pages
  components/ui/           Reusable UI components
  store/                  Redux store and feature slices
  lib/                    Shared utilities
public/                   Static assets
```

## Demo behavior and data

Product and category listings are fetched from DummyJSON. Its API is used as a demo data source; product changes made through the dashboard are not a substitute for a persistent production backend. Sign-in, registration, cart, wishlist, and order data are stored in the browser's local storage. Checkout creates a local demo order and does not process a payment.

## Deployment

The project is configured for Vercel. The Vercel build command is `npm run build`, and the output directory is `dist`. A rewrite in `vercel.json` supports direct navigation to client-side routes. See [DEPLOYMENT.md](./DEPLOYMENT.md) for details.
