import { useState } from 'react';

const areas = [
  {
    label: 'AI & Agents',
    title: 'AI & Agentic Engineering',
    path: 'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z M20 2V6M18 4H22',
    groups: [
      {
        text: 'I build AI products and agent workflows with large language models.',
        tools: [
          ['Anthropic', 'anthropic-icon'],
          ['Claude', 'claude-icon'],
          ['OpenAI', 'openai-icon'],
        ],
      },
      {
        text: 'I use MCP to connect agents to tools, documents, sites and databases, with human review and output checks.',
        tools: [
          ['MCP', 'modelcontextprotocol'],
          ['Retrieval', 'retrieval'],
          ['Guardrails', 'guardrails'],
        ],
      },
      {
        text: 'I version skills, prompts and tools in Git and automate page generation from model output to deployment.',
        tools: [
          ['Git', 'git-icon'],
          ['Automation', 'automation'],
        ],
      },
    ],
  },
  {
    label: 'Frontend',
    title: 'Frontend Engineering',
    path: 'M3 4H21V20H3ZM3 9H21M9 9V20',
    groups: [
      {
        text: 'I build accessible, responsive single-page and server-rendered apps with TypeScript.',
        tools: [
          ['React.js', 'react'],
          ['Next.js', 'nextjs-icon'],
          ['Vue 3', 'vue'],
          ['Astro', 'astro-icon'],
          ['TypeScript', 'typescript-icon'],
        ],
      },
      {
        text: 'I manage state, localise interfaces and integrate embeddable widgets and third-party services.',
        tools: [
          ['Zustand', 'zustand'],
          ['Pinia', 'pinia'],
          ['React Context', 'react'],
          ['i18n', 'languages'],
        ],
      },
      {
        text: 'I turn Figma designs into reusable components and optimise performance across devices.',
        tools: [
          ['Figma', 'figma'],
          ['Tailwind CSS', 'tailwindcss-icon'],
          ['shadcn/ui', 'shadcnui'],
          ['Material UI', 'material-ui'],
          ['Bootstrap', 'bootstrap'],
        ],
      },
    ],
  },
  {
    label: 'Backend',
    title: 'Backend Engineering & APIs',
    path: 'M3 3H21V10H3ZM3 14H21V21H3ZM7 6V7M7 17V18',
    groups: [
      {
        text: 'I build REST APIs and microservices, connect third-party APIs and send email and SMS notifications.',
        tools: [
          ['Node.js', 'nodejs-icon'],
          ['Express.js', 'express'],
          ['NestJS', 'nestjs'],
          ['Fastify', 'fastify-icon'],
          ['Webhooks', 'webhooks'],
        ],
      },
      {
        text: 'I design relational and document schemas and manage migrations with ORMs and ODMs.',
        tools: [
          ['PostgreSQL', 'postgresql'],
          ['MySQL', 'mysql-icon'],
          ['MongoDB', 'mongodb-icon'],
          ['DynamoDB', 'aws-dynamodb'],
          ['Prisma', 'prisma'],
          ['Sequelize', 'sequelize'],
          ['Mongoose', 'mongoose'],
        ],
      },
      {
        text: 'I implement authentication, OTP verification and role-based access, with Redis for caching and sessions.',
        tools: [
          ['JWT', 'jwt-icon'],
          ['OAuth', 'oauth'],
          ['Redis', 'redis'],
        ],
      },
    ],
  },
  {
    label: 'Cloud',
    title: 'Cloud, DevOps & Infrastructure',
    path: 'M6 18A5 5 0 0 1 6 8A7 7 0 0 1 19 10A4 4 0 0 1 19 18ZM12 21V12M9 15L12 12L15 15',
    groups: [
      {
        text: 'I define AWS infrastructure in code and run ECS services on Fargate.',
        tools: [
          ['AWS', 'aws'],
          ['AWS CDK', 'cdk'],
          ['Lambda', 'aws-lambda'],
          ['DynamoDB', 'aws-dynamodb'],
          ['S3', 'aws-s3'],
          ['CloudFront', 'aws-cloudfront'],
          ['ECS', 'aws-ecs'],
          ['Fargate', 'aws-fargate'],
          ['EC2', 'aws-ec2'],
        ],
      },
      {
        text: 'I deploy containers behind reverse proxies and work across cloud platforms.',
        tools: [
          ['Docker', 'docker-icon'],
          ['Nginx', 'nginx'],
          ['Caddy', 'caddy'],
          ['GCP', 'google-cloud'],
          ['Azure', 'azure-icon'],
          ['Firebase', 'firebase-icon'],
        ],
      },
      {
        text: 'I collaborate in Git and Jira and automate unit tests, end-to-end tests, builds and deployments.',
        tools: [
          ['Git', 'git-icon'],
          ['Jira', 'jira'],
          ['Jest', 'jest'],
          ['Playwright', 'playwright'],
          ['GitHub Actions', 'github-actions'],
          ['GitLab CI/CD', 'gitlab-icon'],
          ['Jenkins', 'jenkins'],
        ],
      },
    ],
  },
];

export function Skills() {
  const [area, setArea] = useState(areas[0]);
  return (
    <section className="scene skills" id="skills" aria-labelledby="skills-title">
      <div className="skills-inner">
        <div>
          <h2 id="skills-title">Skills<span>.</span></h2>
          <div className="areas" role="group" aria-label="Engineering areas">
            {areas.map(item => (
              <button key={item.label} aria-label={item.label} aria-pressed={item === area} onClick={() => setArea(item)}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                  <path d={item.path} />
                </svg>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="skill-detail">
          <h3 aria-live="polite">{area.title}</h3>
          <div key={area.label} className="skill-groups">
            {area.groups.map(group => (
              <div key={group.text}>
                <p>{group.text}</p>
                <ul className="tools">
                  {group.tools.map(([name, icon]) => (
                    <li key={name}>
                      <img src={`/technologies/${icon}.svg`} width="24" height="24" alt="" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <a className="pager meta" href="#projects">Projects ↓</a>
    </section>
  );
}
