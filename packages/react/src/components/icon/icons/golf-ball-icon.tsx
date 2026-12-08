"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GolfBall as OriginalGolfBallIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GolfBallIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GolfBallIcon = component(Icon)({
  as: OriginalGolfBallIcon,
}) as Component<"svg", IconProps>
