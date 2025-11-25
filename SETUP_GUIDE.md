# J J Clicks - Setup Guide

Welcome to the J J Clicks Photography Portfolio! Follow these steps to get your website up and running.

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Your Browser**
   - The app will automatically open at [http://localhost:3000](http://localhost:3000)
   - If it doesn't, manually navigate to that URL

## 📁 Project Structure

```
jj-clicks-portfolio/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Cursor.jsx      # Custom cursor with Unsplash images
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── HeroSection.jsx # Landing section
│   │   ├── AboutSection.jsx
│   │   ├── GalleryGrid.jsx
│   │   ├── ContactForm.jsx
│   │   └── Footer.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── styles/            # CSS files
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── gallery.css
│   │   ├── contact.css
│   │   ├── cursor.css
│   │   └── footer.css
│   ├── App.jsx            # Main app component with routing
│   └── index.js           # Entry point
├── package.json
└── README.md
```

## ✨ Key Features

### 1. Custom Interactive Cursor
- Automatically replaces default cursor
- Shows random Unsplash images when hovering over clickable elements
- Uses categories: portrait, wedding, nature, travel, people, street, fashion
- Smooth animations and transitions

### 2. Responsive Design
- Built with Bootstrap 5
- Mobile-friendly navigation
- Responsive grid layouts
- Optimized for all screen sizes

### 3. Smooth Animations
- Framer Motion integration
- CSS transitions and keyframe animations
- Scroll-triggered animations
- Parallax effects

### 4. Multiple Pages
- **Home**: Hero section, about preview, gallery preview, testimonials
- **About**: Full about page with detailed information
- **Gallery**: Complete portfolio with category filters and lightbox
- **Contact**: Contact form with social links
- **404**: Custom error page

## 🎨 Customization

### Change Colors
Edit `src/styles/global.css` and modify the CSS variables:
```css
:root {
  --primary-color: #1a1a1a;
  --secondary-color: #f5f5f5;
  --accent-color: #c9a962;
  --text-dark: #2c2c2c;
  --text-light: #ffffff;
}
```

### Add Your Own Images
Replace Unsplash URLs in the components with your own image URLs:
- Hero background: `src/components/HeroSection.jsx`
- About images: `src/components/AboutSection.jsx`
- Gallery images: `src/components/GalleryGrid.jsx`

### Update Content
- **Brand Name**: Search for "J J Clicks" across all files and replace
- **Tagline**: Update in `HeroSection.jsx` and `Footer.jsx`
- **Contact Info**: Update in `ContactForm.jsx` and `Footer.jsx`

## 🔧 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Deployment

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 📝 Advanced Configuration

### Unsplash API Integration (Optional)
For better image loading and higher quality:
1. Get a free API key from [Unsplash Developers](https://unsplash.com/developers)
2. Copy `.env.example` to `.env`
3. Add your API key
4. Update `Cursor.jsx` to use the Unsplash API

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is taken:
```bash
PORT=3001 npm start
```

### Module Not Found
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Ensure Node.js version is 14+:
```bash
node --version
```

## 📱 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Support

For issues or questions:
- Check the README.md
- Review the code comments
- Inspect browser console for errors

## 📄 License

This project is free to use for personal and commercial projects.

---

**Enjoy building your photography portfolio with J J Clicks!** 📸✨

