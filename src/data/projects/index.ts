import { mediaAssets } from '../mediaAssets'
import { mediaUrl } from '../../lib/media'

export type ProjectLane = 'selected' | 'side-quests'

export type ProjectMeta = {
  slug: string
  title: string
  /** Internal route, or same as liveUrl for external side quests */
  path: string
  blurb: string
  lane: ProjectLane
  thumbnail?: string
  thumbnailAlt?: string
  /** Live Vercel (or other) app URL — renders an embed card in Side quests */
  liveUrl?: string
  /** Show lock affordance; page is gated with PasswordGate */
  locked?: boolean
  /** Selected-lane project shown under the archive hairline */
  archive?: boolean
}

export const workLanes: {
  id: ProjectLane
  label: string
  heading: string
  empty: string
  note?: string
}[] = [
  {
    id: 'selected',
    label: 'Selected',
    heading: 'Selected projects',
    empty: 'Nothing here yet.',
  },
  {
    id: 'side-quests',
    label: 'Side quests',
    heading: 'Side quests',
    note: 'All live.',
    empty: 'Loose ends and half-baked fun. More soon.',
  },
]

const CDN = 'https://images.squarespace-cdn.com/content/v1/5a09f237017db2f48e166521'

export const projects: ProjectMeta[] = [
  {
    slug: 'readme',
    title: 'README.MD',
    path: '/readme',
    thumbnail: `${CDN}/d89d07cb-f684-45f8-a2d3-0fc2a05fb34f/u3369982172_A_simple_approachablesoothing_3d_cheeseburger_in__5e62d7d0-9941-4177-9b66-d68acf7f203a_0.png`,
    blurb: 'Who I am, what I design, and where to look.',
    lane: 'selected',
  },
  {
    slug: 'forma-cloud',
    title: 'Forma Cloud',
    path: '/forma-cloud',
    thumbnail: mediaUrl(mediaAssets.formaCloudThumb),
    thumbnailAlt: 'Forma Cloud',
    blurb: 'Web hub linking factory 3D data to eCommerce.',
    lane: 'selected',
  },
  {
    slug: 'forma-editor',
    title: 'Forma Editor',
    path: '/forma-editor',
    thumbnail: mediaUrl(mediaAssets.formaEditorThumb),
    thumbnailAlt: 'Forma Editor',
    blurb: '0–1 UX for a multi-platform 3D authoring suite.',
    lane: 'selected',
  },
  {
    slug: 'secret-stash',
    title: 'SecretStash',
    path: '/secret-stash',
    thumbnail: mediaUrl(mediaAssets.secretStashHeroBg),
    blurb: 'AI packing companion for expedition-style trips.',
    lane: 'selected',
  },
  {
    slug: 'gen-ai',
    title: 'Gen AI in Render Studio',
    path: '/gen-ai',
    thumbnail: `${CDN}/7ba24a44-912f-44ac-acf7-e62751ff8d3f/u3369982172_httpss.mj.runrm4Iv7qL894_httpss.mj.runSyQC41kO9QM_782df3cd-7b02-4b40-a85c-e7457435f480_1.png`,
    blurb: 'AI-assisted design process and background generation.',
    lane: 'selected',
  },
  {
    slug: 'render-studio',
    title: 'Render Studio',
    path: '/render-studio',
    thumbnail: `${CDN}/1622387590296-0547A2FO0Q310CSC2RE7/Concept%2BMock%2B-%2BRS%2BCloud.jpg`,
    blurb: 'Marketing content factory for configurable 3D products.',
    lane: 'selected',
  },
  {
    slug: 'ar-vr',
    title: 'AR/VR Design',
    path: '/ar-vr',
    thumbnail: `${CDN}/1560628466725-X2CISGSPR9AIAK5XBVKS/image-asset.jpeg`,
    blurb: 'Spatial annotation, mobile AR, VR experiments, and more.',
    lane: 'selected',
  },
  {
    slug: 'junyi',
    title: 'Junyi Academy',
    path: '/junyi',
    thumbnail: `${CDN}/1531196261851-H975ZKAG60XRKX9H432D/Asset+3haha.png`,
    blurb:
      'Design for social impact, an open learning platform for K-12 educators and students',
    lane: 'selected',
    locked: true,
    archive: true,
  },
  {
    slug: 'ford',
    title: 'Ford - Audio Experience',
    path: '/ford',
    thumbnail: `${CDN}/1531240007005-CNX9B6XJZJA9R8G6GVHU/Asset+1car.png`,
    blurb: 'Autonomous vehicle dashboard and earcon design.',
    lane: 'selected',
    locked: true,
    archive: true,
  },
  {
    slug: 'digital-poetry-scrapbook',
    title: 'Digital Poetry Scrapbook',
    path: 'https://digital-poetry-scrapbook.vercel.app/',
    liveUrl: 'https://digital-poetry-scrapbook.vercel.app/',
    thumbnail: '/side-quests/digital-poetry-scrapbook.png',
    blurb: 'Moving pictures typed out in letters, numbers, and ASCII.',
    lane: 'side-quests',
  },
  {
    slug: 'lift-tracker',
    title: 'Lift Tracker',
    path: 'https://dunnhumby-lift-ledger.vercel.app/',
    liveUrl: 'https://dunnhumby-lift-ledger.vercel.app/',
    thumbnail: '/side-quests/lift-tracker.png',
    blurb:
      'Did the campaign move sales? A dashboard on dunnhumby’s public grocery data.',
    lane: 'side-quests',
  },
  {
    slug: 'capital-gang',
    title: 'Capital Gang',
    path: 'https://capital-gang.vercel.app/',
    liveUrl: 'https://capital-gang.vercel.app/',
    thumbnail: '/side-quests/capital-gang.png',
    blurb:
      'A public ledger of congressional stock trades. See how the capital gang games.',
    lane: 'side-quests',
  },
  {
    slug: 'ringcard',
    title: 'RingCard',
    path: 'https://muaythai-schedule.vercel.app/',
    liveUrl: 'https://muaythai-schedule.vercel.app/',
    thumbnail: '/side-quests/ringcard.png',
    blurb:
      'A martial arts event platform for the biggest, most exciting fight nights in the world.',
    lane: 'side-quests',
  },
  {
    slug: 'pangu',
    title: 'Pangu',
    path: 'https://nuwa-six.vercel.app/',
    liveUrl: 'https://nuwa-six.vercel.app/',
    thumbnail: '/side-quests/pangu.png',
    blurb: 'The most iconic landscapes and representing locations in our world.',
    lane: 'side-quests',
  },
  {
    slug: 'eyewall-lab',
    title: 'Eyewall Labs',
    path: 'https://eyewall-labs.vercel.app/',
    liveUrl: 'https://eyewall-labs.vercel.app/',
    thumbnail: '/side-quests/eyewall-lab.png',
    blurb: 'Live brand site for my own registered firm Eyewall Labs.',
    lane: 'side-quests',
  },
  {
    slug: 'earth-101',
    title: 'Earth 101',
    path: 'https://earth101.vercel.app/',
    liveUrl: 'https://earth101.vercel.app/',
    thumbnail: '/side-quests/earth-101.png',
    blurb: 'A passport for learning the planet.',
    lane: 'side-quests',
  },
]

export function worksHashForPath(pathname: string) {
  const project = projects.find((item) => item.path === pathname)
  return project?.lane === 'side-quests' ? '#side-quests' : '#works'
}

const caseStudies = projects.filter(
  (item) => item.lane === 'selected' && item.path.startsWith('/'),
)

export function nextCaseStudy(pathname: string) {
  const index = caseStudies.findIndex((item) => item.path === pathname)
  if (index === -1) return null
  const next = caseStudies[(index + 1) % caseStudies.length]
  return { title: next.title, path: next.path }
}

export { CDN }

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    import.meta.hot?.invalidate()
  })
}
