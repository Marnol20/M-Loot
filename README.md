# m-loot POS

Role-based point-of-sale web app for fast cart checkout, automatic VAT and discount calculation, inventory and customer management, and printable receipt tracking.

**Live Demo:** https://pos.mloot.workers.dev

## Features

- **Role-Based Access Control**: Dedicated **Admin** and **Cashier** workspaces with PBKDF2 password hashing and HTTP-only database-backed sessions.
- **POS Checkout (`/start-new-sale`)**: Real-time cart calculations, 12% VAT-inclusive totals, percentage discounts, stock-limit validation, Quick Add product chips, and printable receipts.
- **Inventory & Customer Management**: Full CRUD modals for products (with live stock badges) and customers, with referential integrity checks for existing sales.
- **Sales History & Receipts**: Paginated transaction history with modal receipt inspection and print styling.
- **Interactive Auth UI**: Dark obsidian login & registration experience with a live interactive HTML5 canvas particle network.

## Project Structure

- `cloudflare-worker/` — Production Cloudflare Worker + Cloudflare D1 (`schema.sql`) + Workers Static Assets deployment powering https://pos.mloot.workers.dev.
- `pos_finals/` — Original Laravel 12 / PHP 8.2 / MySQL implementation.

## Tech Stack

- **Cloudflare Workers** & **Cloudflare D1** (SQLite)
- **JavaScript (ES Modules)**, **HTML5 / CSS3**, **Bootstrap 5**
- **Laravel 12** & **MySQL** (local reference app)
