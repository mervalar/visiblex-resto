"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users } from "lucide-react"

const timeSlots = ["12:00", "12:30", "13:00", "19:00", "19:30", "20:00", "20:30", "21:00"]

export function ReservationSection() {
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [guests, setGuests] = useState("2")

  return (
    <section id="reservation" className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Réservation</p>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-6 text-balance">
            Réservez votre table
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Pour une expérience inoubliable, nous vous recommandons de réserver au moins 
            deux semaines à l&apos;avance. Pour les demandes spéciales, contactez-nous directement.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card border border-border/30 rounded-sm p-8 md:p-12"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {/* Date */}
            <div>
              <label className="flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground mb-3">
                <Calendar size={16} className="text-primary" />
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Guests */}
            <div>
              <label className="flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground mb-3">
                <Users size={16} className="text-primary" />
                Convives
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "personne" : "personnes"}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Display */}
            <div>
              <label className="flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground mb-3">
                <Clock size={16} className="text-primary" />
                Horaire sélectionné
              </label>
              <div className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground">
                {selectedTime || "Choisissez ci-dessous"}
              </div>
            </div>
          </div>

          {/* Time Slots */}
          <div className="mb-10">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Horaires disponibles</p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-sm text-sm transition-all duration-300 ${
                    selectedTime === time
                      ? "bg-primary text-primary-foreground"
                      : "bg-input border border-border/50 text-foreground hover:border-primary"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div>
              <label className="text-sm uppercase tracking-wider text-muted-foreground mb-3 block">
                Nom complet
              </label>
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-sm uppercase tracking-wider text-muted-foreground mb-3 block">
                Email
              </label>
              <input
                type="email"
                placeholder="votre@email.com"
                className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Special Requests */}
          <div className="mb-10">
            <label className="text-sm uppercase tracking-wider text-muted-foreground mb-3 block">
              Demandes spéciales
            </label>
            <textarea
              rows={3}
              placeholder="Allergies, préférences alimentaires, occasion spéciale..."
              className="w-full bg-input border border-border/50 rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-sm uppercase tracking-[0.15em]"
          >
            Confirmer la Réservation
          </Button>
        </motion.form>
      </div>
    </section>
  )
}
