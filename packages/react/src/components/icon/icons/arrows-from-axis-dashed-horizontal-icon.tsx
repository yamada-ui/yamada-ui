"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsFromAxisDashedHorizontal as OriginalArrowsFromAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsFromAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsFromAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalArrowsFromAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
