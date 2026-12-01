import { createApp } from './app.js'
import { createStatusReader } from './status.js'

const app = createApp({ readStatus: createStatusReader() })

const port = Number(process.env.PORT || 3000)
const server = app.listen(port, () => console.log(`API listening on :${port}`))

function shutdown() {
  server.close(() => process.exit(0))
}
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
