/**
 * Downloads known images from brinnovacare.com to public/assets/img/
 * Run: node scripts/download-images.mjs
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = join(__dirname, '..', 'public', 'assets', 'img')
const BASE = 'https://www.brinnovacare.com'

// All image URLs discovered by crawling / inspecting the live site
const IMAGES = [
  // Logos
  '/assets/img/Brinnova-logo-new.png',
  '/assets/img/Brinnova-Main-Logo.png',
  '/assets/img/logo.png',
  '/assets/img/favicon.png',
  '/assets/img/favicon.ico',

  // Branch / location photos
  '/assets/img/banjara_hills.png',
  '/assets/img/hitech_branch.png',

  // Home page
  '/assets/img/home/banner222.png',
  '/assets/img/home/banner1.jpg',
  '/assets/img/home/banner2.jpg',
  '/assets/img/home/banner3.jpg',
  '/assets/img/home/why-brinnova.jpg',
  '/assets/img/home/why-brinnova.webp',
  '/assets/img/home/about-team.jpg',
  '/assets/img/home/about-team.webp',

  // Gallery (already downloaded but re-confirm)
  '/assets/img/gallery/gallery-1.jpg',
  '/assets/img/gallery/gallery-2.jpg',
  '/assets/img/gallery/gallery-3.jpg',
  '/assets/img/gallery/gallery-4.jpg',
  '/assets/img/gallery/gallery-5.jpg',
  '/assets/img/gallery/gallery-6.jpg',
  '/assets/img/gallery/gallery-7.jpg',
  '/assets/img/gallery/gallery-8.jpg',

  // Service page banners — using paths discovered from fetched HTML
  '/assets/img/neuro_care_rehabi/web-banner.jpg',
  '/assets/img/post_operative_reb/web-banner.jpg',
  '/assets/img/ortho_care_%20rehabilation/web-banner.jpg',
  '/assets/img/stroke_rehbiltation/web_banner.jpg',
  '/assets/img/stroke_rehbiltation/web-banner.jpg',
  '/assets/img/physiotherapy/web-banner.jpg',
  '/assets/img/physio/web-banner.jpg',
  '/assets/img/speech_therapy/web-banner.jpg',
  '/assets/img/speech-therapy/web-banner.jpg',
  '/assets/img/tracheostomy/web-banner.jpg',
  '/assets/img/tracheostomy_care/web-banner.jpg',
  '/assets/img/spine_clinic/web-banner.jpg',
  '/assets/img/spine-clinic/web-banner.jpg',
  '/assets/img/geriatric/web-banner.jpg',
  '/assets/img/geriatric_rehab/web-banner.jpg',
  '/assets/img/long_term_icu/web-banner.jpg',
  '/assets/img/long-term-icu/web-banner.jpg',
  '/assets/img/cardiopulmonary/web-banner.jpg',

  // Team / staff
  '/assets/img/team/team-1.jpg',
  '/assets/img/team/team-2.jpg',
  '/assets/img/team/team-3.jpg',
  '/assets/img/team/team-4.jpg',
  '/assets/img/team/team-5.jpg',
  '/assets/img/team/team-6.jpg',
  '/assets/img/doctors/doctor-1.jpg',
  '/assets/img/doctors/doctor-2.jpg',
  '/assets/img/doctors/doctor-3.jpg',

  // Testimonial avatars
  '/assets/img/avatar-1.jpg',
  '/assets/img/avatar-1.webp',
  '/assets/img/avatar-2.jpg',
  '/assets/img/avatar-2.webp',
  '/assets/img/avatar-3.jpg',
  '/assets/img/avatar-3.webp',

  // About page
  '/assets/img/about/about-team.jpg',
  '/assets/img/about/about-team.webp',
  '/assets/img/about/about-banner.jpg',
  '/assets/img/about-team.jpg',
  '/assets/img/about-team.webp',
  '/assets/img/about.jpg',
  '/assets/img/about.webp',
]

async function downloadImage(urlPath) {
  const url = BASE + urlPath
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ImageBot/1.0)' },
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) return false // 404 etc — silently skip

    // Determine local path — strip /assets/img/ prefix
    const parts = urlPath.replace(/^\/assets\/img\//, '').split('/')
    const subDir = parts.length > 1 ? join(OUT_DIR, ...parts.slice(0, -1)) : OUT_DIR
    const filename = decodeURIComponent(parts[parts.length - 1])
    const dest = join(subDir, filename)

    if (existsSync(dest)) {
      console.log(`  ✓ skip: ${parts.join('/')}`)
      return true
    }

    mkdirSync(subDir, { recursive: true })
    const buf = await res.arrayBuffer()
    writeFileSync(dest, Buffer.from(buf))
    console.log(`  ↓ ${parts.join('/')} (${(buf.byteLength / 1024).toFixed(0)} KB)`)
    return true
  } catch {
    return false
  }
}

async function main() {
  console.log(`📦 Downloading ${IMAGES.length} candidate image URLs...\n`)
  let ok = 0, skip = 0, fail = 0

  for (const path of IMAGES) {
    const result = await downloadImage(path)
    if (result) ok++ ; else fail++
  }

  console.log(`\n✅ Done — downloaded/found: ${ok}, not found: ${fail}`)
  console.log(`   Images saved to public/assets/img/`)
}

main().catch(console.error)

