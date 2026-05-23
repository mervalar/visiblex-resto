"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function ChefSection() {
  return (
    <section id="chef" className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-2 lg:order-1"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Le Chef</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4 leading-tight">
              Antoine Delacroix
            </h2>
            <p className="text-primary text-lg mb-8">Chef Exécutif</p>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Formé dans les plus grandes maisons françaises, Antoine Delacroix a forgé son style 
                unique au fil de voyages qui l&apos;ont mené de Tokyo à New York. Sa cuisine est un 
                dialogue constant entre tradition et modernité.
              </p>
              <p>
                &ldquo;La cuisine est un acte d&apos;amour. Chaque plat doit émouvoir, surprendre et 
                réconforter. Je puise mon inspiration dans les souvenirs d&apos;enfance, les rencontres 
                avec les producteurs et l&apos;évolution des saisons.&rdquo;
              </p>
            </div>

            <div className="mt-12 border-t border-border/30 pt-8">
              <h3 className="text-foreground font-medium mb-4">Parcours</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>2020 - Présent • Chef Exécutif, Maison Éclipse</p>
                <p>2015 - 2020 • Sous-Chef, Le Meurice ★★★</p>
                <p>2012 - 2015 • Chef de Partie, Narisawa, Tokyo</p>
                <p>2008 - 2012 • Formation, Institut Paul Bocuse</p>
              </div>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2"
          >
            <div className="relative h-[700px] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977"
                alt="Chef Antoine Delacroix"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
