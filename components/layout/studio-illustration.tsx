export function StudioIllustration({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 480 320"
            className={className}
            role="img"
            aria-label="A film clapperboard reading 404 under a studio spotlight"
        >
            <ellipse cx="250" cy="292" rx="205" ry="16" className="fill-muted" />

            {/* Light beam */}
            <polygon points="92,52 140,292 372,292 118,40" className="fill-primary/20" />

            {/* Spotlight on a stand */}
            <rect x="88" y="66" width="8" height="226" rx="4" className="fill-foreground" />
            <rect x="64" y="284" width="56" height="9" rx="4.5" className="fill-foreground" />
            <circle cx="92" cy="46" r="28" className="fill-foreground" />
            <circle cx="92" cy="46" r="15" className="fill-primary" />

            {/* Clapperboard */}
            <rect
                x="172"
                y="152"
                width="216"
                height="124"
                rx="10"
                strokeWidth="5"
                className="fill-card stroke-foreground"
            />
            <rect x="166" y="108" width="228" height="40" rx="7" className="fill-foreground" />
            {[0, 1, 2, 3, 4].map((index) => (
                <polygon
                    key={index}
                    points={`${178 + index * 40},108 ${202 + index * 40},108 ${190 + index * 40},148 ${166 + index * 40},148`}
                    className="fill-primary"
                />
            ))}

            <text x="190" y="180" fontSize="13" fontWeight="700" letterSpacing="2" className="fill-muted-foreground">
                SCENE
            </text>
            <text x="318" y="180" fontSize="13" fontWeight="700" letterSpacing="2" className="fill-muted-foreground">
                TAKE 1
            </text>
            <line x1="186" y1="190" x2="374" y2="190" strokeWidth="3" className="stroke-border" />
            <text x="280" y="254" textAnchor="middle" fontSize="62" fontWeight="800" className="fill-foreground">
                404
            </text>

            {/* Sparkles */}
            <circle cx="430" cy="92" r="7" className="fill-primary" />
            <circle cx="448" cy="130" r="4" className="fill-primary" />
            <circle cx="418" cy="48" r="4" className="fill-foreground/30" />
        </svg>
    );
}