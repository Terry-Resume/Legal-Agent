// The reviewer behind the Legal app.
//
// The published site has no server to hold a model key, so this is a clause
// checklist: it looks for the terms a studio agreement should contain and
// reports what it could not find. It reads wording, not meaning.
import { ApiError, routes } from '../studio/index.js'

const CLAUSES = [
  { name: 'IP assignment', find: /\b(assigns?|assignment|work[- ]made[- ]for[- ]hire|intellectual property)\b/i, risk: 'HIGH', why: 'Without a written assignment, the person who made the work usually keeps the copyright (17 U.S.C. § 204(a)).', fix: 'Add a present-tense assignment ("hereby assigns") covering all work made for the studio.' },
  { name: 'Payment terms', find: /(\$\s?\d|\b(compensation|revenue share|royalt|fee|paid|payment)\b)/i, risk: 'HIGH', why: 'The document does not say what is paid or when.', fix: 'State the amount or percentage, what triggers payment, and the payment schedule.' },
  { name: 'Definition of revenue', find: /\b(net|gross) revenue\b/i, risk: 'HIGH', when: /revenue share|royalt/i, why: 'A revenue share is only as clear as the revenue it is a share of.', fix: 'Define net revenue and list the deductions: store fees, refunds, taxes and recouped costs.' },
  { name: 'Contractor status', find: /\b(independent contractor|employee|AB 5|2775)\b/i, risk: 'HIGH', why: 'California presumes a worker is an employee unless the ABC test is met (Labor Code § 2775).', fix: 'State the relationship and keep notes on how each part of the ABC test is met.' },
  { name: 'Confidentiality', find: /\b(confidential|non-?disclosure|NDA)\b/i, risk: 'MEDIUM', why: 'Nothing protects unannounced work.', fix: 'Add a confidentiality clause, with the usual exceptions for public information and legal duties.' },
  { name: 'Ending the agreement', find: /\b(terminat|cancel|notice period)/i, risk: 'MEDIUM', why: 'It is unclear how either side can end this.', fix: 'Set a notice period and say what happens to unfinished work and unpaid amounts.' },
  { name: 'Governing law', find: /\b(governing law|governed by|jurisdiction|laws of)\b/i, risk: 'MEDIUM', why: 'No state is named, so a dispute starts with an argument about where to have it.', fix: 'Name the governing law and the county for disputes.' },
  { name: 'Credit', find: /\bcredit(s|ed)?\b/i, risk: 'LOW', why: 'Game credits are a common source of disputes after someone leaves.', fix: 'Say how the person is credited and whether that survives departure.' },
]
const FLAGS = [
  { name: 'Non-compete wording', find: /\bnon-?compet|shall not (work|engage) (for|with|in) (any )?(compet|other)/i, risk: 'HIGH', why: 'Non-competes are void in California (Business and Professions Code § 16600), and offering one can itself be unlawful (§ 16600.5).', fix: 'Remove it. Rely on confidentiality and IP terms instead.' },
  { name: 'One-sided power', find: /\b(sole discretion|unilateral)/i, risk: 'MEDIUM', why: 'One side can change the deal alone.', fix: 'Limit it to named cases, or require written agreement from both sides.' },
  { name: 'Perpetual obligation', find: /\b(perpetual|in perpetuity|forever)\b/i, risk: 'LOW', why: 'Open-ended duties are harder to enforce and to accept.', fix: 'Keep this for IP ownership. Give other duties an end date.' },
]
const AREA_NOTES = {
  'CA Employment Law / AB 5': ['HIGH', 'Contractor status turns on the ABC test in Labor Code § 2775. Part B is the hard one for studios: game artists do work that is the studio’s usual business.', 'Check whether the professional services exemption (§ 2778) fits, and write down why.'],
  'IP / Copyright Assignment': ['HIGH', 'A signed written transfer is needed to move copyright (17 U.S.C. § 204(a)). Paying for work does not transfer it.', 'Collect a signed assignment before any work goes into a build.'],
  'Privacy / CCPA': ['MEDIUM', 'The CCPA applies above revenue and data-volume thresholds (Civil Code § 1798.140). Smaller studios are often outside it, but app stores still ask for a privacy policy.', 'List what is collected, why, and how long it is kept.'],
  'Revenue Share Agreements': ['HIGH', 'Most disputes come from an undefined revenue pool, no reporting duty, and no rule for people who leave.', 'Define net revenue, report quarterly, and write the leaver rule now.'],
  'NDA / Confidentiality': ['MEDIUM', 'Courts enforce narrow confidentiality terms more readily than broad ones. An NDA cannot bar someone from reporting unlawful conduct (Government Code § 12964.5).', 'Define what is confidential, add the standard exceptions and the reporting carve-out.'],
  'Contractor Classification': ['HIGH', 'All three parts of the ABC test must be met, and set hours or required meetings count against it.', 'Review how the work really runs, not only what the contract says.'],
  'Game Licensing / Publishing': ['MEDIUM', 'Watch the scope of rights, the recoup order, and what happens if the publisher does not ship.', 'Ask for reversion of rights if launch or marketing commitments are missed.'],
}

const item = f => `- **${f.risk}: ${f.name}.** ${f.why} ${f.fix}`
const rank = { HIGH: 0, MEDIUM: 1, LOW: 2 }
const scope = '### What this does not check\n- Whether the terms are fair, or the amounts and dates right\n- How a court would read a clause\n- Anything not named above\n\nThis is a wording checklist, not legal advice. It can miss a clause that is phrased unusually, so have a lawyer read anything you plan to sign.'

export function reviewDocument(text) {
  const missing = CLAUSES.filter(c => (!c.when || c.when.test(text)) && !c.find.test(text))
  const flags = FLAGS.filter(f => f.find.test(text))
  const present = CLAUSES.filter(c => c.find.test(text))
  const all = [...flags, ...missing].sort((a, b) => rank[a.risk] - rank[b.risk])
  const high = all.filter(f => f.risk === 'HIGH').length
  return {
    level: high ? 'HIGH' : all.length ? 'MEDIUM' : 'LOW', findings: all.length,
    text: [
      `## ${high ? `${high} high-risk ${high === 1 ? 'issue' : 'issues'} to fix before signing` : all.length ? 'No high-risk gaps found' : 'Every clause on the checklist was found. That is not the same as the agreement being safe to sign'}`,
      flags.length ? `### Wording to change\n${flags.map(item).join('\n')}` : '',
      missing.length ? `### Not found\n${missing.map(item).join('\n')}` : '',
      present.length ? `### Found\n${present.map(c => `- ${c.name}`).join('\n')}` : '',
      `### Recommended next steps\n${all.length ? all.slice(0, 3).map((f, i) => `${i + 1}. ${f.fix}`).join('\n') : '1. Check names, dates and amounts, then send for signature.'}`,
      scope,
    ].filter(Boolean).join('\n\n'),
  }
}

function reviewSituation(text, area) {
  const [risk, why, fix] = AREA_NOTES[area] ?? ['MEDIUM', 'Decisions that change pay, ownership or someone’s role should be in writing and signed by both sides.', 'Write down the decision, who it affects, and which agreement it changes.']
  const flags = FLAGS.filter(f => f.find.test(text))
  const pay = /\b(unpaid|exposure|for free|no pay)\b/i.test(text)
  return {
    level: flags.some(f => f.risk === 'HIGH') || pay ? 'HIGH' : risk, findings: 1 + flags.length + (pay ? 1 : 0),
    text: [
      `## What applies here`, `- **${risk}: ${area || 'Studio decision'}.** ${why}`,
      pay ? '- **HIGH: Unpaid work.** Unpaid work for a company is risky under California wage law unless it meets a narrow exception, such as a genuine student placement.' : '',
      ...flags.map(item), '### Recommended next steps', `1. ${fix}`, '2. Save the answer with the agreement it affects.', scope,
    ].filter(Boolean).join('\n\n'),
  }
}

routes({
  'POST /api/legal-review': async ({ body }) => {
    if (!body.document?.trim()) throw new ApiError(400, 'Add some text to review')
    const out = body.type === 'document_review' ? reviewDocument(body.document) : reviewSituation(body.document, body.area)
    return { result: out.text, level: out.level, findings: out.findings }
  },
})
