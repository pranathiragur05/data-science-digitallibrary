export type Role = {
  id: string
  name: string
  blurb: string
  focus: string[]
  stack: string[]
}

export type Hackathon = {
  id: string
  name: string
  host: string
  mode: 'Online' | 'On-campus' | 'Hybrid'
  prize: string
  window: string
  roles: string[]
  tags: string[]
}

export const roles: Role[] = [
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    blurb: 'Ask the question, clean the data, find the signal, defend the answer.',
    focus: ['Statistics', 'EDA', 'Experiment design', 'Storytelling'],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'SQL', 'Matplotlib'],
  },
  {
    id: 'ml-engineer',
    name: 'ML Engineer',
    blurb: 'Take a model from notebook to a service that stays correct under load.',
    focus: ['Feature pipelines', 'Model serving', 'Monitoring', 'Testing'],
    stack: ['Python', 'PyTorch', 'FastAPI', 'Docker', 'MLflow'],
  },
  {
    id: 'cloud-architect',
    name: 'Cloud Solutions Architect',
    blurb: 'Design systems that are cheap, observable and boring in the best way.',
    focus: ['Networking', 'IAM', 'Cost design', 'Reliability'],
    stack: ['AWS / GCP', 'Terraform', 'Kubernetes', 'Linux', 'CI/CD'],
  },
  {
    id: 'ai-developer',
    name: 'Full-Stack AI Developer',
    blurb: 'Ship the product around the model — UI, API, retrieval and guardrails.',
    focus: ['APIs', 'Retrieval', 'Evaluation', 'Product sense'],
    stack: ['TypeScript', 'React', 'Python', 'Vector DBs', 'Postgres'],
  },
]

export const hackathons: Hackathon[] = [
  {
    id: 'h-1',
    name: 'Smart India Hackathon',
    host: 'Ministry of Education, Govt. of India',
    mode: 'Hybrid',
    prize: '₹1,00,000 per problem statement',
    window: 'Registration opens Aug · Grand finale Dec',
    roles: ['data-scientist', 'ml-engineer', 'ai-developer', 'cloud-architect'],
    tags: ['National', 'Problem statements', 'Team of 6'],
  },
  {
    id: 'h-2',
    name: 'Kaggle Playground Series',
    host: 'Kaggle',
    mode: 'Online',
    prize: 'Swag + leaderboard rank',
    window: 'New competition every month',
    roles: ['data-scientist', 'ml-engineer'],
    tags: ['Tabular', 'Leaderboard', 'Solo friendly'],
  },
  {
    id: 'h-3',
    name: 'Cloud Sprint — Build on Serverless',
    host: 'Google Cloud Community',
    mode: 'Online',
    prize: 'Credits + mentorship',
    window: 'Quarterly, 48 hours',
    roles: ['cloud-architect', 'ai-developer'],
    tags: ['Serverless', 'GCP', 'Beginner friendly'],
  },
  {
    id: 'h-4',
    name: 'Hack the Campus',
    host: 'Mohan Babu University — CSE',
    mode: 'On-campus',
    prize: '₹25,000 pool + incubation slot',
    window: 'February, 24 hours',
    roles: ['data-scientist', 'ai-developer'],
    tags: ['Intra-college', 'Mentors', 'Prototype'],
  },
  {
    id: 'h-5',
    name: 'MLOps World Challenge',
    host: 'MLOps Community',
    mode: 'Online',
    prize: '$2,000 pool',
    window: 'March · 3 weeks',
    roles: ['ml-engineer', 'cloud-architect'],
    tags: ['Deployment', 'Monitoring', 'Advanced'],
  },
  {
    id: 'h-6',
    name: 'GenAI Build Weekend',
    host: 'AI Collective',
    mode: 'Online',
    prize: 'API credits + demo day',
    window: 'Monthly, 36 hours',
    roles: ['ai-developer', 'data-scientist'],
    tags: ['LLM', 'RAG', 'Product demo'],
  },
]
