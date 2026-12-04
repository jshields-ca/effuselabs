import { product } from '@/lib/design/tokens'
import { useId } from 'react'

/*
 * First Light, Lumina's mark: a gold half-sun rising over a horizon. Chosen
 * by Jeremy for Lumina on 2026-10-27 (effuselabs/lumina #144), replacing the
 * gold-to-coral tile this site used to show as `public/brand/lumina-mark.png`.
 *
 * The geometry is Lumina's own (`lib/brand/first-light.ts` there), on the
 * same 32-unit grid, so the mark here is the mark in the product rather than
 * a lookalike. It is drawn as inline SVG instead of committing an exported
 * image because the horizon takes `currentColor`: parchment on this site's
 * dark canvas, without a second asset.
 *
 * The sign-in sunrise is the product's one brand moment and stays in the
 * product. On a marketing page the mark is simply present.
 */

const GRID = 32
const sun = { cx: 16, cy: 21, r: 7.5 } as const
const horizon = { x: 1, y: 21.9, width: 30, height: 1.4, fade: 0.22 } as const

const sunPath = `M${sun.cx - sun.r} ${sun.cy}A${sun.r} ${sun.r} 0 0 1 ${sun.cx + sun.r} ${sun.cy}Z`

const fadeStops: ReadonlyArray<[number, number]> = [
  [0, 0],
  [horizon.fade, 1],
  [1 - horizon.fade, 1],
  [1, 0],
]

export interface FirstLightProps {
  /** Rendered width and height in CSS pixels. */
  size?: number
  /** Accessible name. Without one the mark is decorative. */
  label?: string
  className?: string
}

export function FirstLight({ size = 64, label, className }: FirstLightProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${GRID} ${GRID}`}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={`${id}sun`}
          x1="0"
          y1={sun.cy - sun.r}
          x2="0"
          y2={sun.cy}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={product.lumina.gold} />
          <stop offset="1" stopColor={product.lumina.goldDeep} />
        </linearGradient>
        <linearGradient
          id={`${id}horizon`}
          x1={horizon.x}
          y1="0"
          x2={horizon.x + horizon.width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          {fadeStops.map(([offset, opacity]) => (
            <stop
              key={offset}
              offset={offset}
              stopColor="currentColor"
              stopOpacity={opacity}
            />
          ))}
        </linearGradient>
      </defs>
      <path d={sunPath} fill={`url(#${id}sun)`} />
      <rect
        x={horizon.x}
        y={horizon.y}
        width={horizon.width}
        height={horizon.height}
        fill={`url(#${id}horizon)`}
      />
    </svg>
  )
}

/**
 * The same mark as a standalone SVG document, for places that take an image
 * rather than a component: the Lumina share card (lib/og). Wider than the
 * component's square so the horizon has room to fade.
 */
export function firstLightSvg(horizonColour: string): string {
  const stops = fadeStops
    .map(
      ([offset, opacity]) =>
        `<stop offset="${offset}" stop-color="${horizonColour}" stop-opacity="${opacity}"/>`
    )
    .join('')
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 8 ${GRID} ${GRID / 2}">`,
    '<defs>',
    `<linearGradient id="s" x1="0" y1="${sun.cy - sun.r}" x2="0" y2="${sun.cy}" gradientUnits="userSpaceOnUse">`,
    `<stop offset="0" stop-color="${product.lumina.gold}"/>`,
    `<stop offset="1" stop-color="${product.lumina.goldDeep}"/>`,
    '</linearGradient>',
    `<linearGradient id="h" x1="${horizon.x}" y1="0" x2="${horizon.x + horizon.width}" y2="0" gradientUnits="userSpaceOnUse">${stops}</linearGradient>`,
    '</defs>',
    `<path d="${sunPath}" fill="url(#s)"/>`,
    `<rect x="${horizon.x}" y="${horizon.y}" width="${horizon.width}" height="${horizon.height}" fill="url(#h)"/>`,
    '</svg>',
  ].join('')
}

export default FirstLight
