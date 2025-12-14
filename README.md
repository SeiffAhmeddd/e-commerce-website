# E-Commerce Website with Admin Panel

A complete, modern e-commerce platform built with Next.js 14, featuring a clean white theme and comprehensive admin dashboard.

## 🚀 Features

### Customer Storefront
- 🏠 **Homepage** with animated hero and featured products
- 🛍️ **Product Catalog** with filters, search, and sorting
- 📱 **Product Details** with image gallery and related items
- 🛒 **Shopping Cart** with persistent storage
- 💳 **Checkout** flow with order placement

### Admin Dashboard
- 🔐 **Secure Authentication** with NextAuth
- 📊 **Dashboard** with statistics overview
- 📦 **Product Management** (Create, Read, Update, Delete)
- 🗂️ **Category Management** with product counts
- 📋 **Order Management** with status updates
- 🖼️ **Image Upload** for products

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + ShadCN UI
- **Database**: Prisma ORM + SQLite
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod

## 📦 Installation

1. **Clone the repository** (if applicable)

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
The `.env.local` file is already created with default values.

4. **Run database migrations**:
```bash
npx prisma migrate dev
```

5. **Seed the database**:
```bash
npm run seed
```

6. **Start the development server**:
```bash
npm run dev
```

7. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Admin Access

**Default Admin Credentials**:
- Email: `admin@example.com`
- Password: `admin123`

Access the admin panel at: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## 📁 Project Structure

```
├── app/
│   ├── (store)/              # Customer-facing pages
│   ├── admin/                # Admin panel
│   └── api/                  # API routes
├── components/
│   ├── admin/                # Admin components
│   ├── store/                # Storefront components
│   └── ui/                   # ShadCN UI components
├── hooks/                    # Custom React hooks
├── lib/                      # Utilities and configs
├── prisma/                   # Database schema and seeds
└── types/                    # TypeScript type definitions
```

## 🎨 Design

- **Clean White Theme**: Professional, minimal aesthetic
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion for delightful UX
- **Modern UI**: ShadCN components with Tailwind CSS

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## 🗄️ Database

The project uses SQLite for development. Sample data includes:
- 1 Admin user
- 3 Categories (Electronics, Fashion, Home & Living)
- 6 Sample products with images

## 🔄 Sample Data

Run the seed script to populate the database:
```bash
npm run seed
```

This creates:
- Admin user for dashboard access
- Product categories
- Sample products with images

## 🚀 Deployment

For production deployment:

1. **Update database** to PostgreSQL or MySQL
2. **Add environment variables** to your hosting platform
3. **Run migrations**: `npx prisma migrate deploy`
4. **Build the project**: `npm run build`
5. **Start the server**: `npm run start`

## 📸 Screenshots

### Customer Storefront
- Homepage with hero section and featured products
- Product listing with filters
- Product details with image gallery
- Shopping cart and checkout

### Admin Dashboard
- Dashboard with statistics
- Product management
- Category management
- Order management

## 🎯 Key Features

✅ Full CRUD operations for products and categories  
✅ Secure admin authentication  
✅ Shopping cart with persistence  
✅ Order management system  
✅ Responsive design  
✅ Smooth animations  
✅ Image upload support  
✅ Real-time statistics  
✅ TypeScript throughout  
✅ Server-side rendering  

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, please open an issue in the repository.

---

Built with ❤️ using Next.js 14 and TypeScript
