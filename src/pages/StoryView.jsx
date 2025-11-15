import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StoryDisplay from '../components/StoryDisplay';
import { exampleStories } from '../utils/exampleStories';

export default function StoryView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to load story from localStorage or examples
    const loadStory = () => {
      // Check if it's an example story
      const exampleStory = exampleStories.find(s => s.id === id);
      if (exampleStory) {
        setStory(exampleStory);
        setLoading(false);
        return;
      }

      // Check localStorage for generated stories
      const savedStory = localStorage.getItem(id);
      if (savedStory) {
        setStory(JSON.parse(savedStory));
        setLoading(false);
        return;
      }

      // Story not found
      setLoading(false);
    };

    loadStory();
  }, [id]);

  const handleShare = () => {
    const shareText = `Check out this Hero's Journey story: "${story.heroTitle}"`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: story.heroTitle,
        text: shareText,
        url: shareUrl
      }).catch(err => console.log('Share failed:', err));
    } else {
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      alert('Link copied to clipboard!');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-500 mx-auto"></div>
          <p className="text-gray-300 text-xl font-cinzel">Loading your epic tale...</p>
        </div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="text-6xl">📖</div>
          <h2 className="text-3xl font-cinzel font-bold text-amber-400">Story Not Found</h2>
          <p className="text-gray-300">
            This story doesn't exist or may have been deleted. Create your own epic tale!
          </p>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-cinzel rounded-lg transition"
          >
            Create Your Story
          </button>
        </div>
      </div>
    );
  }

  return <StoryDisplay story={story} onShare={handleShare} onBack={handleBack} />;
}
