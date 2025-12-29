# API (MVP)

Base: `http://localhost:4000`

## Health
GET `/health`

## Auth
POST `/auth/request-otp` { phone }
POST `/auth/verify-otp` { phone, code } -> { token }

## Restaurants
POST `/restaurants` (Bearer) { name, slug, city?, category?, brandColor?, whatsapp?, email? }
GET `/restaurants/me` (Bearer)
GET `/restaurants/by-slug/:slug`

## Menu
POST `/menu/categories` (Bearer) { restaurantId, name, sortOrder? }
POST `/menu/items` (Bearer) { restaurantId, categoryId?, name, price, ... }

## Orders
POST `/orders` { restaurantSlug, items[], customerName?, customerPhone?, notes? }
GET `/orders/:restaurantId` (Bearer)

## Bookings
POST `/bookings` { restaurantSlug, name, phone, dateTime, people?, notes? }
GET `/bookings/:restaurantId` (Bearer)
