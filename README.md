# Your Hero's Journey

Transform your professional background into an epic narrative story! This web app uses AI to turn careers into legendary tales with rich, cinematic language.

## Features

### 1. Interactive Career Form
- Collect current role and company
- Capture 3-5 previous roles with key achievements
- Document biggest career challenges
- Identify mentors and influential people
- Define career goals and missions

### 2. AI-Powered Story Generation
- Integration with Claude API for intelligent storytelling
- Multiple story styles: Fantasy, Sci-Fi, Adventure, Superhero
- Transforms job titles into heroic roles
- Frames challenges as epic battles
- Weaves mentors as wise guides
- Creates narrative arc with chapter breaks

### 3. Beautiful Story Presentation
- Book-like layout with chapter divisions
- Parallax scrolling effects with Framer Motion
- Epic fantasy/sci-fi theme visual styling
- Background music toggle
- Customizable story styles

### 4. Share & Export
- Generate shareable links
- Download as beautifully formatted PDF
- Social media sharing capabilities
- "Create your own" CTA for viral growth

### 5. Gallery of Examples
- Three pre-built example stories
- Different styles and professions showcased
- Inspiration for users

## Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling and animations
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Framer Motion** - Animations and transitions
- **jsPDF** - PDF generation
- **Claude API** (@anthropic-ai/sdk) - Story generation
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aigen1
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage

### Without API Key (Demo Mode)
Simply fill out the form and click "Transform My Story" without entering an API key. The app will generate a demo story based on your input.

### With Claude API Key
1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Enter it in the "Claude API Key" field
3. Fill out the form
4. Click "Transform My Story" to generate a personalized AI story

**Note:** The API key is only used in your browser and is never stored on any server.

## Project Structure

```
aigen1/
├── src/
│   ├── components/
│   │   ├── CareerForm.jsx       # Input form component
│   │   └── StoryDisplay.jsx     # Story presentation component
│   ├── pages/
│   │   ├── Home.jsx             # Landing page with form
│   │   ├── StoryView.jsx        # Individual story view
│   │   └── Gallery.jsx          # Example stories gallery
│   ├── utils/
│   │   ├── storyGenerator.js   # Claude API integration
│   │   └── exampleStories.js   # Sample story data
│   ├── App.jsx                  # Main app with routing
│   ├── index.css                # Global styles
│   └── main.jsx                 # App entry point
├── public/                       # Static assets
├── index.html                    # HTML template
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── vite.config.js               # Vite configuration
└── package.json                 # Dependencies
```

## Features in Detail

### Story Styles

1. **Fantasy** ⚔️
   - Mystical elements and ancient prophecies
   - High fantasy literature language
   - Magical transformations

2. **Sci-Fi** 🚀
   - Futuristic corporate universe
   - Technology metaphors
   - Space exploration themes

3. **Adventure** 🗺️
   - Daring quests and explorations
   - Treacherous paths
   - Triumphant discoveries

4. **Superhero** 🦸
   - Origin story format
   - Superpowers from skills
   - Comic book-style drama

### Visual Effects

- Animated floating background orbs
- Parallax scrolling
- Smooth transitions with Framer Motion
- Gradient backgrounds
- Custom fonts (Cinzel, Lora)
- Glow effects and shadows

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Environment Considerations

For production deployment, consider:
- Moving API calls to a backend proxy (the current implementation uses `dangerouslyAllowBrowser` which is not recommended for production)
- Setting up environment variables for API keys
- Implementing proper authentication if needed
- Adding analytics

## Security Note

The current implementation allows Claude API calls directly from the browser using `dangerouslyAllowBrowser: true`. For production use, implement a backend proxy to:
- Keep API keys secure
- Implement rate limiting
- Add usage monitoring
- Protect against abuse

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Built with Claude AI
- Icons by Lucide
- Fonts: Cinzel and Lora from Google Fonts
