"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const menuItems = [
  {
    title: "Plats Signatures",
    description: "Créations culinaires qui définissent notre identité",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069",
    items: [
      { name: "Foie Gras Mi-Cuit", price: "38€", desc: "Gelée de Sauternes, brioche maison" },
      { name: "Homard Bleu Rôti", price: "75€", desc: "Beurre de corail, légumes de saison" },
      { name: "Pigeon en Croûte", price: "62€", desc: "Foie gras, sauce périgourdine" },
    ],
  },
  {
    title: "Sélection de Vins",
    description: "Cave exceptionnelle de plus de 500 références",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070",
    items: [
      { name: "Champagne Millésimé", price: "120€", desc: "Dom Pérignon 2012" },
      { name: "Bourgogne Premier Cru", price: "95€", desc: "Domaine Leflaive" },
      { name: "Bordeaux Grand Cru", price: "180€", desc: "Château Margaux 2015" },
    ],
  },
  {
    title: "Desserts",
    description: "Créations sucrées de notre Chef Pâtissier",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1974",
    items: [
      { name: "Soufflé au Chocolat", price: "24€", desc: "Glace vanille de Madagascar" },
      { name: "Tarte Tatin", price: "22€", desc: "Crème fraîche d&apos;Isigny" },
      { name: "Paris-Brest Revisité", price: "26€", desc: "Praliné noisette, éclats de caramel" },
    ],
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">La Carte</p>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground text-balance">
            Une cuisine d&apos;exception
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative h-80 mb-8 overflow-hidden rounded-sm">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/40 transition-opacity duration-500 group-hover:opacity-20" />
              </div>

              <h3 className="font-serif text-2xl text-foreground mb-2">{category.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">{category.description}</p>

              <div className="space-y-4">
                {category.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start border-b border-border/30 pb-4">
                    <div>
                      <p className="text-foreground font-medium">{item.name}</p>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                    <span className="text-primary font-serif text-lg">{item.price}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
