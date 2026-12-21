const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const envPath = path.join(root, '.env')

if (!fs.existsSync(envPath)) {
  throw new Error('Missing .env. Copy .env.example to .env and set WEATHER_API_KEY.')
}

const env = {}
for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/)
  if (match) env[match[1]] = match[2].replace(/^['"]|['"]$/g, '')
}

const key = env.WEATHER_API_KEY
if (!key || key === 'replace_with_your_amap_key') {
  throw new Error('Set WEATHER_API_KEY in .env.')
}

fs.writeFileSync(
  path.join(root, 'config.js'),
  `export const WEATHER_API_KEY = ${JSON.stringify(key)}\n`
)
