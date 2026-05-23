"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    text: "Une soirée absolument magique. Du premier amuse-bouche au dernier café, chaque instant était parfait. Le personnel a su anticiper nos moindres désirs avec une élégance rare.",
    author: "Marie-Claire Dupont",
    title: "Critique Gastronomique, Le Figaro",
  },
  {
    text: "Maison Éclipse redéfinit l'excellence culinaire à Paris. Le homard bleu est tout simplement le meilleur que j'ai goûté de ma vie. Une adresse incontournable.",
    author: "Philippe Laurent",
    title: "Écrivain & Épicurien",
  },
  {
    text: "Pour notre anniversaire de mariage, nous ne pouvions rêver mieux. L'attention aux détails, l'harmonie des saveurs, l'atmosphère feutrée... Un souvenir impérissable.",
    author: "Isabelle & Jean Moreau",
    title: "Clients fidèles depuis 2016",
  },
  {
    text: "En tant que chef, je suis rarement impressionné. Mais Antoine Delacroix m'a bluffé. Sa technique est impeccable, sa créativité débordante. Chapeau bas.",
    author: "Marco Bellini",
    title: "Chef Étoilé, Italie",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((current + 1) % testimonials.length)

  return (
    <section className="py-32 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Témoignages</p>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground text-balance">
            Ce qu&apos;ils en disent
          </h2>
        </motion.div>

        <div className="relative">
          <Quote className="text-primary/20 w-20 h-20 mx-auto mb-8" />

          <div className="min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <p className="text-primary font-medium">{testimonials[current].author}</p>
                <p className="text-muted-foreground text-sm">{testimonials[current].title}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              aria-label="Précédent"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current ? "bg-primary w-8" : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Témoignage ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              aria-label="Suivant"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
