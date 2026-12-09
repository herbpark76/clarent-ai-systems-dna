import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ROOT = dirname(fileURLToPath(import.meta.url));
const ARTICLES_DIR = join(ROOT, 'content', 'articles');
const QUIZZES_DIR = join(ROOT, 'content', 'quizzes');

/** Words a reader actually reads in a Markdown article (no frontmatter, link targets or markup). */
function countArticleWords(raw: string): number {
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, '');
  const text = body
    .replace(/\]\([^)]*\)/g, ']') // drop link URLs, keep link text
    .replace(/[#>*_`|[\]-]/g, ' ');
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

/**
 * Exposes `virtual:content-stats`: the word count of every article and the
 * number of questions in every quiz. Reading times across the site are worked
 * out from these, so they always match the content that ships.
 */
function contentStats(): Plugin {
  const id = 'virtual:content-stats';
  const resolvedId = '\0' + id;
  return {
    name: 'content-stats',
    resolveId(source) {
      return source === id ? resolvedId : undefined;
    },
    load(loadedId) {
      if (loadedId !== resolvedId) return undefined;
      const articleWords: Record<string, number> = {};
      const quizQuestions: Record<string, number> = {};
      if (existsSync(ARTICLES_DIR)) {
        for (const file of readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'))) {
          articleWords[file.replace(/\.md$/, '')] = countArticleWords(readFileSync(join(ARTICLES_DIR, file), 'utf-8'));
        }
      }
      if (existsSync(QUIZZES_DIR)) {
        for (const file of readdirSync(QUIZZES_DIR).filter((f) => f.endsWith('.json'))) {
          const quiz = JSON.parse(readFileSync(join(QUIZZES_DIR, file), 'utf-8'));
          quizQuestions[file.replace(/\.json$/, '')] = Array.isArray(quiz.questions) ? quiz.questions.length : 0;
        }
      }
      return `export default ${JSON.stringify({ articleWords, quizQuestions })};`;
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(ARTICLES_DIR) || file.startsWith(QUIZZES_DIR)) {
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), contentStats()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
