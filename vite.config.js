import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import githubHandler from './api/github.js';
import problemSolvingHandler from './api/problem-solving.js';

const localApiPlugin = () => {
  const attachMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith('/api/')) return next();

      const parsedUrl = new URL(req.url, 'http://localhost');
      req.query = Object.fromEntries(parsedUrl.searchParams.entries());

      const wrappedRes = {
        statusCode: 200,
        setHeader: (k, v) => res.setHeader(k, v),
        status(code) {
          this.statusCode = code;
          return this;
        },
        json(payload) {
          res.statusCode = this.statusCode;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        },
      };

      if (parsedUrl.pathname === '/api/github') {
        return githubHandler(req, wrappedRes);
      }
      if (parsedUrl.pathname === '/api/problem-solving') {
        return problemSolvingHandler(req, wrappedRes);
      }
      return next();
    });
  };

  return {
    name: 'local-api-middleware',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (env.GITHUB_TOKEN && !process.env.GITHUB_TOKEN) {
    process.env.GITHUB_TOKEN = env.GITHUB_TOKEN;
  }
  if (env.GITHUB_USERNAME && !process.env.GITHUB_USERNAME) {
    process.env.GITHUB_USERNAME = env.GITHUB_USERNAME;
  }

  return {
    plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
  };
});
