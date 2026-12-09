/// <reference types="vite/client" />

declare module 'virtual:content-stats' {
  const stats: {
    /** Words in each article body, keyed by slug. */
    articleWords: Record<string, number>;
    /** Number of questions in each quiz, keyed by slug. */
    quizQuestions: Record<string, number>;
  };
  export default stats;
}
