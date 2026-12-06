"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { StairsArrowDownLeft as OriginalStairsArrowDownLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `StairsArrowDownLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const StairsArrowDownLeftIcon = component(Icon)({
  as: OriginalStairsArrowDownLeftIcon,
}) as Component<"svg", IconProps>
