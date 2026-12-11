module.exports = {
  ci: {
    collect: {
      url: ['http://127.0.0.1:4173/'],
      startServerCommand: 'PORT=4173 node .output/server/index.mjs',
      startServerReadyPattern: 'Listening',
      numberOfRuns: 1
    },
    assert: {
      assertions: {
        'categories:seo': ['error', { minScore: 0.9 }],
        'categories:performance': 'off',
        'categories:accessibility': 'off',
        'categories:best-practices': 'off'
      }
    },
    upload: {
      target: 'temporary-public-storage'
    }
  }
}
