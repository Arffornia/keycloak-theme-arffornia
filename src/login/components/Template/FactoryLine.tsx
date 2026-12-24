import { useTheme } from "@/login/components/ui/ThemeProvider";
import { useEffect, useState } from "react";
import maquettePoster from "../../assets/da/login.maquette.jpg";
import maquetteLoop from "../../assets/da/login.maquette.webm";
import nightPoster from "../../assets/da/login.night.jpg";
import nightLoop from "../../assets/da/login.night.webm";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
// Same width as the two-column layout in arffornia.css.
const wideQuery = "(min-width: 1024px)";

function useMediaQuery(query: string) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const media = window.matchMedia(query);
        const onChange = () => setMatches(media.matches);
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, [query]);

    return matches;
}

/** The assembly line of the website and the launcher. Phones and reduced motion get the still picture. */
export function FactoryLine() {
    const { resolvedTheme } = useTheme();
    const prefersReducedMotion = useMediaQuery(reducedMotionQuery);
    const isWide = useMediaQuery(wideQuery);

    const isDark = resolvedTheme === "dark";
    const poster = isDark ? nightPoster : maquettePoster;
    const loop = isDark ? nightLoop : maquetteLoop;

    return (
        <div className="arf-scene" aria-hidden="true">
            {prefersReducedMotion || !isWide ? (
                <img src={poster} alt="" />
            ) : (
                // A new element per look, so switching theme restarts on the right file.
                <video key={loop} src={loop} poster={poster} autoPlay muted loop playsInline preload="auto" />
            )}
        </div>
    );
}
