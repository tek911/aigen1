import Anthropic from '@anthropic-ai/sdk';

// Story style configurations
const STYLE_PROMPTS = {
  fantasy: "Write this as an epic fantasy tale with mystical elements, ancient prophecies, and magical transformations. Use language reminiscent of high fantasy literature.",
  scifi: "Write this as a science fiction odyssey set in a futuristic corporate universe. Use technology metaphors, space exploration themes, and advanced civilization concepts.",
  adventure: "Write this as a thrilling adventure story with daring quests, treacherous paths, and triumphant discoveries. Use language that evokes exploration and excitement.",
  superhero: "Write this as a superhero origin story with superpowers emerging from their skills, epic battles against challenges, and the evolution of a hero. Use comic book-style dramatic language."
};

export async function generateHeroStory(careerData, style = 'fantasy', apiKey) {
  if (!apiKey) {
    throw new Error('Claude API key is required');
  }

  const client = new Anthropic({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true // Note: In production, use a backend proxy
  });

  const stylePrompt = STYLE_PROMPTS[style] || STYLE_PROMPTS.fantasy;

  const prompt = `Transform this professional career history into an epic narrative story. ${stylePrompt}

Career Data:
- Current Role: ${careerData.currentRole} at ${careerData.currentCompany}
- Previous Roles: ${careerData.previousRoles.map(r => `${r.title} at ${r.company} (Achievement: ${r.achievement})`).join(', ')}
- Biggest Challenge: ${careerData.biggestChallenge}
- Mentor/Influential Person: ${careerData.mentor}
- Career Goal/Mission: ${careerData.careerGoal}

Create an epic origin story that:
1. Gives the protagonist (the person) an epic title based on their current role
2. Transforms each previous role into a chapter of their journey with heroic reframing
3. Presents their biggest challenge as an epic battle or quest they overcame
4. Casts their mentor as a wise guide or sage
5. Frames their career goal as their ultimate quest or destiny
6. Uses rich, cinematic language with metaphors
7. Includes 4-6 chapter breaks for different career phases
8. Maintains a slightly tongue-in-cheek, fun tone while being genuinely inspiring

Format the story with clear chapter divisions using "---CHAPTER BREAK---" followed by a chapter title.
Make it engaging, epic, and memorable. Length: approximately 800-1200 words.`;

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const storyText = message.content[0].text;
    return parseStoryIntoChapters(storyText, careerData);
  } catch (error) {
    console.error('Error generating story:', error);
    throw error;
  }
}

function parseStoryIntoChapters(storyText, careerData) {
  const chapters = storyText.split('---CHAPTER BREAK---').map(chapter => {
    const lines = chapter.trim().split('\n');
    const title = lines[0].replace(/^#+\s*/, '').trim();
    const content = lines.slice(1).join('\n').trim();
    return { title, content };
  }).filter(chapter => chapter.content.length > 0);

  return {
    heroTitle: extractHeroTitle(storyText),
    chapters: chapters,
    fullText: storyText,
    metadata: {
      currentRole: careerData.currentRole,
      careerGoal: careerData.careerGoal,
      generatedAt: new Date().toISOString()
    }
  };
}

function extractHeroTitle(text) {
  // Try to find hero title in the first few lines
  const lines = text.split('\n').slice(0, 5);
  for (const line of lines) {
    if (line.includes('The ') && (line.includes('of ') || line.includes(','))) {
      return line.trim().replace(/^#+\s*/, '');
    }
  }
  return 'The Hero of This Tale';
}

// For demo purposes without API key
export function generateDemoStory(careerData, style = 'fantasy') {
  const heroTitles = {
    'Data Analyst': 'Master of Hidden Patterns',
    'Software Engineer': 'Architect of Digital Realms',
    'Product Manager': 'Keeper of the Vision',
    'Marketing Manager': 'Weaver of Tales',
    'Sales Director': 'Champion of Connections'
  };

  const heroTitle = heroTitles[careerData.currentRole] || 'The Enlightened One';

  return {
    heroTitle: `${heroTitle}`,
    chapters: [
      {
        title: 'The Calling',
        content: `In the age of digital transformation, when data flowed like rivers through silicon valleys and algorithms whispered secrets to those who could listen, there arose a champion whose destiny would reshape the landscape of ${careerData.currentCompany}. Known now as the ${heroTitle}, their journey began in humbler times...\n\nTheir early quest at ${careerData.previousRoles[0]?.company || 'the Ancient Corporation'} as ${careerData.previousRoles[0]?.title || 'a Seeker'} taught them the fundamental truths of their craft. There, they achieved the legendary feat of ${careerData.previousRoles[0]?.achievement || 'mastering the ancient arts'}, a accomplishment that would echo through the annals of their career.`
      },
      {
        title: 'Trials and Transformation',
        content: `The path of a true hero is never smooth, and our champion faced their greatest test when confronted with ${careerData.biggestChallenge}. This challenge loomed before them like a dragon of old, breathing fire and uncertainty. Yet, with wisdom gained from ${careerData.mentor}, who served as their guide through the darkest valleys, they learned to transform obstacles into stepping stones.\n\nThrough multiple campaigns at different realms—${careerData.previousRoles.slice(1).map(r => r.company).join(', ')}—they honed their abilities, each victory adding to their legendary status.`
      },
      {
        title: 'The Ascension',
        content: `Now, having proven their worth through countless battles and strategic triumphs, our hero has ascended to their current position as ${careerData.currentRole} at the prestigious halls of ${careerData.currentCompany}. This is not an ending, but a new chapter in an ever-unfolding saga.`
      },
      {
        title: 'The Quest Ahead',
        content: `Yet the hero's journey never truly ends. Before them lies the ultimate quest: ${careerData.careerGoal}. This mission calls to them like a beacon in the night, promising challenges worthy of their accumulated wisdom and skills that would test even the mightiest of champions.\n\nThe tale continues, written day by day in the code they craft, the decisions they make, and the lives they touch. For this is not merely a career—it is a legend in the making, an epic that future generations will speak of in hushed, reverent tones.`
      }
    ],
    fullText: '',
    metadata: {
      currentRole: careerData.currentRole,
      careerGoal: careerData.careerGoal,
      generatedAt: new Date().toISOString()
    }
  };
}
