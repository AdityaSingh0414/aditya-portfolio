import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const EducationSection = () => (
  <section className="py-24 px-6 container mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ type: "spring", duration: 0.4, bounce: 0 }}
    >
      <p className="label-caps mb-2">Background</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">Education</h2>
    </motion.div>
    <div className="space-y-6 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 0.4, bounce: 0 }}
        className="flex gap-4 items-start"
      >
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <GraduationCap size={18} className="text-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">Lovely Professional University</h3>
          <p className="text-sm text-muted-foreground">B.Tech – Computer Science & Engineering · CGPA: 7.40</p>
          <p className="text-xs text-muted-foreground mt-1">Aug 2023 – Present · Phagwara, Punjab</p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 0.4, bounce: 0, delay: 0.1 }}
        className="flex gap-4 items-start"
      >
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <GraduationCap size={18} className="text-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">Little Flower House School</h3>
          <p className="text-sm text-muted-foreground">Matriculation · 70%</p>
          <p className="text-xs text-muted-foreground mt-1">Apr 2022 – Mar 2023 · Varanasi, Uttar Pradesh</p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 0.4, bounce: 0, delay: 0.2 }}
        className="flex gap-4 items-start"
      >
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <GraduationCap size={18} className="text-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">RS Convent Sainik School</h3>
          <p className="text-sm text-muted-foreground">Intermediate · 88%</p>
          <p className="text-xs text-muted-foreground mt-1">Apr 2020 – Mar 2021 · Varanasi, Uttar Pradesh</p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
