"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsToAxisHorizontal as OriginalArrowsToAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsToAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsToAxisHorizontalIcon = component(Icon)({
  as: OriginalArrowsToAxisHorizontalIcon,
}) as Component<"svg", IconProps>
