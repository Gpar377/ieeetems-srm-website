// Board roster. Photos live in public/team/ as 4:5 portraits (560×700 works well).
// To add a photo: drop it in public/team/ and set `photo`. Without one, the card shows initials.
// Order here is the order on the site. The first member without a team is the root of the Tree view.

export type Member = {
  name: string
  role: string
  photo?: string
  /** Team from the board form. Groups people into branches in the Tree view; leave empty for the chair. */
  team?: string
  linkedin?: string
  github?: string
  quote?: string
}

export const board: Member[] = [
  {
    name: 'M Vaishnavi Sai',
    role: 'Chairperson',
    photo: 'team/vaishnavi.jpg',
    linkedin: 'https://www.linkedin.com/in/vaishnavi-sai-810366369',
    quote: 'Be yourself; everyone else is already taken.',
  },
  {
    name: 'Siddharth S',
    role: 'Co-Secretary and Technical Head',
    photo: 'team/siddharth.jpg',
    team: 'Tech',
    linkedin: 'https://www.linkedin.com/in/siddharth-s-9b356531a',
    github: 'https://github.com/zeus446',
    quote: 'Veni, vidi, vici.',
  },
  {
    name: 'Parthiv Gopa',
    role: 'Associate Tech Lead',
    team: 'Tech',
    photo: 'team/parthiv.jpg',
    github: 'https://github.com/Gpar377',
  },
  {
    name: 'A J Madhoomitha',
    role: 'Head of Operations',
    photo: 'team/madhoomitha.jpg',
    team: 'Operations',
    quote: 'Driven by purpose, inspired by possibilities.',
  },
  {
    name: 'A S Akkilesh Kumaar',
    role: 'Head of Entrepreneurship',
    photo: 'team/akkilesh.jpg',
    team: 'Entrepreneurship',
    linkedin: 'https://www.linkedin.com/in/akkilesh-kumaar-a0b17a355',
    quote: "Somewhere between changing the world and figuring out what I'm doing tomorrow.",
  },
  {
    name: 'Vijeta Sargam',
    role: 'Co-Head of Entrepreneurship',
    photo: 'team/vijeta.jpg',
    team: 'Entrepreneurship',
    linkedin: 'https://www.linkedin.com/in/vijeta-sargam',
    quote: 'Be cool 😎',
  },
  {
    name: 'Kaartish Maheswaran',
    role: 'Head of Design',
    photo: 'team/kaartish.jpg',
    team: 'Design and Creatives',
    github: 'https://github.com/kaartish',
    quote: '🖖',
  },
  {
    name: 'Diksha Jain',
    role: 'Associate Lead, Creatives',
    photo: 'team/diksha.jpg',
    team: 'Design and Creatives',
    linkedin: 'https://www.linkedin.com/in/jaindikshaa',
    quote: "Remember the colors that make you 'you', and paint them proudly.",
  },
]

export const advisors: Member[] = [
  { name: 'Abishai Gosula', role: 'Founding advisor', photo: 'team/abishai.jpg', linkedin: 'https://www.linkedin.com/in/abishai-george-e-gosula/' },
]

/**
 * Two letters shown until a photo is added. Leading single-letter initials are skipped when
 * two full words remain ("M Vaishnavi Sai" → "VS", "A S Akkilesh Kumaar" → "AK", "A J Madhoomitha" → "AM").
 */
export const initials = (name: string) => {
  const all = name.trim().split(/\s+/)
  const full = all.filter((x) => x.length > 1)
  const w = full.length >= 2 ? full : all
  return ((w[0]?.[0] ?? '') + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase()
}
