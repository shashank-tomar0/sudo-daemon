import { profile } from "./profile"

export type Note = {
  slug: string
  project: string
  title: string
  summary: string
  topics: string[]
  source: string
  sections: { title: string; paragraphs: string[] }[]
}

export const notes: Note[] = [
  {
    slug: "pry-browser-redaction",
    project: "PRY",
    title: "Can you still read the redacted screenshot?",
    summary: "A browser agent can see the same email address twice. Once in the page text, and again in the pixels.",
    topics: ["Chrome", "Privacy", "OCR"],
    source: `${profile.github}/pry`,
    sections: [
      {
        title: "Two copies of the same page",
        paragraphs: [
          "Imagine a checkout form with your email in a text field and a profile photo in the corner. A browser agent might read the field through the DOM and use a screenshot to decide where to click. Replacing the email in the text leaves it perfectly legible in the screenshot.",
          "That’s why I put both checks inside PRY, the Chrome extension. It can replace a detected value with a stand-in that fits the field’s format. For faces, it paints over the detected area with an opaque mask.",
        ],
      },
      {
        title: "Read the output back",
        paragraphs: [
          "The interesting test comes after the edit. PRY runs local optical character recognition on the redacted regions of the image it’s about to send. If text is still readable, it can rebuild the frame with opaque masks.",
          "There’s an important limit here. Checking a rectangle tells me whether the mask worked there. It says nothing about an email address the detector missed elsewhere on the page. I’d test those failures separately, with one example for a missed detection and another for an incomplete mask.",
        ],
      },
    ],
  },
  {
    slug: "phonelm-offline-inference",
    project: "PhoneLM",
    title: "A model can fit on disk and still run out of RAM",
    summary: "What happens between downloading a GGUF file and getting the first token back on Android.",
    topics: ["Android", "llama.cpp", "Vulkan"],
    source: `${profile.github}/phone-llm`,
    sections: [
      {
        title: "Downloading is the easy test",
        paragraphs: [
          "Say a phone has enough storage for a model and a few gigabytes left over. It’s tempting to mark that model as ready. Now open a long conversation. The model needs room to work, including memory for the context it keeps while it generates a reply.",
          "PhoneLM separates those checks. The Android downloader can resume an interrupted transfer. When importing the GGUF file, the app checks its size and metadata. When loading it, PhoneLM checks available RAM and sizes the context.",
        ],
      },
      {
        title: "Try the second message offline",
        paragraphs: [
          "The local path sends the prompt to llama.cpp, which can use Vulkan for GPU acceleration. Tokens stream back into the Flutter chat view. PhoneLM stores the conversation on the device, so the next turn can use the same history.",
          "A useful test is to download the model, turn on airplane mode, ask a question and reopen the chat. A follow-up that refers to the first answer exercises more than a single successful generation. It also checks that the conversation survived the trip through storage.",
        ],
      },
    ],
  },
  {
    slug: "onemem-local-memory",
    project: "oneMEM",
    title: "How two coding agents share one memory",
    summary: "Keep the decision, its reason and the original conversation in a single SQLite file.",
    topics: ["SQLite", "MCP", "Embeddings"],
    source: `${profile.github}/onemem`,
    sections: [
      {
        title: "What should survive a change of editor?",
        paragraphs: [
          "Suppose I tell one agent to use SQLite because the app needs to work offline. Tomorrow, in a different editor, I ask why the app has no database server. The important part of the first conversation is a small decision and its reason.",
          "In oneMEM, agents can log an event and recall context through the Model Context Protocol. They share a local SQLite database. The write path keeps the original event, extracts individual facts, links them to named entities and computes embeddings locally.",
        ],
      },
      {
        title: "Give the question several ways in",
        paragraphs: [
          "A search for “SQLite” gives the keyword index a useful clue. “Why does this work without a connection?” has almost no words in common with the original decision. Vector similarity gives that question another way to find the fact.",
          "oneMEM combines those matches with entity links and trims the ranked results. Keeping the source event means I can still inspect the original wording when a compact fact leaves out a qualification.",
        ],
      },
    ],
  },
  {
    slug: "talentscout-forensics",
    project: "TalentScout AI",
    title: "What a résumé parser sees in a PDF",
    summary: "Why TalentScout checks what’s visible on the page before it scores a résumé.",
    topics: ["PDF", "OCR", "Prompt injection"],
    source: `${profile.github}/TalentScout-AI`,
    sections: [
      {
        title: "Read the page two ways",
        paragraphs: [
          "A PDF can contain text that a recruiter would struggle to see. The opposite happens with a scanned résumé. A person can read the entire page, while a text extractor returns almost nothing.",
          "TalentScout starts with two PDF extraction engines and uses optical character recognition as a fallback. It also checks for hidden text before passing the document to the language model. That order matters because a long list of invisible keywords can look convincing once the layout is gone.",
        ],
      },
      {
        title: "Keep the rubric separate",
        paragraphs: [
          "The document supplies evidence about a candidate. The application supplies the instructions for evaluating it. TalentScout screens the text for attempts to change those instructions, then extracts information for a twelve-factor rubric and calculates the score separately.",
          "I’d put any mismatch between visible and extracted text in front of a reviewer. A formatting glitch and a deliberate attempt to influence a score can produce the same warning.",
        ],
      },
    ],
  },
  {
    slug: "veridian-autonomous-factchecking",
    project: "Veridian",
    title: "Following a forwarded video through Veridian",
    summary: "How a Telegram message becomes a transcript, a set of sources and a shareable report.",
    topics: ["Python", "Celery", "Telegram"],
    source: `${profile.github}/veridian`,
    sections: [
      {
        title: "The caption can change the claim",
        paragraphs: [
          "Imagine an old video of a flooded street forwarded with the caption “this morning.” The footage might be genuine. The claim that needs checking is when and where it was recorded.",
          "I built Veridian around a Telegram bot and a Celery worker. The bot hands off the slow work. Whisper transcribes speech, a vision model extracts details from the image, and a search step gathers outside sources. Each can contribute a different clue, like a spoken place name or a date on a sign.",
        ],
      },
      {
        title: "Send back something people can inspect",
        paragraphs: [
          "Veridian stores the result in PostgreSQL and exposes the report through FastAPI. Telegram gets a link to a compact HTML receipt, so the person who received the clip can share the evidence along with the verdict.",
          "For the flood example, I’d look for a source that places the same footage at an earlier date. A transcript can tell me what someone said. Dating the footage takes independent evidence.",
        ],
      },
    ],
  },
]
