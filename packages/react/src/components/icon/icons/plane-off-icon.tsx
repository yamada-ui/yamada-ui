"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PlaneOff as OriginalPlaneOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PlaneOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PlaneOffIcon = component(Icon)({
  as: OriginalPlaneOffIcon,
}) as Component<"svg", IconProps>
