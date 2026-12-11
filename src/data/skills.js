export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    wide: true,
    items: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'SASS', 'Bootstrap', 'Tailwind', 'JavaScript (ES6)', 'Vue', 'React', 'TypeScript', 'Angular', 'Responsive'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Java', 'Spring Boot', 'Python', 'Django', 'APIs REST'],
  },
  {
    category: 'Bases de datos',
    items: ['SQL', 'MySQL'],
  },
  {
    category: 'Salesforce',
    items: ['Apex', 'LWC'],
  },
  {
    category: 'Herramientas',
    items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman', 'Agile', 'Scrum', 'Jira', 'Suite Adobe'],
  },
]

// AI experience, shown as a terminal session
export const AI_TERMINAL = {
  title: 'IA aplicada al desarrollo',
  windowTitle: 'alejandro@portfolio: ~/ia',
  tools: ['Claude Code', 'Codex', 'Cursor (modo agente)', 'GPT', 'APIs de LLM', 'Prompt engineering', 'JSON estructurado', 'Revisión de código generado', 'MCP', 'Zapier', 'GitHub Actions', 'RAG (nociones)'],
  areas: [
    {
      file: 'modelos-de-lenguaje.md',
      highlights: ['APIs de LLM con prompt engineering', 'Respuestas en JSON estructurado', 'Experimentos con un chatbot'],
    },
    {
      file: 'agentes-de-codigo.md',
      highlights: ['Claude Code y Cursor en modo agente para tareas de varios pasos', 'Servidores MCP como usuario (aún no he creado uno)'],
    },
    {
      file: 'automatizacion.md',
      highlights: ['Flujos con Zapier', 'Scripts propios', 'GitHub Actions'],
    },
    {
      file: 'videojuegos-con-ia.md',
      highlights: ['Claude, GPT y Codex para el diseño, el código y la iteración', 'Mucha práctica con prompts y revisando lo que genera el modelo'],
    },
  ],
  nextStep: {
    file: 'aprendiendo.md',
    title: 'RAG y agentes',
    text: 'Tengo nociones básicas de RAG y quiero profundizar en ello y en agentes dentro de un equipo con esa orientación.',
  },
}
