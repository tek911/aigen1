import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Trophy } from 'lucide-react';
import CareerForm from '../components/CareerForm';
import StoryDisplay from '../components/StoryDisplay';
import { generateHeroStory, generateDemoStory } from '../utils/storyGenerator';

export default function Home() {
  const [story, setStory] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setIsGenerating(true);
    setError(null);

    try {
      let generatedStory;

      if (formData.apiKey && formData.apiKey.trim()) {
        // Use real Claude API
        generatedStory = await generateHeroStory(formData, formData.style, formData.apiKey);
      } else {
        // Use demo story
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
        generatedStory = generateDemoStory(formData, formData.style);
      }

      setStory(generatedStory);

      // Save to localStorage for sharing
      const storyId = `story-${Date.now()}`;
      localStorage.setItem(storyId, JSON.stringify({
        ...generatedStory,
        id: storyId
      }));
    } catch (err) {
      setError(err.message || 'Failed to generate story. Please check your API key and try again.');
      console.error('Story generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShare = () => {
    const shareText = `Check out my Hero's Journey story: "${story.heroTitle}"`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: story.heroTitle,
        text: shareText,
        url: shareUrl
      }).catch(err => console.log('Share failed:', err));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      alert('Link copied to clipboard!');
    }
  };

  const handleBack = () => {
    setStory(null);
    setError(null);
  };

  if (story) {
    return <StoryDisplay story={story} onShare={handleShare} onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16">
          {/* Header */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <Trophy className="w-12 h-12 text-amber-400 animate-pulse" />
              <h1 className="text-6xl md:text-8xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-shadow-glow">
                Your Hero's Journey
              </h1>
              <Trophy className="w-12 h-12 text-amber-400 animate-pulse" />
            </div>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transform your professional background into an <span className="text-amber-400 font-semibold">epic narrative story</span>.
              Your career deserves to be told as the legendary adventure it truly is.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <Link
                to="/gallery"
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-cinzel rounded-lg shadow-lg transform hover:scale-105 transition-all"
              >
                <BookOpen className="w-5 h-5" />
                View Example Stories
              </Link>
            </div>
          </div>

          {/* Features showcase */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
            {[
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: 'AI-Powered Storytelling',
                description: 'Claude AI transforms your career into an epic narrative with rich, cinematic language'
              },
              {
                icon: <BookOpen className="w-8 h-8" />,
                title: 'Multiple Story Styles',
                description: 'Choose from Fantasy, Sci-Fi, Adventure, or Superhero themes for your tale'
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: 'Share Your Legend',
                description: 'Download as PDF or share on social media to inspire others'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-lg p-6 border border-amber-500/30 text-center hover:bg-white/10 transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-400 rounded-full mb-4 text-white shadow-lg shadow-amber-500/50">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-cinzel font-semibold text-amber-300 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Error display */}
          {error && (
            <div className="max-w-4xl mx-auto mb-8 bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-lg">
              <p className="font-semibold">Error generating story:</p>
              <p>{error}</p>
            </div>
          )}

          {/* Form */}
          <CareerForm onGenerate={handleGenerate} isGenerating={isGenerating} />

          {/* Footer */}
          <div className="mt-20 text-center text-gray-400 space-y-2">
            <p className="text-sm">
              Powered by Claude AI • Built with React & Tailwind CSS
            </p>
            <p className="text-xs">
              Your data is processed securely and not stored on our servers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
