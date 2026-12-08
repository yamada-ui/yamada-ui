"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { FootballHelmet as OriginalFootballHelmetIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FootballHelmetIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FootballHelmetIcon = component(Icon)({
  as: OriginalFootballHelmetIcon,
}) as Component<"svg", IconProps>
