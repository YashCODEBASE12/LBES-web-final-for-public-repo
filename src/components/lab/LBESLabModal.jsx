import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const detailSections = [
  ['Overview', 'overview'],
  ['Problem', 'problem'],
  ['Solution', 'solution'],
  ['How it Works', 'how'],
  ['What You Receive', 'receive'],
  ['Release Goal', 'releaseGoal'],
  ['Future Expansion', 'future'],
];

export default function LBESLabModal({ version, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="lab-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onMouseDown={onClose}
    >
      <motion.article
        className="lab-modal"
        initial={{ opacity: 0, scale: 0.94, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lab-modal-title"
      >
        <div className="lab-modal-grid" aria-hidden="true" />
        <button type="button" className="lab-modal-close" onClick={onClose} aria-label="Close research brief">
          <X size={19} />
        </button>

        <header className="lab-modal-head">
          <span>{version.version}</span>
          <strong>{version.status}</strong>
          <h2 id="lab-modal-title">{version.title}</h2>
          <p>{version.detailSummary}</p>
        </header>

        <div className="lab-modal-sections lab-roadmap-modal-sections">
          {detailSections.map(([label, key], index) => (
            <motion.section
              key={key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + index * 0.045, duration: 0.35, ease: 'easeOut' }}
            >
              <h3>{label}</h3>
              <p>{version.details[key]}</p>
            </motion.section>
          ))}
        </div>

        <div className="lab-modal-summary">
          <span>Roadmap Summary</span>
          <p>{version.details.final}</p>
        </div>
      </motion.article>
    </motion.div>
  );
}

