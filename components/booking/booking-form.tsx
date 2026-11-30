"use client";

import { useEffect, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AlertCircle, Info, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { ApiRequestError, apiRequest } from "@/lib/api-client";
import { formatMoney, formatTime, todayLocal } from "@/lib/format";
import type { Studio } from "@/types";

interface Slot {
    startTime: string;
    endTime: string;
}

const toTime = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
};

const START_HOURS = Array.from({ length: 17 }, (_, index) => index + 6);
const END_HOURS = Array.from({ length: 17 }, (_, index) => index + 7);

interface BookingFormProps {
    studio: Studio;
    onSuccess: () => void;
    onCancel: () => void;
}

export function BookingForm({ studio, onSuccess, onCancel }: BookingFormProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [date, setDate] = useState("");
    const [startTime, setStartTime] = useState("10:00");
    const [endTime, setEndTime] = useState("12:00");
    const [guests, setGuests] = useState("1");
    const [note, setNote] = useState("");

    const [slots, setSlots] = useState<Slot[]>([]);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!date) return;
        let active = true;

        apiRequest<{ data: Slot[] }>(
            `/api/bookings/availability?studioId=${studio._id}&date=${date}`
        )
            .then((response) => {
                if (active) setSlots(response.data);
            })
            .catch(() => {
                if (active) setSlots([]);
            })
            .finally(() => {
                if (active) setSlotsLoading(false);
            });

        return () => {
            active = false;
        };
    }, [date, studio._id]);

    const handleDateChange = (value: string) => {
        setDate(value);
        setSlots([]);
        setSlotsLoading(Boolean(value));
        setError("");
    };

    const startMinutes = toMinutes(startTime);
    const endMinutes = toMinutes(endTime);
    const hours = Math.max(0, (endMinutes - startMinutes) / 60);
    const total = Math.round(hours * studio.hourlyRate * 100) / 100;

    const conflict = slots.find(
        (slot) => toMinutes(slot.startTime) < endMinutes && toMinutes(slot.endTime) > startMinutes
    );

    const validate = (): string => {
        if (!date) return "Choose a booking date.";
        if (date < todayLocal()) return "You cannot book a date in the past.";
        if (endMinutes <= startMinutes) return "The end time must be after the start time.";

        if (date === todayLocal()) {
            const now = new Date();
            if (startMinutes <= now.getHours() * 60 + now.getMinutes()) {
                return "That start time has already passed. Pick a later hour or another day.";
            }
        }

        const guestCount = Number(guests);
        if (!Number.isInteger(guestCount) || guestCount < 1) return "Enter at least 1 guest.";
        if (guestCount > studio.maxCapacity) {
            return `This studio allows at most ${studio.maxCapacity} guests.`;
        }
        return "";
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const problem = validate();
        if (problem) {
            setError(problem);
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await apiRequest("/api/bookings", {
                method: "POST",
                body: {
                    studioId: studio._id,
                    date,
                    startTime,
                    endTime,
                    guests: Number(guests),
                    ...(note.trim() ? { note: note.trim() } : {}),
                },
            });

            toast.success("Booking request sent! The host will review it shortly.");
            onSuccess();
            router.push("/my-bookings");
        } catch (caught) {
            if (caught instanceof ApiRequestError && caught.status === 401) {
                toast.error("Your session has expired. Please log in again.");
                router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
                return;
            }

            const message =
                caught instanceof ApiRequestError
                    ? (caught.fieldErrors[0]?.message ?? caught.message)
                    : "Could not send your booking. Check your connection and try again.";
            setError(message);
            toast.error(message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    {error}
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="booking-date">Date</Label>
                <Input
                    id="booking-date"
                    type="date"
                    min={todayLocal()}
                    value={date}
                    onChange={(event) => handleDateChange(event.target.value)}
                    className="scheme-light dark:scheme-dark"
                />
                {date && (
                    <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                        <Info className="mt-0.5 size-3.5 shrink-0" />
                        {slotsLoading
                            ? "Checking availability..."
                            : slots.length > 0
                                ? `Already booked: ${slots
                                    .map((slot) => `${formatTime(slot.startTime)} - ${formatTime(slot.endTime)}`)
                                    .join(", ")}`
                                : "No confirmed bookings on this date."}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="booking-start">Start time</Label>
                    <NativeSelect
                        id="booking-start"
                        value={startTime}
                        onChange={(event) => setStartTime(event.target.value)}
                    >
                        {START_HOURS.map((hour) => (
                            <option key={hour} value={toTime(hour)}>
                                {formatTime(toTime(hour))}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="booking-end">End time</Label>
                    <NativeSelect
                        id="booking-end"
                        value={endTime}
                        onChange={(event) => setEndTime(event.target.value)}
                    >
                        {END_HOURS.map((hour) => (
                            <option key={hour} value={toTime(hour)}>
                                {formatTime(toTime(hour))}
                            </option>
                        ))}
                    </NativeSelect>
                </div>
            </div>

            {conflict && (
                <p
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-sm text-amber-900 dark:text-amber-200"
                >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    These hours overlap a confirmed booking ({formatTime(conflict.startTime)} -{" "}
                    {formatTime(conflict.endTime)}). The studio will reject this request.
                </p>
            )}

            <div className="space-y-2">
                <Label htmlFor="booking-guests">Guests (max {studio.maxCapacity})</Label>
                <Input
                    id="booking-guests"
                    type="number"
                    min={1}
                    max={studio.maxCapacity}
                    value={guests}
                    onChange={(event) => setGuests(event.target.value)}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="booking-note">Note for the host (optional)</Label>
                <Textarea
                    id="booking-note"
                    rows={3}
                    maxLength={500}
                    placeholder="Tell the host what you are shooting or recording"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                />
            </div>

            <dl className="space-y-2 rounded-lg bg-muted px-4 py-3 text-sm">
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Duration</dt>
                    <dd className="font-medium">{hours > 0 ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "-"}</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Rate</dt>
                    <dd className="font-medium">{formatMoney(studio.hourlyRate)} / hr</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Security deposit</dt>
                    <dd className="font-medium">{formatMoney(studio.securityDeposit)}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-base">
                    <dt className="font-semibold">Estimated total</dt>
                    <dd className="font-bold">{formatMoney(total)}</dd>
                </div>
            </dl>

            <div className="flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
                    Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                    {submitting && <Loader2 className="size-4 animate-spin" />}
                    Send Booking Request
                </Button>
            </div>
        </form>
    );
}