import Image from "next/image";
import type { ReactNode } from "react";

interface AuthShellProps {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer: ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
    return (
        <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl lg:grid-cols-2">
            <div className="relative hidden overflow-hidden lg:m-6 lg:block lg:rounded-2xl">
                <Image
                    src="https://images.pexels.com/photos/5650547/pexels-photo-5650547.jpeg?auto=compress&cs=tinysrgb&w=1400"
                    alt="Recording studio with a mixing console"
                    fill
                    priority
                    sizes="50vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-x-10 bottom-10 text-white">
                    <p className="text-3xl font-bold leading-tight">
                        Book the room.
                        <br />
                        Make the thing.
                    </p>
                    <p className="mt-3 max-w-sm text-white/80">
                        Join creators and hosts who share studios across the city.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-center px-4 py-12 sm:px-8">
                <div className="w-full max-w-md">
                    <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                    <p className="mt-2 text-muted-foreground">{subtitle}</p>
                    <div className="mt-8">{children}</div>
                    <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>
                </div>
            </div>
        </section>
    );
}