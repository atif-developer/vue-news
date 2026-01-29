import ls from 'localstorage-slim'

// Configure localstorage-slim
ls.config.encrypt = true
ls.config.ttl = 7 * 24 * 60 * 60 * 1000 // 7 days
ls.config.secret = 90 // Encryption secret (1-99)

export default ls