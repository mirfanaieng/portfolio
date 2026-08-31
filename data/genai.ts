/**
 * Generative AI work — two retrieval-augmented generation systems.
 *
 * As with the rest of `data/`, every claim here was verified by reading the
 * repository source (config, engine, ingestion, UI) and loading the live
 * deployment. Model names are the configured defaults in each repo. No
 * accuracy, latency or usage figures are quoted, because none were measured.
 */

export interface GenAIProject {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  /** One line under the title. */
  tagline: string;
  /** Card-length description. */
  summary: string;
  /** The pipeline, stage by stage — rendered as a connected strip. */
  pipeline: string[];
  /** The engineering choices worth defending in an interview. */
  decisions: { label: string; body: string }[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  shot: string;
  accent: "blue" | "violet";
}

export const genAIProjects: GenAIProject[] = [
  {
    id: "rag-scratch",
    index: "01",
    title: "RAG from scratch",
    category: "Retrieval-Augmented Generation",
    status: "Live demo",
    tagline: "No framework — every stage written out by hand",
    summary:
      "Point it at a URL or drop in a PDF and it builds a searchable index in the browser session, then answers strictly from what it retrieved. Written without a RAG framework so each stage — cleaning, chunking, embedding, ranking, grounding — is visible code rather than a default.",
    pipeline: ["Scrape / PDF", "Chunk", "Embed", "Cosine top-k", "Ground", "Answer"],
    decisions: [
      {
        label: "Two retrievers, not one",
        body: "TF-IDF over scikit-learn and dense embeddings via sentence-transformers (all-MiniLM-L6-v2), both scored by cosine similarity. Having the sparse baseline next to the dense one is what makes the difference between them measurable rather than assumed.",
      },
      {
        label: "Chunks that skip the bibliography",
        body: "800 characters with 150 of overlap, and a filter that drops any chunk carrying three or more reference markers — ↑, ISBN, doi:, “Retrieved”. On encyclopedia pages the citation block is dense, retrievable and completely useless as an answer.",
      },
      {
        label: "Grounding as a hard contract",
        body: "The prompt permits only the retrieved context and requires “I don't know based on the provided context” otherwise. The UI prints the cosine score and the opening of every chunk that was used, so a wrong answer can be traced to the retrieval that caused it.",
      },
      {
        label: "Index scoped to the session",
        body: "Chunks and embeddings live in Streamlit session state, so one visitor's uploaded document never becomes another visitor's search result.",
      },
    ],
    tech: ["Python", "Streamlit", "scikit-learn", "sentence-transformers", "Gemini", "BeautifulSoup", "pypdf"],
    liveUrl: "https://irfan-rag-chatbot-demo.streamlit.app",
    githubUrl: "https://github.com/mirfanaieng/rag-chatbot",
    shot: "/images/genai/rag-simple.jpg",
    accent: "blue",
  },
  {
    id: "rag-langchain",
    index: "02",
    title: "RAG on LangChain",
    category: "LCEL · Vector Store · Citations",
    status: "Live demo",
    tagline: "The same problem, engineered for production",
    summary:
      "A conversational chatbot that answers only from an indexed corpus and cites the passage behind every claim, down to the page. Built as an LCEL chain on LangChain 1.x with Gemini and a persisted Chroma store, split into an offline ingestion pipeline and an online query pipeline.",
    pipeline: ["Condense", "Embed query", "MMR retrieve", "Number context", "Ground", "Cite [n]"],
    decisions: [
      {
        label: "Follow-ups rewritten before retrieval",
        body: "“What about the second one?” carries no signal for a vector search. A cheap model condenses the turn against the history into a standalone query first — and a RunnableBranch skips that round trip entirely on the first turn, where there is no history to resolve.",
      },
      {
        label: "Two models, chosen by task",
        body: "Query rewriting is mechanical, so it runs on the lite model; the answer runs on the larger one. The expensive model is spent only where judgement is needed, and the load spreads across two quota buckets instead of draining one.",
      },
      {
        label: "Asymmetric embeddings",
        body: "A question and a passage are different kinds of text. Documents are indexed with the RETRIEVAL_DOCUMENT task type and queries embedded as RETRIEVAL_QUERY, so the vectors are placed for finding rather than for similarity in the abstract.",
      },
      {
        label: "MMR instead of plain top-k",
        body: "Twenty candidates are fetched and narrowed to four that are relevant and different from each other, so the context window is not spent on four paraphrases of the same paragraph.",
      },
      {
        label: "Retry policy split by fault type",
        body: "A transient 5xx is worth riding out with exponential backoff and jitter up to about thirty seconds. An exhausted daily quota is not — that surfaces immediately instead of stalling behind retries that cannot succeed.",
      },
      {
        label: "Writes disabled on the public deploy",
        body: "Ingestion is off by default because the index is shared by every visitor: one person's upload becomes another's search result, and a page indexed from a URL can carry instructions that steer everyone's answers. It is a flag you turn on locally, where you are the only user.",
      },
    ],
    tech: ["LangChain 1.x", "LCEL", "Chroma", "Gemini", "Streamlit", "Python"],
    liveUrl: "https://irfan-rag-chatbot-langchain.streamlit.app",
    githubUrl: "https://github.com/mirfanaieng/rag-chatbot-langchain",
    shot: "/images/genai/rag-langchain.jpg",
    accent: "violet",
  },
];
