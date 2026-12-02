import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaBand({ title, text }: { title: string; text: string }) {
    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-foreground px-6 py-14 text-center text-background sm:px-12">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
                    <p className="mx-auto mt-3 max-w-xl leading-relaxed text-background/75">{text}</p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Link href="/studios" className={buttonVariants({ size: "lg" })}>
                            Explore Studios
                        </Link>
                        <Link
                            href="/add-studio"
                            className={cn(
                                buttonVariants({ size: "lg", variant: "outline" }),
                                "border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background"
                            )}
                        >
                            Host Your Space
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}