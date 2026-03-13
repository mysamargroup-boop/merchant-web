# **App Name**: ConnectRetail India

## Core Features:

- Admin Product & Catalog Management: Admins can perform CRUD operations on products, manage categories, mark items out of stock, and upload products in bulk via CSV. Wholesale prices, pack sizes, MOQ, and stock quantities are configurable. Products marked 'Out of Stock' will hide from retailers.
- Retailer Product Browsing & Search: Retailers can browse a modern product catalog, use search and filters (category, price range, in-stock only) to find products. Product cards display high-quality images, name, pack size, wholesale price, and stock status. Products not available in stock are hidden.
- Shopping Cart & Order Creation: Retailers can add multiple products with desired quantities to a cart, which enforces MOQ rules. The cart provides a real-time total calculation based on wholesale prices. Retailers can then proceed to a one-click order placement.
- Admin Order Management & Status Updates: Admins have a dashboard to view today's orders and full order details, including retailer information. They can update order statuses, which triggers automated WhatsApp notifications to the retailer about the status change.
- Automated WhatsApp Notifications: Instant WhatsApp notifications are sent to the merchant's number upon order placement, containing a full order summary. Retailers receive status updates on their orders via WhatsApp.
- External Database Synchronization: Placed orders are automatically exported and can be synced to a configurable external database, such as Google Sheets via API or a custom webhook endpoint, providing flexibility for existing ERP integrations.
- Secure User Authentication & Role Management: Provides secure login mechanisms for two distinct user roles: 'Admin' (wholesaler with full control) and 'Retailer' (buyer with catalog, cart, and order history access).

## Style Guidelines:

- The primary color, a deep, professional blue (`#2962BA`), signifies trust and reliability, inspired by established Indian brands. This choice supports a strong, clear branding for the B2B platform.
- The background color is a very light, almost white, subtle bluish-gray (`#EEF2F6`), chosen to ensure a clean, modern aesthetic that is easy on the eyes and provides a pristine canvas for product displays.
- The accent color is a rich, vibrant green (`#2BA64E`), selected to symbolize growth, freshness, and action. It provides excellent contrast for call-to-action elements and status indicators, aligning with the user's request for green accents.
- Both headlines and body text will use 'Inter', a grotesque-style sans-serif font. Its modern, neutral, and highly readable characteristics make it ideal for a clean UI on mobile and desktop, supporting high information density common in B2B applications.
- Employ a consistent set of crisp, vector-based icons for all interactive elements and status indicators. Icons should be clear and intuitive, facilitating quick comprehension of product actions, navigation, and order statuses across various screen sizes.
- The layout is mobile-first, featuring responsive product grids with large images on catalog pages, similar to 'Udaan' for a seamless mobile experience. Admin areas utilize a persistent sidebar navigation, while the retail interface includes a functional cart drawer for easy order modification.
- Subtle, smooth animations using 'Framer Motion' will enhance the user experience by providing clear visual feedback for interactions such as adding items to the cart, navigating between pages, and updating order statuses, contributing to a modern and polished feel.