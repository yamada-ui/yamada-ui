"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SteeringWheel as OriginalSteeringWheelIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SteeringWheelIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SteeringWheelIcon = component(Icon)({
  as: OriginalSteeringWheelIcon,
}) as Component<"svg", IconProps>
