import { motion } from "motion/react";
import { PresentationViewer } from "../components/PresentationViewer";

export function PresentationPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <PresentationViewer mode="standalone" />
    </motion.div>
  );
}

