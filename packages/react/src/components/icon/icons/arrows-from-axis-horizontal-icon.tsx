"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsFromAxisHorizontal as OriginalArrowsFromAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsFromAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsFromAxisHorizontalIcon = component(Icon)({
  as: OriginalArrowsFromAxisHorizontalIcon,
}) as Component<"svg", IconProps>
