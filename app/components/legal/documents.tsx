"use client";

import dynamic from "next/dynamic";
import { LegalModal } from "../ui/legal-modal/legal-modal";

const Offer = dynamic(() => import("./offer"));
const PersonalData = dynamic(() => import("./personal-data"));

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OfferModal(props: DocumentModalProps) {
  return (
    <LegalModal {...props} title="Публичная оферта о заключении договора пожертвования">
      <Offer />
    </LegalModal>
  );
}

export function PersonalDataModal(props: DocumentModalProps) {
  return (
    <LegalModal {...props} title="Согласие на обработку персональных данных">
      <PersonalData />
    </LegalModal>
  );
}
