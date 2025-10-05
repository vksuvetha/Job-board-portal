// Import with `import * as Sentry from "@sentry/node"` if you are using ESM

import * as Sentry from "@sentry/node"
import 'dotenv/config'

const dsn ="https://81c5c6e2df88d1b498e7d12544f4c714@o4510137952501760.ingest.us.sentry.io/4510137965477888"

if (dsn) {
Sentry.init({
  dsn,
  integrations: [Sentry.mongooseIntegration()],
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
})
}