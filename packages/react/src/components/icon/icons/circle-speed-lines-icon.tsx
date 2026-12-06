"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CircleSpeedLines as OriginalCircleSpeedLinesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CircleSpeedLinesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CircleSpeedLinesIcon = component(Icon)({
  as: OriginalCircleSpeedLinesIcon,
}) as Component<"svg", IconProps>
