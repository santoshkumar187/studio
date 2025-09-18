
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { QrCode } from "lucide-react";
import Image from "next/image";

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  qrData: string; // This will now be an image URL
  info: string;
}

export default function QrCodeModal({ isOpen, onClose, qrData, info }: QrCodeModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="text-primary" />
            Attendance QR Code
          </DialogTitle>
          <DialogDescription>
            Students can scan this code with the ClassPal app to mark their attendance.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center space-y-4 py-4">
          <div className="bg-white p-4 rounded-lg border-4 border-primary/20">
            <Image
                src={qrData}
                alt="Attendance QR Code"
                width={256}
                height={256}
            />
          </div>
          <div className="text-center">
            <p className="font-semibold">{info.split(' | ')[0]}</p>
            <p className="text-sm text-muted-foreground">{info.split(' | ').slice(1).join(' • ')}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
