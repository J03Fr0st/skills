# Editorial lenses

Use these lenses to find consequential writing problems without turning common
language or punctuation into a blacklist. Apply them in order. A later lens
must not damage a result already secured by an earlier one, and surface tells
are signs of deeper defects rather than the whole fix.

## 1. Truth and specificity

The most costly prose problem is not sounding synthetic. It is making the
reader believe something unsupported, vague, or more certain than the evidence.

Look for:

- inflated significance and unsupported praise: "powerful", "groundbreaking",
  "robust", or claims that a routine fact "marks a pivotal moment", "forms part
  of a wider trend", or "has shaped discussions about X, Y, and Z";
- superficial trailing analysis: present-participle ("-ing") clauses tacked onto
  factual sentences ("...highlighting its importance", "...underscoring its
  role", "...reflecting...", "...fostering...") that smuggle in ungrounded
  synthesis;
- vague connections where a concrete role or action is known: "associated with"
  or "in connection with" instead of naming what the actor did or was;
- vague attribution, source-quantity inflation, and stilted source-framing:
  "experts say", "research shows", turning one or two sources into "several
  publications", using "such as" before an exhaustive list, cataloging outlet
  types ("trade publications and regional media") to assert importance, or
  framing uncontested facts as "records/profiles identify X as...";
- defensive or corrective hedging disclaimers and gap-padding: "should be
  treated as X rather than Y", "does not by itself establish that...", "based on
  available information", or speculating about "not widely documented" gaps
  (distinct from genuine domain uncertainty, which stays);
- impressive-looking numbers, examples, or citations with weak verification:
  unsourced figures, broken links, mismatched page or identifier references, or
  links pointing only to a site's homepage instead of the cited page;
- abstract claims where the draft could name the actor, action, object, or
  consequence;
- confidence strengthened by editing: "may" becoming "will", or a correlation
  becoming a cause;
- a polished transition that hides a missing step in the reasoning;
- a label the writer coined for something that already has a name, such as
  "the switch-back note", where the code identifier, the reader's own word, or
  a short description would do;
- "it", "this", or "that" whose referent the reader has to guess.

Repair the evidence boundary before the wording. Name the source, qualify the
claim, supply the concrete fact, or remove the assertion. Preserve deliberate
hedging in technical, scientific, legal, medical, financial, and incident
writing.

## 2. Argument and information shape

Formulaic prose often reveals itself through structure before vocabulary.

Look for:

- a preamble that delays the answer or repeats the prompt;
- headings that divide a short thought into ceremonial sections, skip heading
  levels, or hold only child headings with no text;
- bullets or inline-header vertical lists (`**Label:** description`) used for
  connected reasoning, small minimally formatted tables used where prose reads
  better, or paragraphs used for genuinely parallel choices or facts (follow
  [`MESSAGE-LAYOUT.md`](MESSAGE-LAYOUT.md) when chat or email calls for
  bold-labeled parallel facts);
- a chat message or email packed into dense paragraphs, with the ask or
  several separate facts buried inside one block;
- blocks with no blank line between them, or the opposite: one thought
  chopped into a run of one-line paragraphs;
- a signature or sign-off on a chat message, where the client already names
  the sender;
- rigid symmetry that gives minor points the same weight as the central one;
- a conclusion that merely repeats the introduction, or a formulaic "Challenges
  and future prospects" ending ("Despite its [praise], X faces several
  challenges..." closing with vague optimism);
- transitions that announce movement instead of establishing a logical link;
- every section ending with a takeaway, recap, or motivational flourish.

Choose structure from the reader's job. Lead with the decision in operational
writing, the claim in argumentative writing, the event in narrative writing,
and the governing definition in reference material. Use headings and bullets
when they make relationships easier to see. Lay out chat messages and emails
with the message layout in `SKILL.md`, and apply its spacing and genre shapes.

## 3. Paragraphs and sentences

Good rhythm follows thought. Mechanical variation is another detectable house
style.

Look for clusters of:

- repeated sentence openings or subject-verb frames;
- copula avoidance and stiff or promotional verb substitutes: replacing plain
  *is*, *are*, *has*, *used*, *wrote*, or *moved* with *serves as*, *stands as*,
  *functions as*, *marks*, *represents*, *boasts*, *features*, *offers*,
  *utilized*, or *authored*;
- sentences with several abstract nouns but no visible actor;
- nominalizations where a direct verb would reveal responsibility;
- throat-clearing clauses such as "it is worth noting that";
- negative pivots that manufacture drama instead of making a distinction,
  including "not just X, but also Y", "not X, but Y", and reversed "Y rather
  than X" frames;
- sets of three created for cadence rather than meaning;
- synonym cycling ("elegant variation") that rotates forced labels for the same
  referent across consecutive sentences instead of repeating the plain term or
  using a clear pronoun;
- dense clusters of stock abstract or editorializing vocabulary (such as
  figurative *delve*, *tapestry*, *landscape*, *underscore*, *highlight*,
  *showcase*, *foster*, *pivotal*, *crucial*, *enduring*, *intricate*,
  *interplay*, *testament*, *align with*, *vibrant*); favorite words shift
  across models, so judge co-occurrence and replace abstraction with concrete
  meaning rather than swapping synonyms;
- a clause followed by a colon and a restatement of the same clause;
- uniformly short punchy sentences or uniformly balanced long sentences;
- intensifiers that substitute for evidence.

Edit the cluster, not every instance. Keep repetition when it provides rhythm,
emphasis, parallelism, or terminological consistency. Keep technical nouns and
literal domain uses when they are the field's precise language. Do not replace
plain *is*/*has* phrasing, ordinary qualifiers (*very*, *perhaps*, *tends to*),
or idiomatic variation merely to make prose sound more formal.

## 4. Conversational and production residue

Remove traces of the writing process that do not belong in the artifact:

- greetings, acknowledgements, offers to help, or clerk-like deference ("I
  apologize for any inconvenience this may have caused", "please point out
  specific issues and I will resolve them") that the genre did not ask for;
- references to prompts, instructions, token limits, knowledge cutoffs, or the
  assistant's process;
- hidden drafting annotations and self-justifying meta-notes: HTML comments
  (`<!-- ... -->`) with editor checklists ("verify before publishing"),
  submission notes, or overly procedural summaries announcing adherence to style
  rules and listing what was *not* changed;
- canned openings such as announcing that the topic is important before saying
  why;
- canned closings that summarize, congratulate, or invite more questions when
  the document should simply end;
- unfilled placeholders (`[Year]`, `YYYY-XX-XX`, `INSERT_URL_HERE`,
  `example.com/source1`), invented quotations, citation markers without sources,
  and unfinished notes to self;
- leaked chatbot markup and tracking residue: raw Markdown pasted into
  non-Markdown targets, exposed citation tokens (`contentReference[oaicite:...]`,
  stray `↩` arrows), and AI referral parameters left on URLs
  (`utm_source=chatgpt.com`, `utm_source=openai`, `utm_source=copilot.com`,
  `referrer=grok.com`).

Some of these forms are correct in chat, support email, or facilitation. Judge
them against the intended artifact rather than removing them universally.

## 5. Voice and genre

Voice is an authored pattern of choices, not a handful of quirks.

When samples are available, infer only traits that recur across representative
passages:

- level of formality and directness;
- typical sentence and paragraph movement;
- preference for examples, analogy, evidence, or narrative;
- characteristic vocabulary and terminology;
- stance toward the reader;
- restrained uses of humor, emphasis, fragments, or asides.

Separate stable voice from topic and genre. A casual personal post does not
license jokes in a legal notice. A technical sample does not prove the author
never uses first person elsewhere. When the evidence is thin or mixed, imitate
less and disclose the uncertainty. When representative samples exist, an abrupt
shift to uniform polish or customer-service formality is a stronger signal than
any single surface feature.

Without samples, follow genre conventions and use a restrained voice. Do not
add opinions, biography, anecdotes, first person, messiness, or fake quotations
to simulate a human author. Do not treat mixed casual and formal register,
isolated transition words, ordinary qualifiers, or plain *is*/*has* syntax as
flaws; they are normal in human writing and easily damaged by over-polishing.

## 6. Typography and local style

Typography is the lowest-priority lens because it is easy to count and easy to
overfit.

Review density and function rather than banning marks:

- dashes can mark interruption or emphasis, but both extremes feel mechanical:
  heavy use of spaced em dashes (` — `) against house style, and overcorrected
  prose restricted to commas and periods alone with no parentheses, semicolons,
  or dashes;
- colons can introduce a real elaboration but feel mechanical when they merely
  restate the preceding clause;
- parentheses can hold genuinely secondary information but should not carry the
  argument's main line;
- bold can support scanning but loses meaning when every paragraph contains a
  label;
- headings and bullets are useful when the content has real hierarchy or
  parallelism; avoid decorative emoji prefixes on headings or bullets, and match
  the publication's heading case rather than defaulting to Title Case;
- keep quotation marks and apostrophes consistent within the document (curly
  quotes alone are standard in word processors and publishing, whereas mixing
  curly and straight quotes in the same piece is sloppy);
- contractions, fragments, and sentence-final prepositions depend on voice and
  genre, not a universal standard.

Apply the user's house style when supplied. Otherwise preserve typography that
is grammatically sound and useful.

## False-positive test

Before changing a suspected pattern, ask:

1. Does it make meaning, trust, rhythm, or reader effort worse here?
2. Is the problem the single instance, or only its repetition and density?
3. Does the genre or author's sample support it?
4. Would the proposed change preserve terminology and truth conditions?
5. Would a careful editor make this change without knowing the draft came from
   an AI system?

If the answer to the last question is no, leave it alone.
