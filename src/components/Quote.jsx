import { Quote as QuoteIcon } from "lucide-react";
import { motion } from "framer-motion";
import { quote } from "../data";

export default function Quote() {
  return (
    <section id="quote" className="mx-auto max-w-4xl px-6 py-20">
      <motion.blockquote
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative border-l-2 border-accent pl-8 py-2"
      >
        <QuoteIcon className="text-accent/40 mb-4" size={32} />
        <p className="text-2xl md:text-3xl font-medium tracking-tight leading-snug text-text">
          “{quote.text}”
        </p>
        <footer className="mt-4 font-mono text-sm tracking-wide text-dim">
          — {quote.author}
        </footer>
      </motion.blockquote>
    </section>
  );
}
