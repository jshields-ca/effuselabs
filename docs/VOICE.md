# Effuse Labs: Voice

How Effuse Labs writes. This replaces the one-line "Brand Voice & Tone"
section of `EFFUSELABS_BRAND_STYLEGUIDE.md`, which described a voice
("empowering, inspiring") the site has since moved away from. It is drawn from
the copy that is live now, the homepage, `/services/self-hosting` and
`/services/brand-and-web`, because that copy is where the voice actually
settled.

Lumina has its own voice, in
[its own repository](https://github.com/effuselabs/lumina/blob/main/docs/voice.md).
This document is for the firm.

---

## 1. The voice in one paragraph

We sound like a capable neighbour who happens to run servers: plain, specific,
a little dry, and honest about the catch. We tell a small-business owner what
we will do, what it costs them in effort, and what happens if they leave. We
would rather name the tool than describe a "solution", and rather show the
standard we hold this site to than claim one.

## 2. Five traits, and what each is not

| We are                     | Not                | What it looks like on the page                                                                     |
| -------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| **Plain**                  | Simplistic         | "Updates, backups and monitoring handled for you." Short words, no acronym without its meaning.    |
| **Concrete**               | Technical for show | Nextcloud, Paperless-ngx, "test restores", "a server in Canada". Real nouns, not categories.       |
| **Candid**                 | Self-deprecating   | "Self-hosting has always had a catch: someone has to look after it. That's us."                    |
| **On the owner's side**    | Salesy             | "No lock-in, including to us." "Everything is yours, including the option to never call us again." |
| **Quietly sure of itself** | Hyped              | Proof over adjectives: "We test that the backups actually restore."                                |

## 3. How we write it

### Who is speaking

- **"We"** is Effuse Labs. **"You"** is the business owner reading. Write to
  one person, not to "businesses" in the abstract.
- **Jeremy appears in the third person** on company pages ("Jeremy Shields, the
  founder…"), and in the **first person only where he is quoted or signs**: the
  founder statement, pull quotes. Don't let "I" leak into company copy.
- Effuse Labs is small and says so. Don't imply a team, an office or a client
  list that doesn't exist.

### Headlines

- **Sentence case**, always. "Own your software. Skip the upkeep.", not
  "Own Your Software. Skip The Upkeep."
- The house pattern is **a claim, then the reassurance that removes the
  objection**: "Own your software. We'll keep it running." Use it for page and
  section heads; don't force it into every card title.
- A headline should still make sense with the page around it removed.

### Body copy

- **Lead with what changes for the reader**, then how. "Scan a receipt once and
  find it again in seconds" before "OCR and tagging".
- **Name the catch before the reader does.** Owning software means maintaining
  it; say so, then say who maintains it.
- **End a paragraph on its strongest line**, and let it be short. "A backup
  nobody has restored is only a hope." One of these per section is a voice;
  three is a tic.
- **Numbers and standards are specific**: "WCAG AA", "since 2000", "more than
  500 people". On first use per page, say what the standard is: "recognized
  accessibility standards (WCAG AA)".
- **Examples are labelled as examples.** Scenarios say "For example" and name no
  business and claim no result. See §5.

### Mechanics

- **Canadian spelling**: colour, centre, licence (noun), cheque, but
  _-ize_: recognize, organization. (The site currently mixes
  "recognise" and "recognized"; -ize is the Canadian Oxford form.)
- **Curly quotes and apostrophes** in `content/*.ts` (’ “ ”). In JSX text,
  `&apos;` is fine; ESLint requires it.
- **Em dashes sparingly.** Prefer a full stop or a colon. Two in a paragraph is
  too many.
- **Oxford comma**: yes.
- **Product and tool names** are spelled the way their makers spell them:
  Paperless-ngx, Cal.com, Invoice Ninja, Vaultwarden, WordPress.
- **CTAs say what happens**: "Start a conversation", "See the details", "Get
  in touch". Not "Learn more" on its own, not "Submit".

## 4. Words

### Use

own, run, keep running, yours, plain, in the open, set up, look after,
open source (noun) / open-source (adjective), self-hosted, small business,
local, accessible, tested, retainer, "for example".

### Avoid

| Avoid                                                      | Why                                                       | Say instead                                     |
| ---------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------- |
| seamless, effortless, frictionless                         | Nothing is; the reader knows it                           | Say what step disappears                        |
| leverage, synergy, unlock, supercharge, game-changing      | Consultancy filler, the opposite of plain                 | use, combine, let you, faster                   |
| solution(s)                                                | Hides the noun                                            | Name the tool or the service                    |
| empower, revolutionize, democratize (in body copy)         | Big verbs that promise more than a sentence can prove     | Say who can now do what                         |
| cutting-edge, best-in-class, world-class, enterprise-grade | Unprovable, and not who we serve                          | Name the standard or the specific capability    |
| intelligent, AI-powered, smart                             | Implies product features we don't ship                    | Describe what it does                           |
| illuminate, radiate, pour out (as metaphor)                | The brand's imagery belongs in the visuals, not the prose | Explain the name once, on About, and stop there |
| "just", "simply", "easy"                                   | Condescending when the reader finds it isn't              | Cut it                                          |
| users                                                      | Too abstract for a small business                         | your staff, your customers, your team           |

"Democratize" and "empower" are values the firm genuinely holds (see the About
page brief). The rule is about _showing_ them: "free to run yourself, and
yours if you leave" is democratization; the word itself isn't.

## 5. Claims don't outrun their sources

This is the rule the rest depends on. The site once advertised Lumina features
that didn't exist, and the copy reads as trustworthy only because that is no
longer true.

- **Lumina** facts come only from the Lumina repo's `docs/PLAN.md` and README.
  Status words are exact: _pre-release_, _planned_, _in development_. Never
  "available", "launching soon" or a date that isn't in the plan.
- **Jeremy's background** comes only from his résumé and scootr.ca/about, cited
  line by line in `content/experience.ts`. Don't round up ("20+ years" when the
  source says "since 2000" is fine; "decades of enterprise experience" is not).
- **No invented clients, testimonials, results or numbers.** Scenarios are
  illustrations and are labelled as such until real clients agree to be named.
- **Prefer proof we can point at.** "This site uses it." A named tool, a
  public repo, a stated standard. If we can't point at it, soften it to what we
  can, or cut it.
- **Proof is about the client's work, not our pipeline.** How effuse.io is
  tested belongs on `/accessibility`, not in a sales argument. Talk about what
  we build into a client's products and tools; our own sites are the example,
  not the pitch.
- **Don't overstate our own testing.** We recommend mature, well-supported
  open source, and we build and test each setup on the client's own server (or
  one rented for them). We don't claim to have run every tool ourselves first.
  Jeremy's homelab is personal (his own and his family's software): mention it
  at most, never as a testing ground for client tools.
- **Links**: to the Lumina repo where it helps, or to the
  [effuselabs](https://github.com/effuselabs) GitHub organization. Never to
  this site's repository.
- **Future tense is a promise.** "We test that the backups restore" is a
  commitment Jeremy will be held to. Write only what the service actually
  includes.
- Copy with business meaning (pricing, positioning, service scope) is drafted
  here and approved by Jeremy before it merges.

## 6. Talking about how we work

The firm has views worth stating, and the voice has a way to state each one
without preaching.

- **Open source**: practical, not ideological. Lead with what the owner gets
  (no per-seat fees, their data, the right to leave), then the principle.
- **Accessibility**: personal and specific. It is why the firm exists, so it can
  be said plainly and once, then shown everywhere. Frame it as something we
  build into every product and every tool we choose or set up for a client,
  with our own sites and products reflecting it.
- **AI-assisted development**: open and unembarrassed. AI tools
  write much of our code, and a person doesn't read every line. Every change
  has to pass automated checks, and Jeremy decides what we build and answers
  for what ships. Never claim more review than that, never sell it as magic and never hide it.
- **Learning on the bleeding edge**: framed as curiosity with discipline: we
  try new tools early and keep learning, but recommend only software that is
  mature and well supported, and test every setup before a client relies on
  it. "He has watched every wave of web technology arrive
  and knows which ones lasted."

## 7. Before and after

Older copy still on the site, and how the current voice would say it. (These
are illustrations of the voice, not approved replacements: the founder
statement is Jeremy's own words to change.)

> **Before:** "Our purpose is to pour out a continuous stream of elegant,
> accessible, and truly intuitive tools that empower local businesses to not
> just compete, but to thrive."
>
> **After:** "We build tools that small businesses can own outright, that work
> for every person who uses them, and that we keep running so nobody on your
> staff has to."

> **Before:** "Intelligent Software for Small Business Growth." (retired
> tagline)
>
> **After:** "Own your software. We'll keep it running."

> **Before:** "Our Products" / "Own Your Tools, Not Rent Them"
>
> **After:** "Our products" / "Own your tools, don't rent them"

## 8. Checklist before copy ships

1. Could a salon owner read it aloud without stumbling on a word?
2. Is every tool, standard and number named specifically?
3. Is every factual claim traceable to a source in §5?
4. Is the catch named, and is the owner's way out stated?
5. Headlines in sentence case, Canadian spelling, no word from the avoid list?
6. Does it sound like the homepage hero and `/services/self-hosting`? Those are
   the reference pages for this voice.
