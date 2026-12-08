"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GlobeClock as OriginalGlobeClockIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GlobeClockIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GlobeClockIcon = component(Icon)({
  as: OriginalGlobeClockIcon,
}) as Component<"svg", IconProps>
