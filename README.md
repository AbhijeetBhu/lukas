# My Craft Project

A Craft CMS project with Tailwind CSS v4 and Vite for modern frontend development.

## 🚀 Tech Stack

- **Craft CMS 5** - Flexible, user-friendly CMS
- **Tailwind CSS v4** - Utility-first CSS framework
- **Vite** - Next generation frontend tooling
- **DDEV** - Local development environment

## 📁 Project Structure

```
my-craft-project/
├── src/                    # Frontend source files
│   ├── css/index.css      # Main CSS file with Tailwind imports
│   ├── css/components.css  # Component-specific styles
│   ├── js/index.js        # Main JavaScript file
│   ├── js/utils.js        # Utility functions
│   ├── public/            # Public assets (images, favicons, etc.)
│   └── index.js           # Vite entry point
├── templates/              # Craft CMS templates
│   ├── _layout.twig       # Main layout template
│   ├── _components/       # Reusable components
│   └── home/              # Home page templates
├── config/                 # Craft CMS configuration
├── web/                    # Web root directory
├── package.json           # Node.js dependencies
├── vite.config.ts         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🛠️ Development Setup

### Prerequisites
- DDEV installed
- Node.js 18+ installed

### Getting Started

1. **Start DDEV:**
   ```bash
   ddev start
   ```

2. **Install dependencies:**
   ```bash
   # Node.js dependencies
   npm install
   
   # Install Vite plugin for Craft CMS
   ddev composer require nystudio107/craft-vite
   ddev craft plugin/install vite
   ```

3. **Start Vite development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Access your sites:**
   - **Vite Dev Server**: `http://localhost:3000` (for asset development)
   - **Craft CMS Site**: `https://my-craft-project.ddev.site`
   - **Control Panel**: `https://my-craft-project.ddev.site/admin`

## 📝 Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run watch` - Start Vite in watch mode

## 🎨 Tailwind CSS v4

This project uses Tailwind CSS v4 with the new `@tailwindcss/vite` plugin. The configuration is in `tailwind.config.js` and scans your templates for Tailwind classes.

### Key Features:
- **Zero-config setup** - Tailwind v4 works out of the box
- **Improved performance** - Faster build times
- **Better developer experience** - Enhanced IntelliSense

## ⚡ Vite Integration

The project uses the `nystudio107/craft-vite` plugin to integrate Vite with Craft CMS.

### Configuration:
- **Development**: Uses Vite dev server at `http://localhost:3000`
- **Production**: Builds to `web/dist/` directory
- **Plugin Config**: `config/vite.php`
- **Vite Config**: `vite.config.ts`

### Features:
- **Auto Restart**: Restarts dev server when template files change
- **Image Optimization**: Automatically optimizes images during build
- **File Copying**: Copies public assets to build directory
- **Source Maps**: Enabled for better debugging
- **CORS Support**: Proper CORS headers for development
- **Production Mode**: Uses built assets for better performance

## 🔧 Customization

### Adding New Styles
1. Edit `src/css/index.css` for global styles
2. Use Tailwind classes directly in your templates
3. Add custom CSS with `@layer` directives

### Template Structure
- `_layout.twig` - Main layout with navigation
- `_components/` - Reusable template components
- `home/_entry.twig` - Home page template

## 🚀 Deployment

1. Build assets: `npm run build`
2. Deploy to your hosting provider
3. Ensure your web server serves the built assets

## 🔧 Troubleshooting

### ESM Module Issues
If you encounter ESM-related errors, ensure:
- `"type": "module"` is set in `package.json`
- All imports use ES module syntax
- Vite configuration uses ES modules

### Vite Server Issues
- Ensure port 3000 is available
- Check that all dependencies are installed: `npm install`
- Restart the dev server: `npm run dev`

## 📚 Resources

- [Craft CMS Documentation](https://craftcms.com/docs/5.x/)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [DDEV Documentation](https://ddev.readthedocs.io/) 