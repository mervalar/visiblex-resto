"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative h-[600px] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070"
                alt="Intérieur du restaurant"
                fill
                className="object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 w-48 h-48 md:w-64 md:h-64 overflow-hidden rounded-sm border-4 border-background"
            >
              <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974"
                alt="Détails de table"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:pl-12"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Notre Philosophie</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-tight text-balance">
              L&apos;art de recevoir, sublimé
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Depuis 2015, Maison Éclipse incarne une vision contemporaine de la gastronomie française. 
                Dans un cadre architectural d&apos;exception, nous célébrons l&apos;excellence des produits 
                et le savoir-faire artisanal.
              </p>
              <p>
                Chaque assiette raconte une histoire, celle de producteurs passionnés, de terroirs 
                d&apos;exception et d&apos;une équipe dévouée à l&apos;art de la table. Notre engagement : 
                vous offrir une expérience mémorable, où chaque détail est pensé pour votre plaisir.
              </p>
              <p>
                Deux étoiles Michelin récompensent notre quête permanente d&apos;excellence, 
                mais c&apos;est votre satisfaction qui reste notre plus belle distinction.
              </p>
            </div>

            <div className="mt-12 flex gap-12">
              <div>
                <span className="font-serif text-4xl text-primary">2</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">Étoiles Michelin</p>
              </div>
              <div>
                <span className="font-serif text-4xl text-primary">18/20</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">Gault & Millau</p>
              </div>
              <div>
                <span className="font-serif text-4xl text-primary">9</span>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">Années</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
