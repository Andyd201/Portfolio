import express from 'express'

export function createApp({ readStatus, logger = console }) {
  const app = express()
  app.disable('x-powered-by')

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

  app.get('/api/status', async (_req, res, next) => {
    try {
      res.set('Cache-Control', 'public, max-age=10')
      res.json(await readStatus())
    } catch (err) {
      next(err)
    }
  })

  app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }))

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    logger.error(err)
    res.status(500).json({ error: 'server_error' })
  })

  return app
}
