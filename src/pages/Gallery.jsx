import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowLeft, Sparkles } from 'lucide-react';
import { exampleStories } from '../utils/exampleStories';

export default function Gallery() {
  const styleEmojis = {
    fantasy: '⚔️',
    scifi: '🚀',
    adventure: '🗺️',
    superhero: '🦸'
  };

  const styleColors = {
    fantasy: 'from-purple-600 to-pink-600',
    scifi: 'from-blue-600 to-cyan-600',
    adventure: 'from-green-600 to-emerald-600',
    superhero: 'from-red-600 to-orange-600'
  };

  return (
    <div className="min-h-screen">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-3">
              <BookOpen className="w-10 h-10 text-amber-400" />
              <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-amber-400 text-shadow-glow">
                Hall of Legends
              </h1>
              <BookOpen className="w-10 h-10 text-amber-400" />
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore epic tales of professionals who transformed their careers into legendary stories
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {exampleStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/story/${story.id}`}
                className="block group"
              >
                <div className="bg-white/5 backdrop-blur-md rounded-lg border border-amber-500/30 overflow-hidden hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/20 transition-all h-full flex flex-col">
                  {/* Card Header */}
                  <div className={`bg-gradient-to-r ${styleColors[story.style]} p-6 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10 flex items-center justify-between mb-2">
                      <span className="text-4xl">{styleEmojis[story.style]}</span>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-semibold uppercase">
                        {story.style}
                      </span>
                    </div>
                    <h3 className="relative z-10 font-cinzel font-bold text-white text-xl leading-tight">
                      {story.heroTitle}
                    </h3>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-4">
                      <p className="text-amber-300 font-semibold">{story.person}</p>
                      <p className="text-gray-400 text-sm">{story.role}</p>
                    </div>

                    <div className="mb-4 flex-1">
                      <p className="text-gray-300 text-sm line-clamp-3">
                        {story.chapters[0].content.substring(0, 150)}...
                      </p>
                    </div>

                    {/* Chapter count */}
                    <div className="flex items-center justify-between text-sm text-gray-400 pt-4 border-t border-gray-700">
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        {story.chapters.length} Chapters
                      </span>
                      <span className="text-amber-500 group-hover:text-amber-400 font-semibold">
                        Read Story →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 max-w-3xl mx-auto text-center bg-gradient-to-r from-amber-600/20 to-purple-600/20 backdrop-blur-md rounded-lg p-12 border border-amber-500/30"
        >
          <h2 className="text-4xl font-cinzel font-bold text-amber-300 mb-4">
            Ready to Write Your Legend?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Your career story deserves to be told with the same epic grandeur.
            Transform your professional journey into an unforgettable tale.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-purple-600 hover:from-amber-500 hover:to-purple-500 text-white font-cinzel font-bold text-xl rounded-lg shadow-lg transform hover:scale-105 transition-all"
          >
            <Sparkles className="w-6 h-6" />
            Create Your Hero's Journey
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
