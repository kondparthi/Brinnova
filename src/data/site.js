export const PHONE        = '+91 91005 55511'
export const PHONE_HREF   = 'tel:+919100555511'
export const WHATSAPP     = 'https://api.whatsapp.com/send?phone=919100555511&text=Hello!%20I%20want%20to%20know%20about%20Brinnova%20rehabilitation%20services.'
export const EMAIL        = 'care@brinnovacare.com'
export const EMAIL_HREF   = 'mailto:care@brinnovacare.com'
export const SITE_URL     = 'https://www.brinnovacare.com'

export const socials = [
  { label: 'Facebook',  icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/brinnovacare' },
  { label: 'Instagram', icon: 'fab fa-instagram',  href: 'https://www.instagram.com/brinnovacare/' },
  { label: 'YouTube',   icon: 'fab fa-youtube',    href: 'https://www.youtube.com/channel/UCk6L23DPxvMYgRllGRcK7Mg' },
  { label: 'WhatsApp',  icon: 'fab fa-whatsapp',   href: 'https://api.whatsapp.com/send?phone=919100555511' },
]

export const conditionLinks = [
  { label: 'Neurological Rehabilitation',         to: '/services/neurological-recovery' },
  { label: 'Post-ICU Discharge Rehabilitation',   to: '/services/post-icu-discharge' },
  { label: 'Respiratory & Critical Illness Rehabilitation', to: '/services/respiratory-recovery' },
  { label: 'Orthopaedic Rehabilitation',          to: '/services/orthopaedic-recovery' },
  { label: 'Cardiac Rehabilitation',              to: '/services/cardio-rehab' },
  { label: 'Oncology Rehabilitation',             to: '/services/oncology-rehab' },
  { label: 'Geriatric Mobility and Balance Support', to: '/services/geriatric-rehabilitation' },
  { label: 'Palliative Rehabilitation & Chronic Condition', to: '/services/palliative-rehab' },
  { label: 'Post Surgical Rehabilitation',        to: '/services/post-surgical' },
  { label: 'Spine Rehabilitation',                to: '/services/spine-rehabilitation' },
]

export const therapyLinks = [
  { label: 'Physiotherapy',           to: '/rehab-zones/physiotherapy' },
  { label: 'Occupational Therapy',    to: '/rehab-zones/occupational-therapy' },
  { label: 'Speech & Swallow Therapy', to: '/rehab-zones/speech-therapy' },
  { label: 'Geriatric Rehabilitation',to: '/services/geriatric-rehabilitation' },
  { label: 'Spine Clinic',            to: '/services/post-surgical' },
  { label: 'Cardiopulmonary Rehab',   to: '/services/cardio-rehab' },
]

export const locationLinks = [
  { label: 'HITEC City, Hyderabad',  to: '/locations/hitec-city',   badge: '' },
  { label: 'Banjara Hills, Hyd',     to: '/locations/banjara-hills', badge: '' },
  { label: 'Indore, MP',             to: '/locations/indore',        badge: 'New' },
  { label: 'Bhubaneswar, Odisha',    to: '/locations/bhubaneswar',   badge: 'New' },
]

export const aboutLinks = [
  { label: 'About Brinnova',          to: '/about' },
  { label: 'Vision & Mission',        to: '/vision-mission' },
  { label: 'Infrastructure & Facilities', to: '/infrastructure' },
]

export const rehabZoneLinks = [
  {
    label: 'Physiotherapy',
    to: '/rehab-zones/physiotherapy',
    children: [
      { label: 'Robotics Therapy',        to: '/rehab-zones/robotic-rehabilitation' },
      { label: 'Exercise & Gait Training', to: '/rehab-zones/exercise-gait-training' },
    ],
  },
  { label: 'Occupational Therapy',      to: '/rehab-zones/occupational-therapy' },
  { label: 'Speech & Swallow Therapy',  to: '/rehab-zones/speech-therapy' },
  { label: 'Electrotherapy',            to: '/rehab-zones/electro-therapy' },
  { label: 'Long-Term ICU & Medically Monitored Rehab Beds', to: '/rehab-zones/long-term-icu' },
]
