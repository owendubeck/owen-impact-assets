// Framer code override: hides the nav while scrolling down, shows it again when scrolling up.
// Apply "withHideOnScroll" to the nav (select it → Code Overrides → File: NavOverride).
// The nav should be set to Position: Sticky (or Fixed) at the top.
import type { ComponentType } from "react"
import { useEffect, useRef, useState } from "react"

export function withHideOnScroll(Component): ComponentType {
    return (props: any) => {
        const [hidden, setHidden] = useState(false)
        const last = useRef(0)

        useEffect(() => {
            last.current = window.scrollY
            const onScroll = () => {
                const y = window.scrollY
                const dy = y - last.current
                if (Math.abs(dy) < 6) return // ignore tiny jitters
                setHidden(dy > 0 && y > 80) // always show near the top of the page
                last.current = y
            }
            window.addEventListener("scroll", onScroll, { passive: true })
            return () => window.removeEventListener("scroll", onScroll)
        }, [])

        return (
            <Component
                {...props}
                style={{
                    ...props.style,
                    transform: hidden ? "translateY(-110%)" : "translateY(0)",
                    transition: "transform 0.35s cubic-bezier(.2,.8,.2,1)",
                    willChange: "transform",
                }}
            />
        )
    }
}
