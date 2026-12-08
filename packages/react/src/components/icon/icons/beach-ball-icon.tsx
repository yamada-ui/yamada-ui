"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BeachBall as OriginalBeachBallIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BeachBallIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BeachBallIcon = component(Icon)({
  as: OriginalBeachBallIcon,
}) as Component<"svg", IconProps>
