"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FormDonation } from "../../form-donation";
import { useDialog } from "../use-dialog";
import { DialogBackdrop } from "../dialog-backdrop";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaignId?: string;
  campaignTitle?: string;
}

export const DonationModal = ({ isOpen, onClose, campaignId, campaignTitle }: DonationModalProps) => {
  const dialog = useDialog(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          exit={{ pointerEvents: "none" }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10"
          ref={dialog} role="dialog" aria-modal="true" aria-label="Пожертвование"
          data-lenis-prevent
        >
          <DialogBackdrop onClose={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[1300px] flex justify-center"
          >
            <FormDonation className="max-h-[90vh] md:max-h-[85vh]" onClose={onClose} initialCampaignId={campaignId} initialCampaignTitle={campaignTitle} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
