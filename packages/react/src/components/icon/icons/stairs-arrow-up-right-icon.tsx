"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { StairsArrowUpRight as OriginalStairsArrowUpRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `StairsArrowUpRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const StairsArrowUpRightIcon = component(Icon)({
  as: OriginalStairsArrowUpRightIcon,
}) as Component<"svg", IconProps>
