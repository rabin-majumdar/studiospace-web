"use client";

import { BookingForm } from "@/components/booking/booking-form";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import type { Studio } from "@/types";

interface BookingModalProps {
    studio: Studio;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function BookingModal({ studio, open, onOpenChange }: BookingModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Book {studio.title}</DialogTitle>
                    <DialogDescription>
                        Choose your date and hours. Your request stays Pending until the host confirms it.
                    </DialogDescription>
                </DialogHeader>
                <BookingForm
                    studio={studio}
                    onSuccess={() => onOpenChange(false)}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}