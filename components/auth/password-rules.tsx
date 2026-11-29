import { Check, Circle } from "lucide-react";
import { PASSWORD_RULES } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function PasswordRules({ password }: { password: string }) {
    return (
        <ul className="space-y-1.5 text-sm" aria-label="Password requirements">
            {PASSWORD_RULES.map((rule) => {
                const passed = rule.test(password);
                return (
                    <li
                        key={rule.id}
                        className={cn(
                            "flex items-center gap-2",
                            passed ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                        )}
                    >
                        {passed ? <Check className="size-4" /> : <Circle className="size-3.5" />}
                        {rule.label}
                    </li>
                );
            })}
        </ul>
    );
}