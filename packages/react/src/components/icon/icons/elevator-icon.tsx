"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Elevator as OriginalElevatorIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ElevatorIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ElevatorIcon = component(Icon)({
  as: OriginalElevatorIcon,
}) as Component<"svg", IconProps>
