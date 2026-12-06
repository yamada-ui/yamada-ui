"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { TennisBall as OriginalTennisBallIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TennisBallIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TennisBallIcon = component(Icon)({
  as: OriginalTennisBallIcon,
}) as Component<"svg", IconProps>
