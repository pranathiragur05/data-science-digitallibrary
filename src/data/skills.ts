export type Track = {
  id: string
  name: string
  blurb: string
  level: 'Foundation' | 'Intermediate' | 'Advanced'
  items: { id: string; label: string }[]
}

export type Challenge = {
  id: string
  title: string
  track: string
  level: 'Easy' | 'Medium' | 'Hard'
  points: number
  prompt: string
}

export type Upcoming = { id: string; name: string; blurb: string }

export const tracks: Track[] = [
  {
    id: 'python',
    name: 'Python',
    blurb: 'The working language of this library — data handling, plotting and models.',
    level: 'Foundation',
    items: [
      { id: 'py-1', label: 'Data types, lists, dicts and comprehensions' },
      { id: 'py-2', label: 'Functions, unpacking and keyword arguments' },
      { id: 'py-3', label: 'Files, exceptions and context managers' },
      { id: 'py-4', label: 'NumPy arrays and vectorised thinking' },
      { id: 'py-5', label: 'Pandas indexing, grouping and joins' },
      { id: 'py-6', label: 'Classes, dataclasses and small modules' },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    blurb: 'Pull the data before you model it. Query plans are part of analysis.',
    level: 'Intermediate',
    items: [
      { id: 'sql-1', label: 'SELECT, WHERE, ORDER BY, LIMIT' },
      { id: 'sql-2', label: 'GROUP BY with aggregates and HAVING' },
      { id: 'sql-3', label: 'INNER / LEFT joins and join order' },
      { id: 'sql-4', label: 'Subqueries and window functions' },
      { id: 'sql-5', label: 'Indexes, EXPLAIN and query cost' },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    blurb: 'Types, collections and the JVM — still the backbone of campus placement tests.',
    level: 'Foundation',
    items: [
      { id: 'java-1', label: 'Primitives, strings and control flow' },
      { id: 'java-2', label: 'Classes, interfaces and inheritance' },
      { id: 'java-3', label: 'Collections: List, Map, Set' },
      { id: 'java-4', label: 'Streams, lambdas and exceptions' },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    blurb: 'Small language, big cloud footprint — the language of most cloud tooling.',
    level: 'Advanced',
    items: [
      { id: 'go-1', label: 'Packages, structs and methods' },
      { id: 'go-2', label: 'Goroutines and channels' },
      { id: 'go-3', label: 'HTTP servers with net/http' },
      { id: 'go-4', label: 'Modules, builds and container images' },
    ],
  },
]

export const challenges: Challenge[] = [
  {
    id: 'ch-01',
    track: 'python',
    title: 'Second largest without sorting',
    level: 'Easy',
    points: 10,
    prompt: 'Return the second largest distinct value in a list in one pass. No sorted().',
  },
  {
    id: 'ch-02',
    track: 'python',
    title: 'Group words by length',
    level: 'Easy',
    points: 10,
    prompt: 'Build a dict of length → list of words using a single comprehension.',
  },
  {
    id: 'ch-03',
    track: 'python',
    title: 'Missing-value report',
    level: 'Medium',
    points: 20,
    prompt: 'Given a DataFrame, print the count and percentage of nulls per column, descending.',
  },
  {
    id: 'ch-04',
    track: 'python',
    title: 'Rolling three-day mean',
    level: 'Medium',
    points: 20,
    prompt: 'Compute a rolling 3-day mean of daily readings and drop incomplete windows.',
  },
  {
    id: 'ch-05',
    track: 'sql',
    title: 'Top customer per month',
    level: 'Medium',
    points: 20,
    prompt: 'Use a window function to return the highest-spending customer for each month.',
  },
  {
    id: 'ch-06',
    track: 'sql',
    title: 'Find the missing invoice',
    level: 'Medium',
    points: 20,
    prompt: 'Return order ids with no matching row in invoices using a LEFT JOIN and NULL check.',
  },
  {
    id: 'ch-07',
    track: 'sql',
    title: 'Running total and rank',
    level: 'Hard',
    points: 30,
    prompt: 'Produce a running revenue total per region, ordered by date, with a dense rank.',
  },
  {
    id: 'ch-08',
    track: 'java',
    title: 'Frequency map in one pass',
    level: 'Easy',
    points: 10,
    prompt: 'Count word frequencies with a HashMap and print the top three entries.',
  },
  {
    id: 'ch-09',
    track: 'java',
    title: 'Immutable value class',
    level: 'Medium',
    points: 20,
    prompt: 'Write a final class with private fields, a validating constructor and equals/hashCode.',
  },
  {
    id: 'ch-10',
    track: 'go',
    title: 'Concurrent word counter',
    level: 'Medium',
    points: 20,
    prompt: 'Split text across N goroutines and merge counts through a single channel.',
  },
  {
    id: 'ch-11',
    track: 'go',
    title: 'Graceful HTTP shutdown',
    level: 'Hard',
    points: 30,
    prompt: 'Serve on :8080 and shut down within 5 seconds of SIGTERM.',
  },
  {
    id: 'ch-12',
    track: 'python',
    title: 'PCA from scratch',
    level: 'Hard',
    points: 30,
    prompt: 'Centre the matrix, take the top two components with SVD and report explained variance.',
  },
]

export const upcoming: Upcoming[] = [
  { id: 'up-1', name: 'Generative AI', blurb: 'Embeddings, retrieval and evaluation for course projects.' },
  { id: 'up-2', name: 'MLOps', blurb: 'Serving, versioning and monitoring a model end to end.' },
  { id: 'up-3', name: 'Cloud Security', blurb: 'Identity-first design, secrets, and least-privilege access.' },
]
