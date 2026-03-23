import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Code2, Server, Palette, Cloud } from 'lucide-react';

const skills = [
  'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS',
  'Next.js', 'Tailwind CSS', 'Docker', 'GraphQL', 'Redis', 'Figma',
];

const highlights = [
  { icon: Code2, title: 'Frontend', desc: 'React, Next.js, TypeScript with pixel-perfect UI' },
  { icon: Server, title: 'Backend', desc: 'Node.js, Python, REST & GraphQL APIs' },
  { icon: Cloud, title: 'Cloud', desc: 'AWS, Docker, CI/CD pipelines' },
  { icon: Palette, title: 'Design', desc: 'Figma prototyping, design systems' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary tracking-wider uppercase">About Me</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Passionate about building
            <br />
            <span className="text-gradient">things that matter</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer based in San Francisco with 5+ years of experience
                building web applications that scale. I specialize in React ecosystems on the
                frontend and Node.js/Python on the backend.
              </p>
              <p>
                After graduating from UC Berkeley with a degree in Computer Science, I worked
                at startups and mid-size companies where I shipped products used by hundreds
                of thousands of users. I love the intersection of clean code and beautiful design.
              </p>
              <p>
                When I'm not coding, you'll find me hiking the Bay Area trails, experimenting
                with espresso recipes, or contributing to open-source projects.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-secondary/80 text-foreground/80 border border-border/50 hover:border-primary/40 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, title, desc }) => (
              <Card
                key={title}
                className="bg-card/60 border-border/50 hover:border-primary/30 transition-all duration-300 group"
              >
                <CardContent className="p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">{title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
