"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AMENITY_SUGGESTIONS } from "@/constants/amenities";
import { cn } from "@/lib/utils";

interface AmenitiesFieldProps {
    value: string[];
    onChange: (value: string[]) => void;
}

const MAX_AMENITIES = 20;

export function AmenitiesField({ value, onChange }: AmenitiesFieldProps) {
    const [custom, setCustom] = useState("");

    const has = (name: string) => value.some((item) => item.toLowerCase() === name.toLowerCase());
    const remove = (name: string) =>
        onChange(value.filter((item) => item.toLowerCase() !== name.toLowerCase()));

    const toggle = (name: string) => {
        if (has(name)) remove(name);
        else if (value.length < MAX_AMENITIES) onChange([...value, name]);
    };

    const addCustom = () => {
        const name = custom.trim();
        if (!name) return;
        if (!has(name) && value.length < MAX_AMENITIES) onChange([...value, name]);
        setCustom("");
    };

    const customTags = value.filter(
        (item) => !AMENITY_SUGGESTIONS.some((suggestion) => suggestion.toLowerCase() === item.toLowerCase())
    );

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
                {AMENITY_SUGGESTIONS.map((name) => {
                    const selected = has(name);
                    return (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggle(name)}
                            className={cn(
                                "rounded-full border px-3 py-1.5 text-sm transition-colors",
                                selected
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground"
                            )}
                        >
                            {name}
                        </button>
                    );
                })}

                {customTags.map((name) => (
                    <span
                        key={name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-primary bg-primary py-1.5 pl-3 pr-2 text-sm text-primary-foreground"
                    >
                        {name}
                        <button
                            type="button"
                            onClick={() => remove(name)}
                            aria-label={`Remove ${name}`}
                            className="rounded-full p-0.5 hover:bg-black/10"
                        >
                            <X className="size-3.5" />
                        </button>
                    </span>
                ))}
            </div>

            <div className="flex gap-2">
                <Input
                    value={custom}
                    maxLength={40}
                    placeholder="Add your own, for example Cyc wall"
                    aria-label="Add a custom amenity"
                    onChange={(event) => setCustom(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            addCustom();
                        }
                    }}
                />
                <Button type="button" variant="outline" onClick={addCustom}>
                    <Plus className="size-4" />
                    Add
                </Button>
            </div>
        </div>
    );
}