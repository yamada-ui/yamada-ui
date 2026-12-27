"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CircleSmallOff as OriginalCircleSmallOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CircleSmallOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CircleSmallOffIcon = component(Icon)({
  as: OriginalCircleSmallOffIcon,
}) as Component<"svg", IconProps>
