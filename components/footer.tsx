"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 bg-background border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <Link href="/" className="font-serif text-2xl text-foreground">
              Maison Éclipse
            </Link>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
              Restaurant gastronomique deux étoiles Michelin au cœur de Paris.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm uppercase tracking-[0.2em] text-foreground mb-6">Contact</h3>
            <div className="space-y-3 text-muted-foreground text-sm">
              <p>12 Rue de la Paix</p>
              <p>75002 Paris, France</p>
              <p className="pt-2">+33 1 42 86 82 10</p>
              <p>contact@maison-eclipse.fr</p>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm uppercase tracking-[0.2em] text-foreground mb-6">Horaires</h3>
            <div className="space-y-3 text-muted-foreground text-sm">
              <p>Déjeuner</p>
              <p className="text-foreground">12h00 - 14h00</p>
              <p className="pt-2">Dîner</p>
              <p className="text-foreground">19h00 - 22h00</p>
              <p className="pt-2 text-primary">Fermé le dimanche et lundi</p>
            </div>
          </motion.div>

          {/* Social & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm uppercase tracking-[0.2em] text-foreground mb-6">Suivez-nous</h3>
            <div className="flex gap-4 mb-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
            <Link
              href="#reservation"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:bg-primary/90 transition-colors"
            >
              Réserver
            </Link>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Maison Éclipse. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Mentions légales
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
