<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# QR Batch A3 Studio

A powerful QR code batch generator built with React, TypeScript, and Google's Gemini AI. Generate multiple QR codes with custom styling and AI-powered content generation.

View your app in AI Studio: https://ai.studio/apps/drive/1lOusCQvlugWJ3mNsHF3sKz_i3EAtSq_R

## Features

- 🎨 Batch QR code generation
- 🤖 AI-powered content generation using Gemini
- 📥 Download QR codes as images
- 💾 Export/Import configurations
- 🎯 Custom styling options
- 📱 Responsive design

## Run Locally

**Prerequisites:** Node.js 18 or higher

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd qrbatch-a3-studio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env.local` file in the root directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```
   - Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:3000`

## Deploy to Netlify

### Option 1: Deploy via Netlify UI (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and authorize Netlify
   - Select your repository

3. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

4. **Set environment variables:**
   - Go to Site settings → Environment variables
   - Add `GEMINI_API_KEY` with your API key value
   - Redeploy the site

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your project:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

4. **Set environment variables:**
   ```bash
   netlify env:set GEMINI_API_KEY your_api_key_here
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **AI:** Google Gemini API
- **QR Generation:** qrcode.react
- **Icons:** Lucide React
- **Canvas:** html2canvas

## Project Structure

```
qrbatch-a3-studio/
├── components/          # React components
├── services/           # API services
├── public/             # Static assets
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
├── types.ts            # TypeScript type definitions
├── vite.config.ts      # Vite configuration
├── netlify.toml        # Netlify configuration
└── package.json        # Dependencies and scripts
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
