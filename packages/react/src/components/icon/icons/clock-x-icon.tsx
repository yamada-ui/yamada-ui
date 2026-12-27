"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ClockX as OriginalClockXIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ClockXIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ClockXIcon = component(Icon)({
  as: OriginalClockXIcon,
}) as Component<"svg", IconProps>
