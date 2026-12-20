import { languages, phraseLookup } from './phrases'
export const tools = ['translate', 'simplify', 'explain', 'correct', 'summarize'] as const
export type Tool = (typeof tools)[number]
export type Output = { text: string; via: string; note?: string; source?: string }
export const sample =
  'Through a process known as transpiration, trees release water vapor into the atmosphere. This additional moisture can contribute to the formation of clouds and increase the likelihood of rainfall.'
const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' })
const wordSplitter = new Intl.Segmenter('en', { granularity: 'word' })
export const words = (text: string) =>
  Array.from(wordSplitter.segment(text))
    .filter((w) => w.isWordLike)
    .map((w) => w.segment)
function sentences(text: string) {
  return text
    .split(/\n+/)
    .flatMap((line) => Array.from(segmenter.segment(line), (p) => p.segment.trim()))
    .filter(Boolean)
}
const stop = new Set(
  'a an the this that what is are was were do did does of at with in on for or and to be but so by as from their your by into it its also can could has have had will they if when not after than more how very through about other than which his her any who there some why would these those often such all first one out over each much you only may our where while about between'.split(
    ' ',
  ),
)
function tokens(text: string) {
  return words(text.toLowerCase()).filter((w) => !stop.has(w) && !/^[0-9]+$/.test(w))
}
function frequencies(keys: string[]) {
  const freq = new Map<string, number>()
  for (const k of keys) freq.set(k, (freq.get(k) ?? 0) + 1)
  return freq
}
function ranked(text: string) {
  const units = [...new Set(sentences(text))]
  const terms = units.map((s) => [...new Set(tokens(s))])
  const counts = frequencies(terms.flat())
  return units
    .map((s, i) => {
      const score =
        terms[i].reduce((n, t) => n + Math.log(1 + (counts.get(t) ?? 0)), 0) /
        Math.sqrt(4 + terms[i].length)
      return { s, i, score: score * (i === 0 ? 1.32 : 1) }
    })
    .sort((a, b) => b.score - a.score)
}
const upperFirst = (word: string) => word.slice(0, 1).toUpperCase() + word.slice(1)
function change(text: string, pattern: RegExp, replacement: string) {
  return text.replace(pattern, (part) =>
    /^[A-Z]/.test(part) ? upperFirst(replacement) : replacement,
  )
}
const plainTerms: Record<string, string> = {
  'in order to': 'to',
  'for the purpose of': 'for',
  'due to the fact that': 'because',
  'as a consequence of': 'because of',
  'in the event that': 'if',
  'in the absence of': 'without',
  'in the vicinity of': 'near',
  'in the majority of cases': 'usually',
  'at the present time': 'now',
  'at this point in time': 'now',
  'at a later date': 'later',
  'as soon as possible': 'as soon as you can',
  'in spite of the fact that': 'although',
  'in the near future': 'soon',
  'with the exception of': 'except',
  'with regard to': 'about',
  'on a daily basis': 'every day',
  'on a regular basis': 'regularly',
  'a large number of': 'many',
  'a number of': 'several',
  'is required to': 'must',
  'are required to': 'must',
  'is able to': 'can',
  'are able to': 'can',
  'has the ability to': 'can',
  'have the ability to': 'can',
  'has the potential to': 'could',
  'make a decision': 'decide',
  'provide assistance': 'help',
  'take into consideration': 'consider',
  'prior to': 'before',
  'following the completion of': 'after',
  'subsequent to': 'after',
  'in relation to': 'about',
  'despite the fact that': 'although',
  'in excess of': 'more than',
  'no less than': 'at least',
  'known as': 'called',
  'into the atmosphere': 'into the air',
  'contribute to the formation of': 'help form',
  'increase the likelihood of': 'raise the chance of',
  'a sufficient amount of': 'enough',
  necessitate: 'require',
  necessitates: 'requires',
  'in an effort to': 'to',
  'in light of the fact that': 'because',
  'at the earliest opportunity': 'as soon as possible',
  'render assistance': 'help',
  utilize: 'use',
  utilizes: 'uses',
  utilized: 'used',
  utilizing: 'using',
  utilise: 'use',
  utilisation: 'use',
  utilization: 'use',
  commence: 'start',
  commenced: 'started',
  commencement: 'start',
  terminate: 'end',
  obtain: 'get',
  acquire: 'get',
  'acquisition of': 'getting',
  initiate: 'start',
  'initiate the process': 'start',
  implement: 'put in place',
  demonstrate: 'show',
  demonstrates: 'shows',
  indicate: 'show',
  indicates: 'shows',
  assist: 'help',
  assistance: 'help',
  facilitate: 'help with',
  numerous: 'many',
  additional: 'extra',
  approximately: 'about',
  sufficient: 'enough',
  insufficient: 'too little',
  subsequently: 'later',
  consequently: 'as a result',
  furthermore: 'also',
  nevertheless: 'still',
  therefore: 'so',
  however: 'but',
  regarding: 'about',
  frequently: 'often',
  occasionally: 'sometimes',
  immediately: 'right away',
  currently: 'now',
  individuals: 'people',
  require: 'need',
  requires: 'needs',
  'request assistance': 'ask for help',
  reside: 'live',
  endeavor: 'try',
  'attempt to': 'try to',
  modify: 'change',
  modification: 'change',
  retain: 'keep',
  ensure: 'make sure',
  verify: 'check',
  notify: 'tell',
  encounter: 'come across',
  encountered: 'came across',
  components: 'parts',
  substantial: 'large',
  significant: 'important',
  optimal: 'best',
  advantageous: 'helpful',
  rainfall: 'rain',
  excessive: 'too much',
  discontinue: 'stop',
  remainder: 'rest',
  'approximately equal to': 'about',
  difficulties: 'problems',
  concerning: 'about',
  objective: 'goal',
  permitted: 'allowed',
  prohibited: 'banned',
  expedite: 'speed up',
  comprehend: 'understand',
  'participate in': 'take part in',
  disseminate: 'share',
  'information regarding': 'information about',
  multiple: 'several',
  regulations: 'rules',
  expenditures: 'costs',
  exclusively: 'only',
  previously: 'before',
  subsequent: 'later',
  'principal reason': 'main reason',
  'in close proximity to': 'near',
  'in a timely manner': 'on time',
}
function replacements(dict: Record<string, string>) {
  const search = new RegExp(
    '\\b(?:' +
      Object.keys(dict)
        .sort((a, b) => b.length - a.length)
        .join('|') +
      ')\\b',
    'gi',
  )
  return (text: string) =>
    text.replace(search, (word) => {
      const plain = dict[word.toLowerCase()]
      return /^[A-Z]/.test(word) ? upperFirst(plain) : plain
    })
}
const simple = replacements(plainTerms)
const spelling = replacements({
  teh: 'the',
  hte: 'the',
  adn: 'and',
  recieve: 'receive',
  recieved: 'received',
  recieving: 'receiving',
  definately: 'definitely',
  definatly: 'definitely',
  occured: 'occurred',
  seperate: 'separate',
  adress: 'address',
  becuase: 'because',
  freind: 'friend',
  wierd: 'weird',
  neccessary: 'necessary',
  necesary: 'necessary',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  succesful: 'successful',
  sucessful: 'successful',
  untill: 'until',
  alot: 'a lot',
  wich: 'which',
  writting: 'writing',
  explaination: 'explanation',
  goverment: 'government',
  langauge: 'language',
  enviroment: 'environment',
  thier: 'their',
  tounge: 'tongue',
  correctlyy: 'correctly',
  grammer: 'grammar',
  sentance: 'sentence',
  mispelled: 'misspelled',
  mispeling: 'misspelling',
  eror: 'error',
  erors: 'errors',
  mesage: 'message',
  pleese: 'please',
  problemm: 'problem',
  tihs: 'this',
  havent: "haven't",
  wasnt: "wasn't",
  wouldnt: "wouldn't",
  shouldnt: "shouldn't",
  couldnt: "couldn't",
  isnt: "isn't",
  doesnt: "doesn't",
  didnt: "didn't",
  arent: "aren't",
  dont: "don't",
  im: "I'm",
  ive: "I've",
  youre: "you're",
  cant: "can't",
  wont: "won't",
  thats: "that's",
  itselfs: 'itself',
})
// Avoid modifying links, e-mail addresses and inline code.
function prose(text: string, fn: (part: string) => string) {
  return text
    .split(
      /(```[\s\S]*?(?:```|$)|~~~[\s\S]*?(?:~~~|$)|https?:\/\/\S+|www\.\S+|\S+@\S+\.\S+|`[^`\n]*`)/gi,
    )
    .map((part, i) => (i % 2 ? part : fn(part)))
    .join('')
}
export function simplify(text: string) {
  return prose(text, simple)
}
export function correct(text: string) {
  let s = prose(text, (part) => {
    let value = spelling(part)
      .replace(/\bi\b/g, 'I')
      .replace(/\b(the|and|a|an|in|to|of|for|is|it|I|on|this|that|with)(?:[ \t]+\1\b)+/gi, '$1')
    value = value
      .replace(/\b(he|she|it|this|that) (?:are|am)\b/gi, '$1 is')
      .replace(/\b(you|they|we|these|those) (?:is|am)\b/gi, '$1 are')
      .replace(/\b(he|she|it) (?:don't|do not)\b/gi, "$1 doesn't")
      .replace(/\b(he|she|it) have\b/gi, '$1 has')
      .replace(/\b(you|we|they|I) has\b/gi, '$1 have')
      .replace(/\b(we|you|they) was\b/gi, '$1 were')
      .replace(/\bI (?:is|are)\b/g, 'I am')
      .replace(/\b(he|she|it) go\b/gi, '$1 goes')
      .replace(/\b(he|she|it) do(?! not)\b/gi, '$1 does')
      .replace(
        /\b([Aa]) (apple|example|error|issue|idea|invoice|opportunity|order|email|article|answer|hour)\b/g,
        '$1n $2',
      )
      .replace(
        /\b([Aa])n (book|test|message|report|letter|problem|user|tool|meeting|question|mistake|project)\b/g,
        '$1 $2',
      )
      .replace(/\b(we|you|they|I) doesn't\b/gi, "$1 don't")
      .replace(/[ \t]+([.,!?;:])/g, '$1')
      .replace(/([,!?;])(?=[a-zA-Z])/g, '$1 ')
      .replace(/[ \t]{2,}/g, ' ')
    return change(value, /\bcould of\b/gi, 'could have')
  })
  s = prose(s, (part) =>
    part.replace(
      /(^|[.!?]\s+|\n)([a-z])(?![a-z]*:\/\/|\S*@|[A-Z])/g,
      (_, p, c) => p + c.toUpperCase(),
    ),
  )
  if (/[a-z]$/i.test(s) && words(s).length >= 3 && !/(?:https?:\/\/|www\.|@)\S+$/i.test(s))
    s += /^(?:what|when|who|why|where|how|which|can you|could you|do you|are you|is there)\b/i.test(
      s,
    )
      ? '?'
      : '.'
  return s
}
const glossary: Record<string, string> = {
  transpiration:
    'Plants take up water through their roots and release some of it as vapor through tiny openings in their leaves. That moisture can later become part of a cloud.',
  atmosphere:
    'The layer of gases surrounding a planet. Here on Earth it includes the air we breathe.',
  'water vapor':
    'Water in the form of a gas. Unlike mist or cloud droplets, the gas itself is invisible.',
  evaporation: 'Liquid water changes into a gas. This is how a wet towel dries.',
  condensation:
    'Water vapor cools and turns into tiny liquid drops, like the drops on a cold glass.',
  photosynthesis:
    'Plants use light to turn water and carbon dioxide into sugars. They release oxygen in the process.',
  biodiversity:
    'The variety of living things, from differences within one species to entire ecosystems.',
  ecosystem:
    'Living things and their surroundings interact as a system. A pond and its fish, plants, water and soil are one example.',
  'climate change':
    'A long-term shift in typical weather patterns, such as temperature and rainfall.',
  sustainability:
    'Meeting needs today while keeping resources and opportunities available to future generations.',
  'artificial intelligence':
    'Computer systems that perform tasks such as recognizing speech, finding patterns or generating text.',
  'machine learning':
    'Computers learn patterns from examples. A spam filter, for instance, can learn from emails marked as junk.',
  algorithm: 'A sequence of steps for solving a problem, much like following a recipe.',
  'neural network':
    'A model made of connected units that adjust how strongly they influence one another as the model learns from examples.',
  api: 'An application programming interface is an agreed way for two pieces of software to exchange requests and responses.',
  cache:
    'A temporary store of data that can be reused quickly, such as images your browser already downloaded.',
  latency:
    'The delay between a request and the first response. A long pause after clicking a link is one example.',
  bandwidth: 'How much data a connection can carry in a given time.',
  database: 'An organized collection of information that can be searched and updated.',
  encryption:
    'A method for turning readable data into a form that requires a suitable key to read.',
  'open source':
    'Software whose license lets people inspect, modify and share its source code under stated conditions.',
  'compound interest':
    'Interest is calculated on both the original amount and interest already added.',
  inflation:
    'An increase in the general level of prices over time, which reduces what the same amount of money can buy.',
  opportunity: 'A chance to do something.',
  deadline: 'The latest time or date by which something needs to be done.',
  inventory: 'The goods or materials an organization has in stock.',
  logistics: 'Planning how goods are moved, stored and delivered.',
  'supply chain':
    'The people, activities and resources involved in making a product and getting it to the customer.',
  invoice: 'A document that lists goods or services and the payment requested for them.',
  reimbursement: 'Paying someone back for money they already spent.',
  correlation:
    'Two things tend to change together. That alone does not establish that one causes the other.',
  hypothesis: 'A proposed explanation that can be tested against observations.',
  gravity: 'The attraction between masses. It is why a dropped ball falls toward Earth.',
  inertia:
    'An object keeps moving at the same speed in the same direction, or stays at rest, unless a net force acts on it.',
  'quantum computing':
    'Computing with quantum bits, which can combine possible states and interfere with each other during a calculation.',
  blockchain:
    'A shared record organized into linked blocks. Each block contains a digital reference to the previous one.',
  'cognitive load': 'The amount of information your working memory has to handle at once.',
  neuroscience: 'The study of the brain, spinal cord and other parts of the nervous system.',
  'renewable energy': 'Energy from sources that replenish naturally, such as sunlight and wind.',
}
function explain(text: string): Output {
  const hits = Object.entries(glossary)
    .map(([term, meaning]) => ({
      term,
      meaning,
      index: text.search(new RegExp('\\b' + term + 's?\\b', 'i')),
    }))
    .filter((h) => h.index >= 0)
    .sort((a, b) => a.index - b.index)
    .slice(0, 3)
  if (hits.length)
    return {
      text: hits
        .map((h) => (h.term === 'api' ? 'API' : upperFirst(h.term)) + ' — ' + h.meaning)
        .join('\n\n'),
      via: 'Glossary',
    }
  const cause = text.match(
    /^(.+?)\s+(because|so that|although|but|therefore|so)\s+([^.!?]+)[.!?]?$/i,
  )
  if (cause) {
    const [a, b] = (
      {
        because: ['Statement', 'Reason'],
        'so that': ['Action', 'Purpose'],
        although: ['Main point', 'Qualification'],
        but: ['First point', 'Contrast'],
        therefore: ['Reason', 'Conclusion'],
        so: ['Reason', 'Result'],
      } as Record<string, string[]>
    )[cause[2].toLowerCase()]
    return {
      text:
        a +
        ' — ' +
        simplify(cause[1].replace(/,$/, '')) +
        '\n\n' +
        b +
        ' — ' +
        upperFirst(simplify(cause[3])),
      via: 'Sentence structure',
    }
  }
  const hitsPlain = Object.entries(plainTerms)
    .filter(([term]) => text.search(new RegExp('\\b' + term + '\\b', 'i')) >= 0)
    .slice(0, 4)
  if (hitsPlain.length)
    return {
      text: hitsPlain.map(([term, plain]) => '“' + term + '” means “' + plain + '”.').join('\n'),
      via: 'Plain English',
    }
  const units = ranked(text)
  if (units.length < 2)
    return {
      text: '',
      via: 'Glossary',
      note: 'No matching definition. Select more context or try Chrome AI for a broader explanation.',
    }
  const repeated = [...frequencies(tokens(text))]
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([k]) => k)
  return {
    text:
      'Key sentence — ' +
      units[0].s +
      (repeated.length
        ? '\n\nRepeated terms — ' + repeated.join(', ')
        : '\n\nRelated sentence — ' + units[1].s),
    via: 'Reading guide',
    note: 'A sentence guide is available for this passage. Try Chrome AI for a fuller explanation.',
  }
}

export function local(tool: Tool, raw: string, from = 'auto', to = 'de', brief = true): Output {
  const text = raw.trim()
  if (!text) return { text: '', via: '' }
  if (tool === 'translate') {
    const phrase = phraseLookup(text, from, to)
    if (phrase && phrase.source !== to)
      return { text: phrase.translation, source: phrase.source, via: 'Phrasebook' }
    if ((phrase?.source ?? from) === to)
      return {
        text: '',
        via: '',
        note: 'The source and target are both ' + languages[to] + '. Choose another target.',
      }
    return { text: '', via: '' }
  }
  if (tool === 'explain') return explain(text)
  if (tool === 'summarize') {
    const ranking = ranked(text)
    const count = brief ? 1 : Math.min(5, Math.ceil(ranking.length * 0.4))
    const result = ranking
      .slice(0, count)
      .sort((a, b) => a.i - b.i)
      .map((row) => row.s)
      .join(' ')
    return {
      text: result,
      via: 'Key sentences',
      note:
        ranking.length === 1
          ? 'Only one distinct sentence. Try Chrome AI to shorten it.'
          : undefined,
    }
  }
  const result = tool === 'simplify' ? simplify(text) : correct(text)
  return {
    text: result,
    via: 'English rules',
    note:
      result === text
        ? tool === 'simplify'
          ? 'No simpler phrases found by the English rules.'
          : 'No issues found by the basic English checks.'
        : undefined,
  }
}
