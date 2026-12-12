# PizzaHub — Pizza Ordering & Delivery Platform

PizzaHub is a role-based pizza ordering platform. Customers discover local pizza shops, browse menus and place orders. Restaurants (vendors) publish menu items and manage incoming orders. Admins review menu items, manage users and monitor transactions.

## Live Links

- **Live Site:** https://pizzahub-client-omega.vercel.app/
- **Client Repository:** https://github.com/mdnaimzomaddar/pizzahub-client
- **Server Repository:** https://github.com/mdnaimzomaddar/pizzahub-server

## Admin Credentials (for testing)

- **Email:** mrnaimzomaddar461@gmail.com
- **Password:** Pizza123@

Stripe test card: `4242 4242 4242 4242`, any future date (e.g. 12/34), CVC `123`.

## Key Features

**Public**
- Home page with banner, featured items (Premium vendors shown first), categories, and informative sections with Framer Motion animations
- Browse Menu with search, category and location filters, and price sorting (low to high, high to low)
- Loading skeletons, empty states, custom 404 and error pages

**Customer**
- Order form with delivery date, address and message
- Duplicate active order prevention (same item and date)
- My Orders with order details, status timeline and cancel for pending orders
- Favorites (wishlist) and an order count cart icon in the navbar
- Dashboard overview with statistics and charts

**Vendor**
- Add, update, delete menu items with image upload (ImgBB)
- Free plan limit of 3 active items, Premium for unlimited items
- Accept or reject customer orders (only pending, only once)
- Stripe Checkout subscription with webhook verification
- Dashboard overview with statistics and charts

**Admin**
- Approve, reject, change status and delete menu items
- Manage users with search, role filter, and block or unblock
- Read-only transactions list
- Dashboard overview with statistics and charts

**Security**
- Better Auth (email and password, Google OAuth)
- Admin accounts cannot be created through public registration
- JWT verification and role-based middleware on the server
- Blocked users are rejected by the server
- Premium is activated only after a verified Stripe webhook event

## Technology Stack

**Frontend**
- next, react, react-dom
- tailwindcss, shadcn/ui (radix-ui, class-variance-authority, clsx,           tailwind-merge, tw-animate-css)
- framer-motion
- better-auth
- mongodb (Better Auth adapter)
- react-icons
- sonner (toast notifications)
- recharts (charts)

**Backend** (see server repository)
- express, cors, dotenv, mongodb, jose, stripe


### 1. Advanced search and sorting

The Browse Menu page keeps filters in the URL, so results survive a reload and links can be shared.

```
GET /api/menu?search=pepperoni&category=Meat Lovers&location=Dhaka&sort=price_asc
```

| Query parameter | Meaning |
|---|---|
| `search` | Case-insensitive partial match on item name |
| `category` | Exact category |
| `location` | Case-insensitive partial match on location |
| `sort` | `price_asc`, `price_desc`, otherwise newest first |

Only items with status `approved` are returned. Special characters in the search text are escaped, so they cannot break the query.

### 2. JWT / token verification

1. After login, Better Auth issues a JWT (`authClient.token()`).
2. The client sends it as `Authorization: Bearer <token>` on every protected request.
3. The server middleware `verifyToken` checks the signature against the public keys at `/api/auth/jwks`, plus issuer and audience.
4. The user is then loaded from the database, so the real role and the blocked status are always used, never the values sent by the client.
5. `requireRole("admin" | "vendor" | "customer")` allows or denies the route.

Responses: `401` for a missing, invalid or expired token, `403` for a wrong role or a blocked user.

### 3. Professional appearance

Custom hero and banner sections, Playfair Display headings, consistent warm red, orange and cream theme, equal-height cards, blurred navbar, and responsive layouts.