# VaultCrest - IT Services Website

A modern, responsive website for VaultCrest IT services company built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, interactive design, and a comprehensive set of pages showcasing IT services.

## 🚀 Features

- **Modern Design**: Clean, minimal design with beautiful animations
- **Responsive**: Fully responsive across all devices
- **Interactive**: Smooth scroll animations and hover effects
- **Multiple Pages**: Home, About, Services, Portfolio, and Contact pages
- **Contact Form**: Functional contact form with email integration
- **SEO Optimized**: Meta tags and structured data for better search visibility
- **Performance**: Optimized for fast loading and smooth interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Email**: Nodemailer (for backend integration)

## 📁 Project Structure

```
VaultCrest/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   └── Footer.tsx
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd VaultCrest
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📄 Pages

### Home Page (`/`)
- Hero section with call-to-action
- Services overview
- Company features
- Statistics
- Contact CTA

### About Page (`/about`)
- Company mission and vision
- Core values
- Team information
- Company timeline
- Statistics

### Services Page (`/services`)
- Detailed service offerings
- Technology stack
- Development process
- Service categories

### Portfolio Page (`/portfolio`)
- Project showcase
- Filterable projects
- Project details and results
- Technology used

### Contact Page (`/contact`)
- Contact form
- Company information
- FAQ section
- Contact details

## 🎨 Design System

### Colors
- **Primary**: Midnight Purple (#1a1b3d) - Innovation and creativity
- **Secondary**: Bright Cyan (#00d4ff) - Technology and trust
- **Accent**: Warm Orange (#f97316) - Energy and enthusiasm
- **Success**: Mint Green (#00f5a0) - Growth and success
- **Warning**: Amber (#fa8c16) - Attention and caution
- **Error**: Crimson (#ff4757) - Errors and alerts

### Typography
- **Headings**: Space Grotesk - Futuristic, tech-forward feel
- **Body**: Inter - Excellent readability across devices
- **Display**: Orbitron - For brand elements and hero text

### Animations
- **Framer Motion**: Smooth page transitions
- **Scroll Animations**: Intersection Observer
- **Hover Effects**: Scale and color transitions
- **3D Animations**: Three.js powered interactive elements

## 🌟 3D Features

### Interactive 3D Elements
- **Hero Scene**: Rotating 3D cubes representing services with interactive hover effects
- **Services Gallery**: 3D service cards with floating animations and click interactions
- **Stats Display**: Animated 3D statistics cards with pulsing effects
- **Particle Systems**: Dynamic floating particles throughout the site
- **Star Fields**: Beautiful background star animations

### 3D Technologies
- **Three.js**: Core 3D rendering engine
- **React Three Fiber**: React integration for Three.js
- **React Three Drei**: Useful helpers and components
- **Framer Motion 3D**: 3D animations and transitions

### Interactive Features
- **Mouse-controlled camera**: Orbit controls for exploring 3D scenes
- **Hover effects**: 3D objects respond to mouse movement
- **Click interactions**: Expandable and interactive 3D elements
- **Auto-rotation**: Smooth automatic camera movement
- **Responsive 3D**: Adapts to different screen sizes

## 📧 Contact Information

- **Email**: aakarshvyas11@gmail.com
- **Phone**: +91 8076632964
- **Location**: India

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for email configuration:

```env
# Email Configuration (for production)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- Custom color palette
- Custom animations
- Responsive breakpoints
- Custom utilities

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email aakarshvyas11@gmail.com or create an issue in the repository.

## 🔄 Updates

### Version 1.0.0
- Initial release
- Complete website with all pages
- Responsive design
- Animations and interactions
- Contact form functionality

---

**Built with ❤️ by VaultCrest Team**
