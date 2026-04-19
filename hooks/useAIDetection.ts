export interface AIDetectionResult {
  suggestedCategory: string;
  detectedUrgency: 'low' | 'medium' | 'high';
  suggestedTags: string[];
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  'Web Development': [
    'react',
    'javascript',
    'css',
    'html',
    'node',
    'typescript',
    'frontend',
    'backend',
    'nextjs',
    'responsive',
  ],
  Design: [
    'figma',
    'ui',
    'ux',
    'design',
    'wireframe',
    'prototype',
    'visual',
    'adobe',
    'sketch',
  ],
  Career: [
    'interview',
    'resume',
    'cover letter',
    'career',
    'job',
    'internship',
    'portfolio',
    'linkedin',
  ],
  'Data Science': [
    'python',
    'data',
    'pandas',
    'machine learning',
    'ml',
    'analysis',
    'numpy',
  ],
  Development: [
    'git',
    'github',
    'version control',
    'devops',
    'docker',
    'deployment',
  ],
  Community: ['event', 'community', 'project', 'collaboration', 'team'],
};

const HIGH_URGENCY_KEYWORDS = [
  'urgent',
  'asap',
  'emergency',
  'critical',
  'error',
  'broken',
  'crash',
  'today',
  'deadline',
  'tomorrow',
  'before',
  'immediately',
];

const MEDIUM_URGENCY_KEYWORDS = [
  'soon',
  'this week',
  'next',
  'important',
  'help needed',
  'stuck',
];

export function useAIDetection() {
  const detectCategory = (text: string): string => {
    const lowerText = text.toLowerCase();
    let bestMatch = 'Community';
    let maxMatches = 0;

    Object.entries(CATEGORY_KEYWORDS).forEach(([category, keywords]) => {
      const matches = keywords.filter((keyword) =>
        lowerText.includes(keyword)
      ).length;
      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = category;
      }
    });

    return bestMatch;
  };

  const detectUrgency = (
    text: string
  ): 'low' | 'medium' | 'high' => {
    const lowerText = text.toLowerCase();

    const highMatches = HIGH_URGENCY_KEYWORDS.filter((keyword) =>
      lowerText.includes(keyword)
    ).length;

    const mediumMatches = MEDIUM_URGENCY_KEYWORDS.filter((keyword) =>
      lowerText.includes(keyword)
    ).length;

    if (highMatches > 0) return 'high';
    if (mediumMatches > 0) return 'medium';
    return 'low';
  };

  const suggestTags = (text: string, category: string): string[] => {
    const lowerText = text.toLowerCase();
    const tags: Set<string> = new Set();

    // Get keywords for the detected category
    const categoryKeywords = CATEGORY_KEYWORDS[category] || [];
    categoryKeywords.forEach((keyword) => {
      if (lowerText.includes(keyword)) {
        // Capitalize first letter for display
        tags.add(
          keyword
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
        );
      }
    });

    // Add some common tags based on content
    if (lowerText.includes('review')) tags.add('Review');
    if (lowerText.includes('debugging') || lowerText.includes('debug'))
      tags.add('Debugging');
    if (lowerText.includes('feedback')) tags.add('Feedback');
    if (lowerText.includes('guide') || lowerText.includes('tutorial'))
      tags.add('Tutorial');
    if (lowerText.includes('learning')) tags.add('Learning');

    return Array.from(tags).slice(0, 5); // Limit to 5 tags
  };

  const analyzeRequest = (
    title: string,
    description: string
  ): AIDetectionResult => {
    const fullText = `${title} ${description}`;

    return {
      suggestedCategory: detectCategory(fullText),
      detectedUrgency: detectUrgency(fullText),
      suggestedTags: suggestTags(fullText, detectCategory(fullText)),
    };
  };

  return {
    detectCategory,
    detectUrgency,
    suggestTags,
    analyzeRequest,
  };
}
