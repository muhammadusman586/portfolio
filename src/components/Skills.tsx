import { useState } from 'react';

const areas = [
  {
    label: 'AI & Agents',
    title: 'AI & Agentic Engineering',
    work: [
      'I build AI products and agent workflows with Anthropic’s Claude, OpenAI and other language models.',
      'I use the Model Context Protocol (MCP) to give coding agents and AI clients access to tools and data.',
      'I connect models to documents, websites and databases, with human review and guardrails for their output.',
      'I automate content and page generation through build and deployment, and keep agent tools, skills and prompts in version control so runs are reproducible.',
    ],
    tools: [
      ['Anthropic','anthropic-icon'], ['Claude','claude-icon'], ['OpenAI','openai-icon'], ['MCP','modelcontextprotocol'],
      ['Retrieval','retrieval'], ['Guardrails','guardrails'], ['Automation','automation'], ['Git','git-icon'],
    ],
  },
  {
    label:'Frontend',
    title:'Frontend Engineering',
    work:[
      'I build responsive single-page and server-rendered apps with React, Next.js, Vue 3 and Astro.',
      'I manage state with Zustand, Pinia and React Context, and turn Figma designs into reusable component libraries.',
      'I write type-safe TypeScript with a focus on accessibility and performance across devices.',
      'I also handle internationalisation (i18n), embeddable widgets and third-party integrations.',
    ],
    tools:[
      ['React.js','react'], ['Next.js','nextjs-icon'], ['Vue 3','vue'], ['Astro','astro-icon'], ['TypeScript','typescript-icon'],
      ['Zustand','zustand'], ['Pinia','pinia'], ['React Context','react'], ['Tailwind CSS','tailwindcss-icon'], ['shadcn/ui','shadcnui'],
      ['Material UI','material-ui'], ['Bootstrap','bootstrap'], ['Figma','figma'], ['i18n','languages'],
    ],
  },
  {
    label:'Backend',
    title:'Backend Engineering & APIs',
    work:[
      'I design REST APIs and microservices with Node.js, Express, NestJS and Fastify.',
      'I design relational and document schemas and manage migrations with ORMs and ODMs.',
      'I use JWT, OAuth, OTP verification and role-based access control, with Redis for caching and sessions.',
      'I integrate third-party APIs and webhooks and build email and SMS notification pipelines.',
    ],
    tools:[
      ['Node.js','nodejs-icon'], ['Express.js','express'], ['NestJS','nestjs'], ['Fastify','fastify-icon'], ['PostgreSQL','postgresql'],
      ['MySQL','mysql-icon'], ['MongoDB','mongodb-icon'], ['DynamoDB','aws-dynamodb'], ['Prisma','prisma'], ['Sequelize','sequelize'],
      ['Mongoose','mongoose'], ['Redis','redis'], ['JWT','jwt-icon'], ['OAuth','oauth'], ['Webhooks','webhooks'],
    ],
  },
  {
    label:'Cloud',
    title:'Cloud, DevOps & Infrastructure',
    work:[
      'I define AWS infrastructure in code with AWS CDK and run ECS services on Fargate.',
      'I use Docker containers behind Nginx or Caddy reverse proxies.',
      'My CI/CD pipelines run Jest unit tests and Playwright end-to-end tests, build apps and deploy them.',
      'I also work across Google Cloud, Azure and Firebase and collaborate in Git and Jira.',
    ],
    tools:[
      ['AWS','aws'], ['Lambda','aws-lambda'], ['DynamoDB','aws-dynamodb'], ['S3','aws-s3'], ['CloudFront','aws-cloudfront'],
      ['ECS','aws-ecs'], ['Fargate','aws-fargate'], ['EC2','aws-ec2'], ['AWS CDK','cdk'], ['Docker','docker-icon'],
      ['Nginx','nginx'], ['Caddy','caddy'], ['GitHub Actions','github-actions'], ['GitLab CI/CD','gitlab-icon'], ['Jenkins','jenkins'],
      ['Jest','jest'], ['Playwright','playwright'], ['GCP','google-cloud'], ['Azure','azure-icon'], ['Firebase','firebase-icon'],
      ['Git','git-icon'], ['Jira','jira'],
    ],
  },
];

export function Skills() {
  const [area,setArea] = useState(areas[0]);
  return (
    <section className="scene skills" id="skills" aria-label="Engineering skills">
      <div className="skills-inner">
        <div className="areas" role="group" aria-label="Engineering areas">
          {areas.map(item => <button key={item.label} aria-pressed={item===area} onClick={()=>setArea(item)}>
            {item.label}
          </button>)}
        </div>
        <div className="skill-detail" key={area.label}>
          <div>
            <h2 aria-live="polite">{area.title}</h2>
            {area.work.map(line=><p key={line}>{line}</p>)}
          </div>
          <ul className="tools" aria-label={area.label+' technologies'}>
            {area.tools.map(([name,icon])=><li key={name}>
              <img src={`/technologies/${icon}.svg`} width="38" height="38" alt="" />
              {name}
            </li>)}
          </ul>
        </div>
      </div>
      <a className="pager meta" href="#experience">Experience ↓</a>
    </section>
  );
}
