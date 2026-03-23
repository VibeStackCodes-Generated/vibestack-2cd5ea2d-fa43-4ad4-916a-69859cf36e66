import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'CloudSync Dashboard',
    description:
      'A real-time analytics dashboard for monitoring cloud infrastructure. Features live metrics, alerting, and team collaboration tools.',
    image: 'https://img.vibestack.site/s/cloud%20dashboard%20dark%20analytics/600/400',
    tags: ['React', 'TypeScript', 'D3.js', 'WebSocket'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Nomad Marketplace',
    description:
      'A peer-to-peer marketplace for digital nomads to find co-working spaces, housing, and local experiences worldwide.',
    image: 'https://img.vibestack.site/s/travel%20marketplace%20app%20modern/600/400',
    tags: ['Next.js', 'Prisma', 'Stripe', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Pulse Fitness',
    description:
      'An AI-powered fitness tracking app that generates personalized workout plans and tracks progress with detailed analytics.',
    image: 'https://img.vibestack.site/s/fitness%20app%20dark%20modern/600/400',
    tags: ['React Native', 'Python', 'TensorFlow', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'DevFlow CLI',
    description:
      'An open-source CLI tool that automates development workflows — scaffolding, testing, deployment, and documentation generation.',
    image: 'https://img.vibestack.site/s/terminal%20code%20dark%20developer/600/400',
    tags: ['Node.js', 'Go', 'Docker', 'GitHub Actions'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Projects</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Selected <span className="text-gradient">work</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            A curated collection of projects I've built — from SaaS dashboards to open-source tools.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-card/60 border-border/50 overflow-hidden group hover:border-primary/30 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={project.githubUrl}
                        aria-label={`${project.title} GitHub`}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href={project.liveUrl}
                        aria-label={`${project.title} Live`}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-[11px] bg-primary/10 text-primary border-0 hover:bg-primary/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
