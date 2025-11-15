import { useState } from 'react';
import { Sparkles, Plus, Trash2, Wand2 } from 'lucide-react';

export default function CareerForm({ onGenerate, isGenerating }) {
  const [formData, setFormData] = useState({
    currentRole: '',
    currentCompany: '',
    previousRoles: [
      { title: '', company: '', achievement: '' }
    ],
    biggestChallenge: '',
    mentor: '',
    careerGoal: '',
    linkedinUrl: '',
    style: 'fantasy',
    apiKey: ''
  });

  const [showApiKey, setShowApiKey] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (index, field, value) => {
    const newRoles = [...formData.previousRoles];
    newRoles[index][field] = value;
    setFormData(prev => ({ ...prev, previousRoles: newRoles }));
  };

  const addRole = () => {
    if (formData.previousRoles.length < 5) {
      setFormData(prev => ({
        ...prev,
        previousRoles: [...prev.previousRoles, { title: '', company: '', achievement: '' }]
      }));
    }
  };

  const removeRole = (index) => {
    if (formData.previousRoles.length > 1) {
      setFormData(prev => ({
        ...prev,
        previousRoles: prev.previousRoles.filter((_, i) => i !== index)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-amber-400 text-shadow-glow">
          Begin Your Epic Tale
        </h2>
        <p className="text-gray-300 text-lg">
          Share your career journey, and watch it transform into legend
        </p>
      </div>

      {/* Current Role */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <h3 className="text-2xl font-cinzel font-semibold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          Current Quest
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current Role *
            </label>
            <input
              type="text"
              name="currentRole"
              required
              value={formData.currentRole}
              onChange={handleInputChange}
              placeholder="e.g., Senior Data Analyst"
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current Company *
            </label>
            <input
              type="text"
              name="currentCompany"
              required
              value={formData.currentCompany}
              onChange={handleInputChange}
              placeholder="e.g., TechCorp"
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
            />
          </div>
        </div>
      </div>

      {/* Previous Roles */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-cinzel font-semibold text-amber-300">
            Previous Adventures
          </h3>
          <button
            type="button"
            onClick={addRole}
            disabled={formData.previousRoles.length >= 5}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            Add Role
          </button>
        </div>

        {formData.previousRoles.map((role, index) => (
          <div key={index} className="relative bg-white/5 rounded-lg p-4 space-y-3">
            {formData.previousRoles.length > 1 && (
              <button
                type="button"
                onClick={() => removeRole(index)}
                className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <div className="grid md:grid-cols-2 gap-4 pr-12">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  value={role.title}
                  onChange={(e) => handleRoleChange(index, 'title', e.target.value)}
                  placeholder="e.g., Data Analyst"
                  className="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  value={role.company}
                  onChange={(e) => handleRoleChange(index, 'company', e.target.value)}
                  placeholder="e.g., StartupCo"
                  className="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Key Achievement
              </label>
              <textarea
                value={role.achievement}
                onChange={(e) => handleRoleChange(index, 'achievement', e.target.value)}
                placeholder="e.g., Built a dashboard that saved 10 hours/week"
                rows="2"
                className="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition resize-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Challenge and Mentor */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <h3 className="text-2xl font-cinzel font-semibold text-amber-300">
          Trials & Wisdom
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Biggest Career Challenge Overcome *
            </label>
            <textarea
              name="biggestChallenge"
              required
              value={formData.biggestChallenge}
              onChange={handleInputChange}
              placeholder="e.g., Led a failing project to success despite tight deadlines..."
              rows="3"
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Mentor or Influential Person
            </label>
            <input
              type="text"
              name="mentor"
              value={formData.mentor}
              onChange={handleInputChange}
              placeholder="e.g., Jane Smith, my first manager"
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
            />
          </div>
        </div>
      </div>

      {/* Career Goal */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <h3 className="text-2xl font-cinzel font-semibold text-amber-300">
          The Ultimate Quest
        </h3>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Career Goal or Mission *
          </label>
          <textarea
            name="careerGoal"
            required
            value={formData.careerGoal}
            onChange={handleInputChange}
            placeholder="e.g., Become a Chief Data Officer and democratize data literacy..."
            rows="3"
            className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition resize-none"
          />
        </div>
      </div>

      {/* Story Style */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <h3 className="text-2xl font-cinzel font-semibold text-amber-300">
          Choose Your Style
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: 'fantasy', label: 'Fantasy', emoji: '⚔️' },
            { value: 'scifi', label: 'Sci-Fi', emoji: '🚀' },
            { value: 'adventure', label: 'Adventure', emoji: '🗺️' },
            { value: 'superhero', label: 'Superhero', emoji: '🦸' }
          ].map((style) => (
            <label
              key={style.value}
              className={`cursor-pointer p-4 rounded-lg border-2 text-center transition ${
                formData.style === style.value
                  ? 'border-amber-500 bg-amber-500/20'
                  : 'border-gray-600 bg-white/5 hover:border-amber-500/50'
              }`}
            >
              <input
                type="radio"
                name="style"
                value={style.value}
                checked={formData.style === style.value}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className="text-3xl mb-2">{style.emoji}</div>
              <div className="text-white font-medium">{style.label}</div>
            </label>
          ))}
        </div>
      </div>

      {/* API Key */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 space-y-4 border border-amber-500/30">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Claude API Key (Optional - leave blank for demo story)
          </label>
          <div className="relative">
            <input
              type={showApiKey ? 'text' : 'password'}
              name="apiKey"
              value={formData.apiKey}
              onChange={handleInputChange}
              placeholder="sk-ant-..."
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none transition"
            />
            <button
              type="button"
              onClick={() => setShowApiKey(!showApiKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 text-sm"
            >
              {showApiKey ? 'Hide' : 'Show'}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Get your API key from console.anthropic.com. Without a key, you'll receive a demo story.
          </p>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={isGenerating}
          className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:from-gray-600 disabled:to-gray-600 text-white font-cinzel font-bold text-xl rounded-lg shadow-lg shadow-amber-500/50 hover:shadow-amber-400/50 disabled:shadow-none transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center gap-3"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Weaving Your Tale...
            </>
          ) : (
            <>
              <Wand2 className="w-6 h-6" />
              Transform My Story
            </>
          )}
        </button>
      </div>
    </form>
  );
}
