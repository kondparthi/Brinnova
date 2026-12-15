'use strict'

const express = require('express')
const cors    = require('cors')
const Database = require('better-sqlite3')
const path    = require('path')
const crypto  = require('crypto')

// ─── Config ──────────────────────────────────────────────────────────────────
const PORT         = process.env.PORT         || 3001
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change-me-please'
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://www.brinnovacare.com'
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'brinnova.db')

// ─── Database ─────────────────────────────────────────────────────────────────
const db = new Database(DB_PATH)

db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    type      TEXT    NOT NULL,
    name      TEXT,
    phone     TEXT,
    service   TEXT,
    centre    TEXT,
    message   TEXT,
    date_pref TEXT,
    ip        TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
`)

const insertStmt = db.prepare(`
  INSERT INTO submissions (type, name, phone, service, centre, message, date_pref, ip)
  VALUES (@type, @name, @phone, @service, @centre, @message, @date_pref, @ip)
`)

// ─── App ──────────────────────────────────────────────────────────────────────
const app = express()

app.use(express.json({ limit: '16kb' }))
app.use(cors({
  origin: [ALLOWED_ORIGIN, 'http://localhost:5173'],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// Rate limiting (simple in-memory per IP, resets on restart)
const rateMap = new Map()
function rateLimitMiddleware(maxPerMinute = 5) {
  return (req, res, next) => {
    const ip  = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress
    const now = Date.now()
    const entry = rateMap.get(ip) || { count: 0, resetAt: now + 60_000 }
    if (now > entry.resetAt) { entry.count = 0; entry.resetAt = now + 60_000 }
    entry.count++
    rateMap.set(ip, entry)
    if (entry.count > maxPerMinute) {
      return res.status(429).json({ error: 'Too many requests. Please try again shortly.' })
    }
    next()
  }
}

// Sanitise — strip HTML/script from string inputs
function sanitise(val) {
  if (typeof val !== 'string') return ''
  return val.replace(/<[^>]*>/g, '').trim().slice(0, 500)
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }))

// Form submission — book appointment / lead form
app.post('/submit', rateLimitMiddleware(5), (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress
    const { name, phone, service, centre, message, date } = req.body

    if (!name && !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' })
    }

    insertStmt.run({
      type:      'appointment',
      name:      sanitise(name),
      phone:     sanitise(phone),
      service:   sanitise(service),
      centre:    sanitise(centre),
      message:   sanitise(message),
      date_pref: sanitise(date),
      ip,
    })

    return res.json({ success: true })
  } catch (err) {
    console.error('[submit]', err)
    return res.status(500).json({ error: 'Server error. Please try again.' })
  }
})

// Callback request — mobile number only
app.post('/callback', rateLimitMiddleware(5), (req, res) => {
  try {
    const ip    = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress
    const { mobile } = req.body

    if (!mobile) {
      return res.status(400).json({ error: 'Mobile number is required.' })
    }

    insertStmt.run({
      type:      'callback',
      name:      null,
      phone:     sanitise(mobile),
      service:   null,
      centre:    null,
      message:   null,
      date_pref: null,
      ip,
    })

    return res.json({ success: true })
  } catch (err) {
    console.error('[callback]', err)
    return res.status(500).json({ error: 'Server error. Please try again.' })
  }
})

// ─── Admin — list / export submissions ────────────────────────────────────────
function adminAuth(req, res, next) {
  const auth = req.headers['authorization'] || ''
  const token = auth.replace(/^Bearer\s+/i, '').trim()
  // Constant-time comparison to prevent timing attacks
  const expected = Buffer.from(ADMIN_SECRET)
  const provided  = Buffer.from(token)
  const match = expected.length === provided.length &&
    crypto.timingSafeEqual(expected, provided)
  if (!match) {
    return res.status(401).json({ error: 'Unauthorised.' })
  }
  next()
}

app.get('/admin/submissions', adminAuth, (req, res) => {
  const { type, from, to, limit = 500, offset = 0 } = req.query
  let query = 'SELECT * FROM submissions WHERE 1=1'
  const params = []

  if (type)  { query += ' AND type = ?';       params.push(type) }
  if (from)  { query += ' AND created_at >= ?'; params.push(from) }
  if (to)    { query += ' AND created_at <= ?'; params.push(to) }

  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
  params.push(Number(limit), Number(offset))

  const rows = db.prepare(query).all(...params)
  const total = db.prepare('SELECT COUNT(*) as n FROM submissions').get().n
  res.json({ total, count: rows.length, data: rows })
})

// ─── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Brinnova API listening on 127.0.0.1:${PORT}`)
})
