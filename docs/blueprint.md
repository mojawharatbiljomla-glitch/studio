# **App Name**: JomlaPro

## Core Features:

- Product Catalog: Display a catalog of products with detailed information, including multiple images, descriptions, specifications, stock quantity, weight, categories, and attributes.
- Shopping Cart and Checkout: Implement a shopping cart and checkout page with a server-side check to enforce a minimum wholesale order of 300 MAD, displaying a clear message if the minimum is not met.
- Admin Order Exception: Use an AI tool to monitor incoming orders and use information about customer accounts to allow waiving the minimum order value on a case-by-case basis. Give an appropriate confirmation to the client.
- Payment Gateway Integration: Integrate popular payment gateways (e.g., Stripe/PayPal) and Cash On Delivery (COD) with a validation check to ensure the minimum order requirement is met before processing payments.
- User Authentication and Roles: Implement a user system with registration/login (email and password), password recovery, and roles: Admin and Customer. Provide the ability to add a WholesaleClient role for future enhancements.
- Admin Dashboard: Create an admin dashboard for product (CRUD) and category management, order management (status tracking), minimum order policy settings, and reporting/statistics (sales, best-selling products, revenue).
- CSV Export: Provide functionality to export data in CSV format for revenues, orders, and products.

## Style Guidelines:

- Primary color: Teal-dark (#0F766E), drawing inspiration from traditional Moroccan craftsmanship
- Background color: Light gray (#F9FAFB), creating a clean backdrop for product displays.
- Accent color: Amber (#F59E0B), offering vibrant highlights for calls to action and important elements.
- Font pairing: 'Inter' (sans-serif) for Latin script and 'Tajawal' (sans-serif) for Arabic script. Note: currently only Google Fonts are supported.
- Clean and modern design with product cards featuring subtle shadows and rounded buttons (border-radius: 8px).
- Full RTL support and optimization for mobile devices.