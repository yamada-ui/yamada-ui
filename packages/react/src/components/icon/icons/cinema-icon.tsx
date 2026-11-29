"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Cinema as OriginalCinemaIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CinemaIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CinemaIcon = component(Icon)({
  as: OriginalCinemaIcon,
}) as Component<"svg", IconProps>
