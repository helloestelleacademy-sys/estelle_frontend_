/**
 * Mission content. "Craft Your Creator Bio" is taken word for word from the Figma Dashboard/Task frames
 * (brief, the 3-question knowledge check, and the LinkedIn action task). Other missions need content before they open.
 */

export type Question = { prompt: string; options: string[]; answer: number };

export type MissionContent = {
  quiz: { xp: number; questions: Question[] };
  task: { xp: number; brief: string; steps: string[]; linkLabel: string; linkPattern: RegExp };
};

export const missionContent: Record<string, MissionContent> = {
  "craft-your-creator-bio": {
    quiz: {
      xp: 10,
      questions: [
        {
          prompt: "Which of these is the most engaging bio hook?",
          options: [
            "I am a marketing professional with 10 years of experience.",
            "Helping SaaS founders scale from $1M to $10M ARR.",
            "Welcome to my profile, I post about business.",
            "CEO at TechCorp | Innovator | Leader",
          ],
          answer: 1,
        },
        {
          prompt: "What is the ideal length for a personal brand mission statement?",
          options: ["1-2 clear, punchy sentences", "A detailed 3-paragraph story", "Just 3 keywords separated by pipes", "As long as possible to show expertise"],
          answer: 0,
        },
        {
          prompt: "Which element is crucial for building trust in your bio?",
          options: [
            "Using complex industry jargon",
            "Listing every job you've ever had",
            "Social proof or a specific measurable result",
            "A mysterious, vague description",
          ],
          answer: 2,
        },
      ],
    },
    task: {
      xp: 40,
      brief: "Post your new bio on LinkedIn and paste the post link below to complete this quest.",
      steps: [
        "Update your LinkedIn headline with your new bio",
        "Share a post announcing your updated profile",
        "Copy the post link for verification",
        "Make sure the post is set to public",
      ],
      linkLabel: "Paste your LinkedIn post link here",
      linkPattern: /^https?:\/\/(www\.)?linkedin\.com\/(posts|feed\/update)\/\S+/i,
    },
  },
};
