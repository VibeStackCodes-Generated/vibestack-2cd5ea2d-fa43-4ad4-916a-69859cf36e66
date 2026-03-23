import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Contact</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Let's <span className="text-gradient">work together</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I'm always open to new opportunities, interesting projects, and meeting
            fellow developers. Drop me a line and let's create something great.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2">
              <Mail size={18} />
              <a href="mailto:alex@rivera.dev">alex@rivera.dev</a>
            </Button>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={14} className="text-primary" />
              San Francisco, CA
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            {[
              { label: 'GitHub', href: 'https://github.com/alexrivera' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/alexrivera' },
              { label: 'Twitter', href: 'https://twitter.com/alexrivera' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                {link.label}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
