import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import airQualityImg from "@/assets/project-air-quality.jpg";
import predictiveImg from "@/assets/project-predictive.jpg";
import churnImg from "@/assets/project-churn.jpg";

const projects = [
  {
    title: "Loan Approval Prediction System",
    period: "Feb 2026 – Mar 2026",
    bullets: [
      "Created a web-based application using Flask, ensuring an intuitive and visually appealing interface.",
      "Built and trained ML models to predict loan approval with ~90% accuracy.",
      "Performed data preprocessing using scikit-learn to handle missing values and scale features."
    ],
    techStack: "Python · HTML · CSS · JS · ML",
    image: airQualityImg,
    github: "https://github.com/AdityaSingh0414",
  },
  {
    title: "Heart Diseases Application",
    period: "Aug 2025 – Sep 2025",
    bullets: [
      "Performed comprehensive analysis of the heart disease dataset using Python-based data science tools.",
      "Applied visualization techniques using Matplotlib and Seaborn for clearer interpretation.",
      "Delivered predictive insights that improved diagnostic understanding and decision-support accuracy."
    ],
    techStack: "Python · NumPy · Pandas · Matplotlib · Seaborn · ML",
    image: predictiveImg,
    github: "https://github.com/AdityaSingh0414",
  },
  {
    title: "Quiz Application",
    period: "Apr 2025 – May 2025",
    bullets: [
      "Developed an interactive Quiz Application using Java (Swing/FX), integrating frontend and backend logic.",
      "Engineered dynamic modules with automated scoring, resulting in a 45% increase in user engagement.",
      "Delivered a scalable interface, achieving a 40% faster quiz completion rate."
    ],
    techStack: "Java · OOP · Java Swing · MySQL",
    image: churnImg,
    github: "https://github.com/AdityaSingh0414",
  },
];

const WorkSection = () => (
  <section id="projects" className="py-24 px-6 container mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ type: "spring", duration: 0.4, bounce: 0 }}
    >
      <p className="label-caps mb-2">Portfolio</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">Projects</h2>
    </motion.div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {projects.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", duration: 0.4, bounce: 0, delay: i * 0.1 }}
        >
          <ProjectCard {...p} />
        </motion.div>
      ))}
    </div>
  </section>
);

export default WorkSection;
